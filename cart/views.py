from django.views.generic import TemplateView
from django.shortcuts import get_object_or_404
from django.http import JsonResponse
from products.models import Product
from .models import Cart, CartItem
from django.contrib.auth.decorators import login_required
from django.views.decorators.http import require_POST
import json

class CartView(TemplateView):
    template_name = 'cart/cart.html'

@require_POST
def add_to_cart(request):
    try:
        data = json.loads(request.body)
        product_id = data.get('product_id')
        quantity = int(data.get('quantity', 1))
        
        product = get_object_or_404(Product, id=product_id)
        
        if product.stock < quantity:
            return JsonResponse({'status': 'error', 'message': f'Only {product.stock} items left in stock.'}, status=400)
            
        cart, created = Cart.objects.get_or_create(user=request.user)
        cart_item, item_created = CartItem.objects.get_or_create(cart=cart, product=product)
        
        if not item_created:
            cart_item.quantity += quantity
        else:
            cart_item.quantity = quantity
            
        cart_item.save()
        
        # Calculate total items in cart for badge
        cart_count = CartItem.objects.filter(cart=cart).count()
        
        return JsonResponse({
            'status': 'success', 
            'message': f'{product.name} added to your cart!',
            'cart_count': cart_count
        })
    except Exception as e:
        return JsonResponse({'status': 'error', 'message': str(e)}, status=400)
