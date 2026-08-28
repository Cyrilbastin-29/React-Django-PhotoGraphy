export interface DjangoFile {
  path: string;
  name: string;
  category: 'core' | 'gallery' | 'accounts' | 'bookings' | 'templates' | 'config';
  language: 'python' | 'html' | 'css' | 'plaintext';
  code: string;
}

export const DJANGO_FILES: DjangoFile[] = [
  {
    path: 'requirements.txt',
    name: 'requirements.txt',
    category: 'config',
    language: 'plaintext',
    code: `Django==5.0.6
Pillow==10.3.0
django-crispy-forms==2.1
crispy-bootstrap5==2024.2
python-dotenv==1.0.1
gunicorn==22.0.0
asgiref==3.8.1
sqlparse==0.5.0
`
  },
  {
    path: 'photography/manage.py',
    name: 'manage.py',
    category: 'core',
    language: 'python',
    code: `#!/usr/bin/env python
"""Django's command-line utility for administrative tasks."""
import os
import sys

def main():
    """Run administrative tasks."""
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'photography.settings')
    try:
        from django.core.management import execute_from_command_line
    except ImportError as exc:
        raise ImportError(
            "Couldn't import Django. Are you sure it's installed and "
            "available on your PYTHONPATH environment variable? Did you "
            "forget to activate a virtual environment?"
        ) from exc
    execute_from_command_line(sys.argv)

if __name__ == '__main__':
    main()
`
  },
  {
    path: 'photography/photography/settings.py',
    name: 'settings.py',
    category: 'core',
    language: 'python',
    code: `"""
Django settings for Navi Photography project.
Developer: CYRIL BASTIN A
"""
import os
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()

BASE_DIR = Path(__file__).resolve().parent.parent

SECRET_KEY = os.environ.get('SECRET_KEY', 'django-insecure-navi-photography-luxury-production-key-2026')

DEBUG = os.environ.get('DEBUG', 'True') == 'True'

ALLOWED_HOSTS = ['*']

# Application definition
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    
    # Third party
    'crispy_forms',
    'crispy_bootstrap5',
    
    # Navi Photography Custom Apps
    'gallery.apps.GalleryConfig',
    'accounts.apps.AccountsConfig',
    'bookings.apps.BookingsConfig',
]

MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'photography.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [BASE_DIR / 'templates'],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
                'django.template.context_processors.media',
            ],
        },
    },
]

WSGI_APPLICATION = 'photography.wsgi.application'

# Database - SQLite3
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}

# Password validation
AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator'},
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator', 'OPTIONS': {'min_length': 6}},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator'},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator'},
]

# Internationalization
LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'UTC'
USE_I18N = True
USE_TZ = True

# Static files (CSS, JavaScript, Images)
STATIC_URL = '/static/'
STATICFILES_DIRS = [BASE_DIR / 'static']
STATIC_ROOT = BASE_DIR / 'staticfiles'

# Media files (User & Admin uploaded photos via Pillow)
MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

CRISPY_ALLOWED_TEMPLATE_PACKS = 'bootstrap5'
CRISPY_TEMPLATE_PACK = 'bootstrap5'

LOGIN_URL = 'accounts:login'
LOGIN_REDIRECT_URL = 'accounts:dashboard'
LOGOUT_REDIRECT_URL = 'gallery:home'
`
  },
  {
    path: 'photography/photography/urls.py',
    name: 'urls.py (Project)',
    category: 'core',
    language: 'python',
    code: `"""
Project URL Configuration for Navi Photography
"""
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('gallery.urls')),
    path('accounts/', include('accounts.urls')),
    path('bookings/', include('bookings.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)

admin.site.site_header = "Navi Photography Admin Studio"
admin.site.site_title = "Navi Photography Portal"
admin.site.index_title = "Welcome, Cyril Bastin A"
`
  },
  {
    path: 'photography/gallery/models.py',
    name: 'models.py (Gallery)',
    category: 'gallery',
    language: 'python',
    code: `from django.db import models
from django.contrib.auth.models import User
from django.utils.text import slugify

class Category(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=120, unique=True, blank=True)
    description = models.TextField(blank=True)
    cover_image = models.ImageField(upload_to='categories/', blank=True, null=True)

    class Meta:
        verbose_name_plural = "Categories"
        ordering = ['name']

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name

class Photo(models.Model):
    title = models.CharField(max_length=200)
    image = models.ImageField(upload_to='photos/')
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name='photos')
    description = models.TextField(blank=True)
    featured = models.BooleanField(default=False)
    camera_gear = models.CharField(max_length=255, blank=True, help_text="e.g. Sony A1 • 50mm f/1.2 GM")
    location = models.CharField(max_length=200, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.title} ({self.category.name})"

class Service(models.Model):
    title = models.CharField(max_length=150)
    slug = models.SlugField(max_length=160, unique=True, blank=True)
    image = models.ImageField(upload_to='services/')
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2, help_text="Starting investment in USD")
    features = models.TextField(help_text="Line-separated list of included package deliverables")
    duration = models.CharField(max_length=100, default="Full Day")
    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def get_features_list(self):
        return [f.strip() for f in self.features.split('\\n') if f.strip()]

    def __str__(self):
        return self.title

class Testimonial(models.Model):
    name = models.CharField(max_length=150)
    role = models.CharField(max_length=150, blank=True, help_text="e.g. Santorini Wedding Couple")
    image = models.ImageField(upload_to='testimonials/', blank=True, null=True)
    message = models.TextField()
    rating = models.PositiveIntegerField(default=5)
    event_date = models.CharField(max_length=100, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Review by {self.name} ({self.rating} Stars)"

class ContactMessage(models.Model):
    name = models.CharField(max_length=150)
    email = models.EmailField()
    phone = models.CharField(max_length=50, blank=True)
    subject = models.CharField(max_length=200)
    message = models.TextField()
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"Message from {self.name} - {self.subject}"

class Favorite(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='favorites')
    photo = models.ForeignKey(Photo, on_delete=models.CASCADE, related_name='favorited_by')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'photo')

    def __str__(self):
        return f"{self.user.username} favorited {self.photo.title}"
`
  },
  {
    path: 'photography/gallery/views.py',
    name: 'views.py (Gallery)',
    category: 'gallery',
    language: 'python',
    code: `from django.shortcuts import render, get_object_or_404, redirect
from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.http import JsonResponse
from django.core.paginator import Paginator
from django.db.models import Q
from .models import Photo, Category, Service, Testimonial, ContactMessage, Favorite
from .forms import ContactForm

def home(request):
    featured_photos = Photo.objects.filter(featured=True)[:6]
    services = Service.objects.all()[:6]
    testimonials = Testimonial.objects.all()[:4]
    
    # Calculate stats
    stats = {
        'years': 12,
        'weddings': 450,
        'shoots': 1200,
        'awards': 28,
    }
    
    context = {
        'featured_photos': featured_photos,
        'services': services,
        'testimonials': testimonials,
        'stats': stats,
    }
    return render(request, 'home.html', context)

def about(request):
    return render(request, 'about.html')

def gallery(request):
    category_slug = request.GET.get('category')
    search_query = request.GET.get('q')
    
    photos_list = Photo.objects.select_related('category').all()
    categories = Category.objects.all()

    if category_slug:
        photos_list = photos_list.filter(category__slug=category_slug)
        
    if search_query:
        photos_list = photos_list.filter(
            Q(title__icontains=search_query) |
            Q(description__icontains=search_query) |
            Q(location__icontains=search_query) |
            Q(camera_gear__icontains=search_query)
        )

    paginator = Paginator(photos_list, 12)
    page_number = request.GET.get('page')
    page_obj = paginator.get_page(page_number)

    user_favorites = []
    if request.user.is_authenticated:
        user_favorites = list(request.user.favorites.values_list('photo_id', flat=True))

    context = {
        'page_obj': page_obj,
        'categories': categories,
        'selected_category': category_slug,
        'search_query': search_query,
        'user_favorites': user_favorites,
    }
    return render(request, 'gallery.html', context)

def services_view(request):
    services = Service.objects.all()
    return render(request, 'services.html', {'services': services})

def contact_view(request):
    if request.method == 'POST':
        form = ContactForm(request.POST)
        if form.is_valid():
            form.save()
            messages.success(request, 'Thank you! Your message has been sent to Cyril Bastin A.')
            return redirect('gallery:contact')
        else:
            messages.error(request, 'Please correct the errors in the contact form.')
    else:
        form = ContactForm()
        
    return render(request, 'contact.html', {'form': form})

@login_required
def toggle_favorite(request, photo_id):
    photo = get_object_or_404(Photo, id=photo_id)
    fav, created = Favorite.objects.get_or_create(user=request.user, photo=photo)
    
    if not created:
        fav.delete()
        favorited = False
        messages.info(request, f'Removed "{photo.title}" from favorites.')
    else:
        favorited = True
        messages.success(request, f'Added "{photo.title}" to your favorites.')
        
    if request.headers.get('x-requested-with') == 'XMLHttpRequest':
        return JsonResponse({'status': 'ok', 'favorited': favorited})
        
    return redirect(request.META.get('HTTP_REFERER', 'gallery:gallery'))
`
  },
  {
    path: 'photography/bookings/models.py',
    name: 'models.py (Bookings)',
    category: 'bookings',
    language: 'python',
    code: `from django.db import models
from django.contrib.auth.models import User
from gallery.models import Service

class Booking(models.Model):
    STATUS_CHOICES = [
        ('Pending', 'Pending Review'),
        ('Confirmed', 'Confirmed & Reserved'),
        ('Completed', 'Completed & Delivered'),
        ('Cancelled', 'Cancelled'),
    ]

    user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='bookings')
    name = models.CharField(max_length=150)
    email = models.EmailField()
    phone = models.CharField(max_length=50)
    event_date = models.DateField()
    service = models.ForeignKey(Service, on_delete=models.PROTECT, related_name='bookings')
    location = models.CharField(max_length=255)
    message = models.TextField(blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Pending')
    admin_notes = models.TextField(blank=True, help_text="Internal studio notes & contract updates")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"Booking #{self.id} - {self.name} ({self.service.title})"
`
  },
  {
    path: 'photography/bookings/forms.py',
    name: 'forms.py (Bookings)',
    category: 'bookings',
    language: 'python',
    code: `from django import forms
from .models import Booking

class BookingForm(forms.ModelForm):
    class Meta:
        model = Booking
        fields = ['name', 'email', 'phone', 'event_date', 'service', 'location', 'message']
        widgets = {
            'name': forms.TextInput(attrs={'class': 'form-control', 'placeholder': 'Full Name'}),
            'email': forms.EmailInput(attrs={'class': 'form-control', 'placeholder': 'Email Address'}),
            'phone': forms.TextInput(attrs={'class': 'form-control', 'placeholder': '+1 (555) 000-0000'}),
            'event_date': forms.DateInput(attrs={'class': 'form-control', 'type': 'date'}),
            'service': forms.Select(attrs={'class': 'form-select'}),
            'location': forms.TextInput(attrs={'class': 'form-control', 'placeholder': 'City, Venue or Country'}),
            'message': forms.Textarea(attrs={'class': 'form-control', 'rows': 4, 'placeholder': 'Tell us about your shoot vision...'}),
        }
`
  },
  {
    path: 'photography/accounts/models.py',
    name: 'models.py (Accounts/Profile)',
    category: 'accounts',
    language: 'python',
    code: `from django.db import models
from django.contrib.auth.models import User
from django.db.models.signals import post_save
from django.dispatch import receiver

class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    profile_image = models.ImageField(upload_to='profiles/', default='profiles/default_avatar.jpg', blank=True)
    phone = models.CharField(max_length=50, blank=True)
    bio = models.TextField(blank=True)
    location = models.CharField(max_length=150, blank=True)

    def __str__(self):
        return f"Profile of {self.user.username}"

@receiver(post_save, sender=User)
def create_or_update_user_profile(sender, instance, created, **kwargs):
    if created:
        Profile.objects.create(user=instance)
    else:
        instance.profile.save()
`
  },
  {
    path: 'photography/templates/base.html',
    name: 'base.html',
    category: 'templates',
    language: 'html',
    code: `{% load static %}
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{% block title %}Navi Photography | Cyril Bastin A{% endblock %}</title>
  
  <!-- Bootstrap 5 CSS -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  
  <!-- Google Fonts: Cinzel & Plus Jakarta Sans -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  
  <!-- FontAwesome -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  
  <!-- Custom Luxury Dark CSS -->
  <link rel="stylesheet" href="{% static 'css/style.css' %}">
  
  {% block extra_head %}{% endblock %}
</head>
<body class="bg-dark text-light">

  <!-- Sticky Navbar -->
  <nav class="navbar navbar-expand-lg navbar-dark fixed-top luxury-nav" id="mainNavbar">
    <div class="container">
      <a class="navbar-brand d-flex align-items-center gap-2" href="{% url 'gallery:home' %}">
        <i class="fa-solid fa-camera-retro text-gold"></i>
        <span class="brand-title font-cinzel">NAVI <span class="text-gold font-light">PHOTOGRAPHY</span></span>
      </a>
      
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
        <span class="navbar-toggler-icon"></span>
      </button>
      
      <div class="collapse navbar-collapse" id="navMenu">
        <ul class="navbar-nav mx-auto mb-2 mb-lg-0">
          <li class="nav-item"><a class="nav-link" href="{% url 'gallery:home' %}">Home</a></li>
          <li class="nav-item"><a class="nav-link" href="{% url 'gallery:about' %}">About</a></li>
          <li class="nav-item"><a class="nav-link" href="{% url 'gallery:gallery' %}">Gallery</a></li>
          <li class="nav-item"><a class="nav-link" href="{% url 'gallery:services' %}">Services</a></li>
          <li class="nav-item"><a class="nav-link" href="{% url 'bookings:book' %}">Booking</a></li>
          <li class="nav-item"><a class="nav-link" href="{% url 'gallery:contact' %}">Contact</a></li>
        </ul>
        
        <div class="d-flex align-items-center gap-3">
          {% if user.is_authenticated %}
            <a href="{% url 'accounts:dashboard' %}" class="btn btn-outline-gold btn-sm">
              <i class="fa-solid fa-user me-1"></i> {{ user.first_name|default:user.username }}
            </a>
            <a href="{% url 'accounts:logout' %}" class="btn btn-sm btn-dark">Logout</a>
          {% else %}
            <a href="{% url 'accounts:login' %}" class="btn btn-sm btn-link text-light text-decoration-none">Login</a>
            <a href="{% url 'accounts:register' %}" class="btn btn-gold btn-sm">Register</a>
          {% endif %}
        </div>
      </div>
    </div>
  </nav>

  <!-- Messages / Flash Alerts -->
  <div class="container mt-5 pt-4">
    {% if messages %}
      {% for message in messages %}
        <div class="alert alert-{{ message.tags }} alert-dismissible fade show mt-3" role="alert">
          {{ message }}
          <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
      {% endfor %}
    {% endif %}
  </div>

  <!-- Page Content -->
  <main class="min-vh-100">
    {% block content %}{% endblock %}
  </main>

  <!-- Luxury Footer -->
  <footer class="luxury-footer py-5 border-top border-secondary">
    <div class="container">
      <div class="row g-4">
        <div class="col-lg-4">
          <h5 class="font-cinzel text-gold mb-3">NAVI PHOTOGRAPHY</h5>
          <p class="text-muted small">Cyril Bastin A is an internationally recognized master photographer crafting timeless wedding and fashion heirlooms.</p>
        </div>
        <div class="col-lg-4">
          <h6 class="text-uppercase text-light mb-3 font-cinzel">Quick Links</h6>
          <ul class="list-unstyled small">
            <li><a href="{% url 'gallery:gallery' %}" class="text-muted text-decoration-none">Complete Portfolio</a></li>
            <li><a href="{% url 'gallery:services' %}" class="text-muted text-decoration-none">Investment & Pricing</a></li>
            <li><a href="{% url 'bookings:book' %}" class="text-muted text-decoration-none">Reserve Session</a></li>
          </ul>
        </div>
        <div class="col-lg-4">
          <h6 class="text-uppercase text-light mb-3 font-cinzel">Studio & Direct Contact</h6>
          <p class="text-muted small mb-1"><i class="fa-solid fa-location-dot text-gold me-2"></i> 450 Lexington Ave, New York, NY</p>
          <p class="text-muted small mb-1"><i class="fa-solid fa-envelope text-gold me-2"></i> cyril.bastin@naviphotography.com</p>
        </div>
      </div>
      <div class="border-top border-secondary mt-4 pt-3 text-center text-muted small">
        © {% now "Y" %} Navi Photography by Cyril Bastin A. Django Full-Stack Application.
      </div>
    </div>
  </footer>

  <!-- Bootstrap JS -->
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
  <script src="{% static 'js/main.js' %}"></script>
  {% block extra_js %}{% endblock %}
</body>
</html>
`
  }
];
