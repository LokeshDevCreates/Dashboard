# dashboard/models.py
import uuid
from django.db import models
from django.conf import settings
from django.utils import timezone
from django.contrib.auth import get_user_model
User = get_user_model()

class MicrosoftToken(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='ms_token')
    access_token = models.TextField()
    refresh_token = models.TextField(blank=True, null=True)
    id_token = models.TextField(blank=True, null=True)
    scope = models.CharField(max_length=500, blank=True)
    expires_at = models.DateTimeField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def is_expired(self):
        return timezone.now() >= self.expires_at

    def __str__(self):
        return f"Microsoft tokens for {self.user}"
    
class UploadedExcel(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="excels")
    file = models.FileField(upload_to="excels/")  # will save in MEDIA_ROOT/excels/
    parsed_data = models.JSONField()  # stores parsed Excel as JSON
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Excel {self.id} uploaded by {self.user.username}"

