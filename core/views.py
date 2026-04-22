from django.shortcuts import render, redirect
from django.contrib import messages
from .models import ContactMessage
from .forms import ContactForm
from products.models import Product

def home_view(request):
    bestsellers = Product.objects.filter(is_bestseller=True, is_active=True)[:4]
    new_arrivals = Product.objects.filter(is_new_arrival=True, is_active=True)[:8]
    return render(request, 'core/home.html', {
        'bestsellers': bestsellers,
        'new_arrivals': new_arrivals
    })

def about_view(request):
    return render(request, 'core/about.html')

def contact_view(request):
    if request.method == 'POST':
        form = ContactForm(request.POST)
        if form.is_valid():
            ContactMessage.objects.create(
                name=form.cleaned_data['name'],
                email=form.cleaned_data['email'],
                subject=form.cleaned_data['subject'],
                department=form.cleaned_data['department'],
                message=form.cleaned_data['message'],
            )
            messages.success(request, 'Your message has been sent! We will get back to you shortly.')
            return redirect('core:contact')
    else:
        form = ContactForm()
    return render(request, 'core/contact.html', {'form': form})
