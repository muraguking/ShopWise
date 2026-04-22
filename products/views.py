from django.shortcuts import render, get_object_or_404
from django.contrib.auth.decorators import login_required
from django.http import JsonResponse
from django.views.generic import ListView
from django.db.models import Q, F
from .models import Product, ProductImage, Category
from reviews.models import Review
from cart.models import Cart, CartItem
from wishlist.models import Wishlist, WishlistItem
import json

def product_detail(request, slug):
    product = get_object_or_404(Product, slug=slug, is_active=True)
    images = product.images.all()
    primary_image = images.filter(is_primary=True).first() or images.first()
    other_images = images.exclude(id=primary_image.id) if primary_image else images
    reviews = Review.objects.filter(product=product).order_by('-created_at')
    review_count = reviews.count()
    avg_rating = product.rating_avg or 0
    rating_breakdown = {}
    for i in range(1, 6):
        count = reviews.filter(rating=i).count()
        rating_breakdown[i] = {
            'count': count,
            'percentage': (count / review_count * 100) if review_count > 0 else 0
        }
    
    related_products = Product.objects.filter(
        category=product.category,
        is_active=True
    ).exclude(id=product.id)[:4]
    
    in_wishlist = False
    if request.user.is_authenticated:
        in_wishlist = WishlistItem.objects.filter(
            wishlist__user=request.user,
            product=product
        ).exists()
    
    user_review = None
    if request.user.is_authenticated:
        user_review = reviews.filter(user=request.user).first()
    
    context = {
        'product': product,
        'primary_image': primary_image,
        'other_images': other_images,
        'reviews': reviews[:5],
        'review_count': review_count,
        'avg_rating': avg_rating,
        'rating_breakdown': rating_breakdown,
        'related_products': related_products,
        'in_wishlist': in_wishlist,
        'user_review': user_review,
        'stock_percentage': min(100, (product.stock / 20) * 100) if product.stock else 0,
        'saved_amount': (product.compare_price - product.price) if product.compare_price else 0,
    }
    return render(request, 'products/detail.html', context)

class ProductListView(ListView):
    model = Product
    template_name = 'products/catalog.html'
    context_object_name = 'products'
    paginate_by = 12

    def get_queryset(self):
        qs = super().get_queryset().filter(is_active=True)
        q = self.request.GET.get('q')
        cat_slug = self.kwargs.get('category_slug')
        filter_type = self.request.GET.get('filter')

        if q:
            qs = qs.filter(Q(name__icontains=q) | Q(description__icontains=q))
        if cat_slug:
            qs = qs.filter(category__slug=cat_slug)
        if filter_type == 'deals':
            qs = qs.filter(compare_price__gt=F('price'))
        if filter_type == 'new':
            qs = qs.filter(is_new_arrival=True)
        
        return qs

class CategoryListView(ListView):
    model = Category
    template_name = 'products/categories.html'
    context_object_name = 'categories'

class SearchResultsView(ListView):
    model = Product
    template_name = 'products/search_results.html'
    context_object_name = 'products'
