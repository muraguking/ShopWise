from django.urls import path
from . import views

app_name = 'reviews'

urlpatterns = [
    path('submit/', views.submit_review, name='submit_review'),
    path('product/<int:product_id>/', views.load_reviews, name='load_reviews'),
]
