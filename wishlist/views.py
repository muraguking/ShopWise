from django.views.generic import TemplateView
from django.shortcuts import get_object_or_404
from django.http import JsonResponse
from products.models import Product
from .models import Wishlist, WishlistItem
from django.contrib.auth.decorators import login_required
from django.views.decorators.http import require_POST
import json

class WishlistView(TemplateView):
    template_name = 'wishlist/wishlist.html'

@login_required
@require_POST
def wishlist_toggle(request):
    try:
        data = json.loads(request.body)
        product_id = data.get('product_id')
        product = get_object_or_404(Product, id=product_id)
        
        wishlist, created = Wishlist.objects.get_or_create(user=request.user)
        wishlist_item = WishlistItem.objects.filter(wishlist=wishlist, product=product).first()
        
        if wishlist_item:
            wishlist_item.delete()
            added = False
            message = f'{product.name} removed from wishlist'
        else:
            WishlistItem.objects.create(wishlist=wishlist, product=product)
            added = True
            message = f'{product.name} added to wishlist'
            
        wishlist_count = WishlistItem.objects.filter(wishlist=wishlist).count()
        
        return JsonResponse({
            'status': 'success',
            'added': added,
            'message': message,
            'wishlist_count': wishlist_count
        })
    except Exception as e:
        return JsonResponse({'status': 'error', 'message': str(e)}, status=400)
