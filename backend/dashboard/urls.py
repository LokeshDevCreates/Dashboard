from django.urls import path
from .views import UploadExcelView, RefreshMsTokenView, get_o365_login_url, o365_callback, me, GetExcelDataView
from rest_framework_simplejwt.views import TokenRefreshView 

urlpatterns = [
    path('upload-excel/', UploadExcelView.as_view(), name='upload-excel'),
    path("get-excel/<uuid:pk>/", GetExcelDataView.as_view(), name="get-excel"),
    path('auth/login/', get_o365_login_url),
    path('auth/callback/', o365_callback),
    path('auth/refresh-ms/', RefreshMsTokenView.as_view()),
    # token refresh endpoint for your own JWTs (optional, SimpleJWT built-in):
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path("me/", me),
]
