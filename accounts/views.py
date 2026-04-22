from django.contrib.auth.models import User
from django.contrib.auth import login, authenticate
from django.contrib import messages
from django.shortcuts import render, redirect
from django.views.generic import TemplateView
from django.contrib.auth.views import LoginView

def register_view(request):
    if request.user.is_authenticated:
        return redirect('core:home')
    if request.method == 'POST':
        first_name = request.POST.get('first_name', '').strip()
        last_name = request.POST.get('last_name', '').strip()
        email = request.POST.get('email', '').strip()
        phone = request.POST.get('phone', '').strip()
        password1 = request.POST.get('password1', '')
        password2 = request.POST.get('password2', '')
        errors = {}
        if not first_name:
            errors['first_name'] = 'First name is required.'
        if not last_name:
            errors['last_name'] = 'Last name is required.'
        if not email:
            errors['email'] = 'Email address is required.'
        elif User.objects.filter(email=email).exists():
            errors['email'] = 'An account with this email already exists.'
        if not phone:
            errors['phone'] = 'Phone number is required.'
        if not password1:
            errors['password1'] = 'Password is required.'
        elif len(password1) < 8:
            errors['password1'] = 'Password must be at least 8 characters.'
        if password1 != password2:
            errors['password2'] = 'Passwords do not match.'
        if errors:
            return render(request, 'accounts/register.html', {
                'errors': errors,
                'form_data': request.POST,
            })
        username = email
        user = User.objects.create_user(
            username=username,
            email=email,
            password=password1,
            first_name=first_name,
            last_name=last_name,
        )
        user.save()
        login(request, user)
        messages.success(request,
            f'Welcome to ShopWise, {first_name}! Your account has been created.')
        return redirect('core:home')
    return render(request, 'accounts/register.html')

class UserLoginView(LoginView):
    template_name = 'accounts/login.html'

class ProfileView(TemplateView):
    template_name = 'accounts/profile.html'

class AddressListView(TemplateView):
    template_name = 'accounts/addresses.html'
