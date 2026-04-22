from django.urls import path
from . import views

app_name = 'products'

urlpatterns = [
    path('', views.ProductListView.as_view(), name='product_list'),
    path('category/<slug:category_slug>/', views.ProductListView.as_view(), name='category_products'),
    path('product/<slug:slug>/', views.product_detail, name='product_detail'),
    path('search/', views.SearchResultsView.as_view(), name='search_results'),
]
