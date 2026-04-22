# 🛍️ ShopWise — E-Commerce Platform

> **Shop Smarter. Live Better.**
> A full-stack e-commerce web application built for the Kenyan market.

---

## 📌 Overview

ShopWise is a fully featured online shopping platform built with Django, HTML, CSS, and vanilla JavaScript. It provides Kenyan shoppers with a world-class e-commerce experience — from browsing thousands of products across 10 major categories, to secure checkout, order tracking, and account management. The platform is designed with a clean white-and-green aesthetic, mobile responsiveness, and a strong focus on trust, speed, and usability.

---

## 🌐 Live Demo

> Coming soon — deployment in progress.

---

## 🧰 Tech Stack

| Layer        | Technology                           |
|--------------|--------------------------------------|
| Backend      | Python 3.x · Django 4.x             |
| Frontend     | HTML5 · CSS3 · Vanilla JavaScript    |
| Database     | SQLite (development)                 |
| Auth         | Django built-in auth system          |
| Admin Panel  | Django Jazzmin (green theme)         |
| Forms        | django-crispy-forms + crispy-bootstrap5 |
| Images       | Pillow                               |
| Fonts        | Google Fonts — Playfair Display + DM Sans |
| Icons        | Font Awesome 6 · Boxicons            |

---

## 🎨 Design System

| Token          | Value                  |
|----------------|------------------------|
| Primary color  | #2D6A2D (Forest Green) |
| Background     | #F5F0E8 (Warm Cream)   |
| White          | #FFFFFF                |
| Font color     | #111111 (Near Black)   |
| Accent hover   | #4A9B4A (Light Green)  |
| Heading font   | Playfair Display       |
| Body font      | DM Sans                |

---

## 📁 Project Structure
ShopWise/
├── myvenv/                  ← Python virtual environment
├── ShopWise/                ← Django project config
│   ├── settings.py
│   ├── urls.py
│   ├── wsgi.py
│   └── asgi.py
├── core/                    ← Homepage, About, Contact
├── products/                ← Catalog, Detail, Search, Categories
├── accounts/                ← Register, Login, Profile, Addresses
├── cart/                    ← Cart management
├── orders/                  ← Checkout, Order history
├── wishlist/                ← Saved products
├── reviews/                 ← Ratings and reviews
├── coupons/                 ← Discount codes
├── static/
│   ├── css/
│   │   ├── base.css
│   │   └── components.css
│   └── js/
│       └── main.js
├── templates/
│   ├── base.html
│   ├── core/
│   ├── products/
│   ├── accounts/
│   ├── cart/
│   ├── orders/
│   ├── wishlist/
│   └── partials/
├── media/
├── db.sqlite3
└── manage.py
---

## ✨ Features

### 🛒 Shopping Experience
- Browse products across 10 major categories and 50+ subcategories
- Advanced filtering — category, price range, rating, availability
- Live AJAX search with instant dropdown suggestions
- Product detail pages with image gallery, zoom, and thumbnails
- Stock level indicators with low-stock warnings
- Verified customer ratings and reviews
- Related products and recently viewed (localStorage)
- Share products to Facebook, Twitter/X, and WhatsApp

### 🧺 Cart & Checkout
- AJAX add to cart — no page reload
- Quantity stepper with stock limit enforcement
- Coupon code system — percentage and fixed discounts
- Multi-step checkout — Address → Shipping → Payment → Review
- Payment options: Card, M-Pesa (coming soon), Cash on Delivery
- Order confirmation with animated success state

### 👤 User Accounts
- Register with email, name, and phone
- Password strength meter and real-time match indicator
- Profile management — name, email, phone, avatar
- Multiple saved delivery addresses
- Full order history with status tracking
- Wishlist — save and manage favourite products

### 🗂️ Product Categories
1. Electronics
2. Fashion & Clothing
3. Beauty & Personal Care
4. Home & Kitchen
5. Sports & Fitness
6. Groceries & Food
7. Books, Music & Entertainment
8. Toys & Baby
9. Automotive
10. Phones & Gadgets

### 🛠️ Admin & Management
- Jazzmin-powered admin dashboard with ShopWise green theme
- Full product management — add, edit, delete, toggle visibility
- Category management with parent/child hierarchy
- Order management with status updates
- Coupon creation and management
- Contact message inbox
- Newsletter subscriber list

### 🎨 UI & UX
- Fully responsive — mobile, tablet, and desktop
- Sticky header with live cart and wishlist counters
- Mega menu with all categories
- Animated hero slider on homepage
- Toast notifications for cart and wishlist actions
- FAQ accordion on contact page
- Scroll-triggered stat counter animations
- Back-to-top button
- Lazy loading on all product images

---

## 🚀 Getting Started

### Prerequisites
- Python 3.9+
- pip
- Git

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/shopwise.git
cd shopwise

# 2. Activate the virtual environment
# Windows:
myvenv\Scripts\activate
# macOS / Linux:
source myvenv/bin/activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Apply migrations
python manage.py makemigrations
python manage.py migrate

# 5. Seed categories and sample products
python manage.py seed_data

# 6. Collect static files
python manage.py collectstatic --noinput

# 7. Create admin superuser
python manage.py createsuperuser

# 8. Start the server
python manage.py runserver
```

Open your browser:
- **Website:** http://127.0.0.1:8000/
- **Admin Panel:** http://127.0.0.1:8000/admin/

## 🔐 Environment Variables

Create a `.env` file in the root folder:

```env
SECRET_KEY=your-secret-django-key-here
DEBUG=True
ALLOWED_HOSTS=127.0.0.1,localhost
DATABASE_URL=sqlite:///db.sqlite3
MEDIA_ROOT=media/
STATIC_ROOT=staticfiles/
```
> ⚠️ Never commit your `.env` file. It is already listed in `.gitignore`.

## 📦 Dependencies
Django>=4.2
Pillow>=10.0
django-crispy-forms>=2.0
crispy-bootstrap5>=0.7
django-jazzmin>=2.6
python-dotenv>=1.0

Install all at once:
```bash
pip install -r requirements.txt
```

---

## 🌍 Pages & URLs

| Page            | URL                     |
|-----------------|-------------------------|
| Homepage        | /                       |
| Product Catalog | /products/              |
| Product Detail  | /products/\<slug\>/     |
| Category Page   | /category/\<slug\>/     |
| Search Results  | /search/?q=             |
| Cart            | /cart/                  |
| Checkout        | /checkout/              |
| Order History   | /orders/                |
| Wishlist        | /wishlist/              |
| Register        | /accounts/register/     |
| Login           | /accounts/login/        |
| Profile         | /accounts/profile/      |
| About Us        | /about/                 |
| Contact Us      | /contact/               |
| Admin Panel     | /admin/                 |

---

## 🧪 Seed Data

```bash
python manage.py seed_data
```

Creates:
- All 10 categories with subcategories
- 40 sample products with placeholder images
- 2 test user accounts
- Sample product reviews

---

## 🗺️ Roadmap

- [ ] M-Pesa payment integration (Daraja API)
- [ ] Email notifications for order updates
- [ ] Product comparison feature
- [ ] Multi-vendor seller dashboard
- [ ] Mobile app (React Native)
- [ ] Loyalty points and rewards system
- [ ] AI-powered product recommendations
- [ ] Live order tracking

---

## 🤝 Contributing

1. Fork the repository
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your message"`
4. Push: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author Jeff Muragu

**Built with ❤️ in Nairobi, Kenya**

ShopWise — *Shop Smarter. Live Better.*
