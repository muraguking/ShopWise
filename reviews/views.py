from django.shortcuts import render, get_object_or_404
from django.http import JsonResponse
from django.contrib.auth.decorators import login_required
from django.views.decorators.http import require_POST
from products.models import Product
from .models import Review
import json

@login_required
@require_POST
def submit_review(request):
    try:
        data = json.loads(request.body)
        product_id = data.get('product_id')
        rating = int(data.get('rating', 5))
        comment = data.get('comment', '')
        
        product = get_object_or_404(Product, id=product_id)
        
        review, created = Review.objects.update_or_create(
            user=request.user,
            product=product,
            defaults={'rating': rating, 'comment': comment}
        )
        
        return JsonResponse({
            'status': 'success',
            'message': 'Your review has been submitted!',
            'review': {
                'user': request.user.get_full_name() or request.user.username,
                'rating': review.rating,
                'comment': review.comment,
                'created_at': review.created_at.strftime('%b %d, %Y')
            }
        })
    except Exception as e:
        return JsonResponse({'status': 'error', 'message': str(e)}, status=400)

def load_reviews(request, product_id):
    product = get_object_or_404(Product, id=product_id)
    reviews = Review.objects.filter(product=product).order_by('-created_at')
    
    review_data = []
    for r in reviews:
        review_data.append({
            'user': r.user.get_full_name() or r.user.username,
            'rating': r.rating,
            'comment': r.comment,
            'created_at': r.created_at.strftime('%b %d, %Y')
        })
        
    return JsonResponse({'status': 'success', 'reviews': review_data})
