import random
from django.core.management.base import BaseCommand
from django.utils.text import slugify
from products.models import Category, Product, ProductImage
from django.core.files.base import ContentFile
import requests

class Command(BaseCommand):
    help = 'Seed the database with categories and products'

    def handle(self, *args, **kwargs):
        self.stdout.write('Seeding data...')

        # Categories mapping
        categories_data = {
            'Electronics': ['Phones & Tablets', 'Laptops', 'TVs & Audio', 'Cameras', 'Accessories'],
            'Fashion & Clothing': ["Men's", "Women's", "Kids'", 'Shoes', 'Bags & Luggage'],
            'Beauty & Personal Care': ['Skincare', 'Haircare', 'Makeup', 'Fragrances', 'Wellness'],
            'Home & Kitchen': ['Furniture', 'Appliances', 'Bedding', 'Décor', 'Garden'],
            'Sports & Fitness': ['Gym Equipment', 'Outdoor', 'Sportswear', 'Footwear', 'Supplements'],
            'Groceries & Food': ['Fresh Produce', 'Snacks', 'Dairy', 'Cooking', 'Organic'],
            'Books, Music & Entertainment': ['Books', 'Movies', 'Music', 'Games', 'Instruments'],
            'Toys & Baby': ['Baby Gear', 'Toys', 'Educational', 'Baby Clothing', 'Nursery'],
            'Automotive': ['Car Accessories', 'Motorcycle', 'Tools', 'Car Care'],
            'Phones & Gadgets': []
        }

        # Create Categories
        for cat_name, subcats in categories_data.items():
            parent_cat, _ = Category.objects.get_or_create(name=cat_name)
            for sub_name in subcats:
                Category.objects.get_or_create(name=sub_name, parent=parent_cat)

        self.stdout.write('Categories created.')

        # Real-ish Product Names
        product_pool = [
            ("iPhone 15 Pro", "Electronics", "Latest Apple flagship phone."),
            ("Samsung Galaxy S24 Ultra", "Electronics", "Powerful Android smartphone."),
            ("MacBook Air M3", "Electronics", "Thinnest and lightest laptop."),
            ("Sony WH-1000XM5", "Electronics", "Industry leading noise canceling headphones."),
            ("DJI Mini 4 Pro", "Electronics", "Ultra-lightweight foldable drone."),
            ("Nike Air Max 270", "Fashion & Clothing", "Comfortable and stylish sneakers."),
            ("Levi's 501 Original", "Fashion & Clothing", "Classic denim jeans."),
            ("Adidas Ultraboost", "Fashion & Clothing", "High-performance running shoes."),
            ("Ray-Ban Aviator", "Fashion & Clothing", "Timeless sunglasses."),
            ("The North Face Parka", "Fashion & Clothing", "Warm winter jacket."),
            ("Dyson V15 Detect", "Home & Kitchen", "Powerful cordless vacuum."),
            ("Nespresso Vertuo", "Home & Kitchen", "Premium coffee machine."),
            ("Instant Pot Pro", "Home & Kitchen", "Multi-functional pressure cooker."),
            ("KitchenAid Artisan", "Home & Kitchen", "Professional stand mixer."),
            ("Philips Hue Starter Kit", "Home & Kitchen", "Smart home lighting."),
            ("Clinique Moisture Surge", "Beauty & Personal Care", "Refreshing hydrator."),
            ("Dior Sauvage", "Beauty & Personal Care", "Popular men's fragrance."),
            ("Olaplex No. 3", "Beauty & Personal Care", "Hair perfecting treatment."),
            ("Revlon One-Step", "Beauty & Personal Care", "Volumizer hair dryer."),
            ("La Roche-Posay Anthelios", "Beauty & Personal Care", "Advanced sunscreen."),
            ("Fitbit Charge 6", "Sports & Fitness", "Advanced fitness tracker."),
            ("Yoga Mat Non-Slip", "Sports & Fitness", "Premium grip mat."),
            ("Hydro Flask 32oz", "Sports & Fitness", "Insulated water bottle."),
            ("Bowflex SelectTech", "Sports & Fitness", "Adjustable dumbbells."),
            ("Patagonia Torrentshell", "Sports & Fitness", "Rain protection jacket."),
            ("Kindle Paperwhite", "Books, Music & Entertainment", "Best reading experience."),
            ("PlayStation 5", "Books, Music & Entertainment", "Next-gen gaming console."),
            ("Vinyl - Rumours", "Books, Music & Entertainment", "Classic Fleetwood Mac album."),
            ("Harry Potter Box Set", "Books, Music & Entertainment", "Complete book collection."),
            ("Bose SoundLink", "Books, Music & Entertainment", "Portable bluetooth speaker."),
            ("Lego Star Wars Millenium Falcon", "Toys & Baby", "Ultimate collectors set."),
            ("Fisher-Price Jumperoo", "Toys & Baby", "Baby activity center."),
            ("Dr. Brown's Options+", "Toys & Baby", "Anti-colic baby bottles."),
            ("Graco Extend2Fit", "Toys & Baby", "Convertible car seat."),
            ("Sophie la Girafe", "Toys & Baby", "Classic teething toy."),
            ("Tesla Wall Connector", "Automotive", "Home charging station."),
            ("Garmin Dash Cam 67W", "Automotive", "High res driving recorder."),
            ("Chemical Guys Wash Kit", "Automotive", "Professional car care."),
            ("Bosch Icon Wipers", "Automotive", "Premium wiper blades."),
            ("Armor All Protectant", "Automotive", "Interior shine and protection.")
        ]

        # Seed 40 Products
        all_categories = list(Category.objects.all())
        
        for name, cat_prefix, desc in product_pool:
            category = Category.objects.filter(name__icontains=cat_prefix).first() or random.choice(all_categories)
            price = random.randint(1000, 150000)
            product, created = Product.objects.get_or_create(
                name=name,
                defaults={
                    'category': category,
                    'description': desc,
                    'price': price,
                    'compare_price': price + random.randint(500, 2000),
                    'stock': random.randint(10, 100),
                    'is_featured': random.choice([True, False]),
                    'is_new_arrival': random.choice([True, False]),
                    'is_bestseller': random.choice([True, False]),
                    'rating_avg': round(random.uniform(3.5, 5.0), 1),
                    'review_count': random.randint(5, 500)
                }
            )
            
            if created:
                self.stdout.write(f'Downloading images for {name}...')
                for i in range(1, 3):
                    try:
                        img_url = f"https://picsum.photos/seed/{slugify(name)}{i}/600/600"
                        response = requests.get(img_url, timeout=10)
                        if response.status_code == 200:
                            img_file = ContentFile(response.content)
                            product_image = ProductImage(
                                product=product,
                                alt_text=name,
                                is_primary=(i==1)
                            )
                            product_image.image.save(f"{slugify(name)}_{i}.jpg", img_file, save=True)
                    except Exception as e:
                        self.stdout.write(f"Failed to download image for {name}: {e}")

        self.stdout.write(self.style.SUCCESS('Successfully seeded 40 products.'))
