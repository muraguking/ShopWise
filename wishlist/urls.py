from django.urls import path
from . import views

app_name = 'wishlist'

urlpatterns = [
    path('', views.WishlistView.as_view(), name='wishlist_detail'),
    path('toggle/', views.wishlist_toggle, name='wishlist_toggle'),
]
