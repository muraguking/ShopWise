from django.views.generic import TemplateView, ListView, DetailView
from .models import Order

class CheckoutView(TemplateView):
    template_name = 'orders/checkout.html'

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        # In a real app, add cart items to context
        return context

class OrderSuccessView(TemplateView):
    template_name = 'orders/success.html'

class OrderListView(ListView):
    model = Order
    template_name = 'orders/order_list.html'
    context_object_name = 'orders'

class OrderDetailView(DetailView):
    model = Order
    template_name = 'orders/order_detail.html'
    context_object_name = 'order'
