from django import forms

class ContactForm(forms.Form):
    DEPARTMENT_CHOICES = [
        ('General Enquiry', 'General Enquiry'),
        ('Order Support', 'Order Support'),
        ('Returns & Refunds', 'Returns & Refunds'),
        ('Partnership', 'Partnership'),
        ('Other', 'Other'),
    ]
    
    name = forms.CharField(
        max_length=100, 
        widget=forms.TextInput(attrs={'placeholder': 'Your full name', 'required': 'required'})
    )
    email = forms.EmailField(
        widget=forms.EmailInput(attrs={'placeholder': 'Your email address', 'required': 'required'})
    )
    subject = forms.CharField(
        max_length=200, 
        widget=forms.TextInput(attrs={'placeholder': 'What is this about?', 'required': 'required'})
    )
    department = forms.ChoiceField(
        choices=DEPARTMENT_CHOICES,
        widget=forms.Select(attrs={'required': 'required'})
    )
    message = forms.CharField(
        widget=forms.Textarea(attrs={'placeholder': 'Write your message here...', 'rows': 5, 'required': 'required'})
    )
