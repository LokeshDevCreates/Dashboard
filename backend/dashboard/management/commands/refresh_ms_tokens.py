# dashboard/management/commands/refresh_ms_tokens.py
from django.core.management.base import BaseCommand
from django.utils import timezone
from django.conf import settings
from django.utils.timezone import now
from dashboard.models import MicrosoftToken
from datetime import timedelta
import requests

class Command(BaseCommand):
    help = "Refresh Microsoft tokens for users whose tokens expire within threshold (default 10 minutes)"

    def add_arguments(self, parser):
        parser.add_argument("--threshold-minutes", type=int, default=10)

    def handle(self, *args, **options):
        threshold = now() + timedelta(minutes=options["threshold_minutes"])
        tokens = MicrosoftToken.objects.filter(expires_at__lte=threshold)
        for ms in tokens:
            if not ms.refresh_token:
                self.stdout.write(f"[SKIP] No refresh token for {ms.user}")
                continue
            token_url = f"{settings.O365_AUTHORITY}/oauth2/v2.0/token"
            payload = {
                "client_id": settings.O365_CLIENT_ID,
                "client_secret": settings.O365_CLIENT_SECRET,
                "grant_type": "refresh_token",
                "refresh_token": ms.refresh_token,
                "scope": " ".join(settings.O365_SCOPE),
            }
            r = requests.post(token_url, data=payload)
            if r.status_code == 200:
                data = r.json()
                expires_in = int(data.get("expires_in", 3600))
                ms.access_token = data.get("access_token")
                ms.refresh_token = data.get("refresh_token", ms.refresh_token)
                ms.id_token = data.get("id_token", ms.id_token)
                ms.scope = data.get("scope", ms.scope)
                ms.expires_at = now() + timedelta(seconds=expires_in)
                ms.save()
                self.stdout.write(f"[OK] Refreshed tokens for {ms.user}")
            else:
                self.stdout.write(f"[ERR] Failed to refresh for {ms.user}: {r.status_code} {r.text}")
