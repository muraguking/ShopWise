from django.contrib import admin
from .models import Address

@admin.register(Address)
class AddressAdmin(admin.ModelAdmin):
    list_display = ['user', 'label', 'city', 'is_default']
    list_filter = ['city', 'is_default']
    search_fields = ['user__email', 'user__username', 'full_name', 'label']
