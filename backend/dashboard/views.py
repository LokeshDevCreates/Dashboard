
# dashboard/views.py
import requests
from jose import jwt,jwk
from django.conf import settings
from django.http import JsonResponse, HttpResponseBadRequest
from django.contrib.auth import get_user_model
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.decorators import api_view, permission_classes
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.parsers import MultiPartParser, FormParser
from django.utils import timezone
from django.core.files.base import ContentFile
from datetime import timedelta
from jwt import PyJWKClient, decode as jwt_decode, InvalidTokenError
from django.shortcuts import redirect
import urllib.parse
import jwt as pyjwt  # PyJWT
import pandas as pd
from .models import MicrosoftToken,UploadedExcel
import os
import uuid

User = get_user_model()

def get_o365_login_url(request):
    auth_url = (
        f"{settings.O365_AUTHORITY}/oauth2/v2.0/authorize"
        f"?client_id={settings.O365_CLIENT_ID}"
        f"&response_type=code"
        f"&redirect_uri={settings.O365_REDIRECT_URI}"
        f"&response_mode=query"
        f"&scope={' '.join(settings.O365_SCOPE)}"
    )
    return JsonResponse({"auth_url": auth_url})

# --- callback: exchange + validate + create user + save tokens + issue own JWTs ---
def o365_callback(request):
    code = request.GET.get("code")
    if not code:
        error = request.GET.get("error_description") or request.GET.get("error") or "Missing authorization code"
        return HttpResponseBadRequest(error)

    token_url = f"{settings.O365_AUTHORITY}/oauth2/v2.0/token"
    payload = {
        "client_id": settings.O365_CLIENT_ID,
        "client_secret": settings.O365_CLIENT_SECRET,
        "grant_type": "authorization_code",
        "code": code,
        "redirect_uri": settings.O365_REDIRECT_URI,
    }

    r = requests.post(token_url, data=payload)
    if r.status_code != 200:
        return JsonResponse(r.json(), status=r.status_code)

    token_data = r.json()
    id_token = token_data.get("id_token")
    access_token = token_data.get("access_token")
    refresh_token = token_data.get("refresh_token")
    expires_in = int(token_data.get("expires_in", 3600))

    # Validate id_token (same as before) ...
    try:
        jwks_url = f"{settings.O365_AUTHORITY}/discovery/v2.0/keys"
        jwk_client = PyJWKClient(jwks_url)
        signing_key = jwk_client.get_signing_key_from_jwt(id_token).key
        issuer = f"{settings.O365_AUTHORITY}/v2.0"
        claims = jwt_decode(id_token, signing_key, algorithms=["RS256"], audience=settings.O365_CLIENT_ID, issuer=issuer)
    except Exception as e:
        return JsonResponse({"error": "invalid_id_token", "detail": str(e)}, status=400)

    oid = claims.get("oid") or claims.get("sub")
    username = f"ms_{oid}"
    email = claims.get("email") or claims.get("preferred_username") or ""
    first_name = claims.get("given_name", "")
    last_name = claims.get("family_name", "")

    user, created = User.objects.get_or_create(username=username, defaults={
        "email": email,
        "first_name": first_name,
        "last_name": last_name,
    })
    if created:
        user.set_unusable_password()
        user.save()

    expires_at = timezone.now() + timedelta(seconds=expires_in)
    MicrosoftToken.objects.update_or_create(
        user=user,
        defaults={
            "access_token": access_token,
            "refresh_token": refresh_token,
            "id_token": id_token,
            "scope": token_data.get("scope", ""),
            "expires_at": expires_at,
        }
    )

    refresh = RefreshToken.for_user(user)
    access_our = str(refresh.access_token)
    refresh_our = str(refresh)

    # 🔹 Redirect to React frontend with tokens in query params
    params = {
        "access": access_our,
        "refresh": refresh_our,
        "username": user.username,
        "email": user.email,
    }
    redirect_url = "http://localhost:5173/callback?" + urllib.parse.urlencode(params)
    return redirect(redirect_url)

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def me(request):
    user = request.user
    return Response({
        "username": user.username,
        "email": user.email,
        "first_name": user.first_name,
        "last_name": user.last_name,
    })

class RefreshMsTokenView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        try:
            ms = request.user.ms_token
        except MicrosoftToken.DoesNotExist:
            return Response({"detail": "no ms token stored"}, status=status.HTTP_400_BAD_REQUEST)

        if not ms.refresh_token:
            return Response({"detail": "no refresh token available"}, status=status.HTTP_400_BAD_REQUEST)

        token_url = f"{settings.O365_AUTHORITY}/oauth2/v2.0/token"
        payload = {
            "client_id": settings.O365_CLIENT_ID,
            "client_secret": settings.O365_CLIENT_SECRET,
            "grant_type": "refresh_token",
            "refresh_token": ms.refresh_token,
            "scope": " ".join(settings.O365_SCOPE),
        }
        r = requests.post(token_url, data=payload)
        if r.status_code != 200:
            return Response(r.json(), status=r.status_code)

        data = r.json()
        expires_in = int(data.get("expires_in", 3600))
        ms.access_token = data.get("access_token")
        ms.refresh_token = data.get("refresh_token", ms.refresh_token)  # sometimes not returned
        ms.id_token = data.get("id_token", ms.id_token)
        ms.scope = data.get("scope", ms.scope)
        ms.expires_at = timezone.now() + timedelta(seconds=expires_in)
        ms.save()

        return Response({"detail": "refreshed", "ms_expires_at": ms.expires_at.isoformat()})


class UploadExcelView(APIView):
    parser_classes = [MultiPartParser, FormParser]
    permission_classes = [IsAuthenticated]

    def post(self, request, format=None):
        if 'file' not in request.FILES:
            return Response({'error': 'No file provided. Use form field "file".'}, status=status.HTTP_400_BAD_REQUEST)

        file_obj = request.FILES['file']
        filename = file_obj.name.lower()
        if not (filename.endswith('.xlsx') or filename.endswith('.xls')):
            return Response({'error': 'Unsupported file type. Upload .xlsx or .xls'}, status=status.HTTP_400_BAD_REQUEST)

        sheet_name = request.query_params.get('sheet', None)
        all_sheets = request.query_params.get('all_sheets', 'false').lower() == 'true'

        try:
            # Process Excel file
            if all_sheets:
                sheets = pd.read_excel(file_obj, sheet_name=None, engine="openpyxl")
                result = {name: df.fillna("").to_dict(orient="records") for name, df in sheets.items()}
            else:
                df = pd.read_excel(file_obj, sheet_name=sheet_name, engine="openpyxl")
                result = df.fillna("").to_dict(orient="records")

            # Save to DB
            uploaded_excel = UploadedExcel.objects.create(
                user=request.user,
                file=file_obj,
                parsed_data=result
            )

            return Response(
                {"id": str(uploaded_excel.id), "data": result},
                status=status.HTTP_201_CREATED
            )

        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class GetExcelDataView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, pk):
        try:
            uploaded_excel = UploadedExcel.objects.get(pk=pk, user=request.user)
            return Response(
                {"id": str(uploaded_excel.id), "data": uploaded_excel.parsed_data},
                status=status.HTTP_200_OK
            )
        except UploadedExcel.DoesNotExist:
            return Response({"error": "File not found"}, status=status.HTTP_404_NOT_FOUND)