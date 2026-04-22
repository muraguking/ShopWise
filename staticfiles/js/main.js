/**
 * ShopWise Main JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initHero();
    initQuantitySteppers();
    initProductActions();
});

/**
 * Sticky Header and Search interactions
 */
function initHeader() {
    const header = document.querySelector('.main-header');
    if (!header) return;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.style.padding = '10px 0';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        } else {
            header.style.padding = '20px 0';
            header.style.backgroundColor = 'var(--color-white)';
        }
    });
}

/**
 * Simple Hero Slider logic
 */
function initHero() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.slider-dot');
    if (!slides.length) return;

    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        slides[index].classList.add('active');
        dots[index].classList.add('active');
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });

    // Auto slide
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 5000);
}

/**
 * Product Action Listeners (Add to Cart / Wishlist)
 */
function initProductActions() {
    document.addEventListener('click', (e) => {
        // Add to Cart
        if (e.target.closest('.js-add-to-cart')) {
            const btn = e.target.closest('.js-add-to-cart');
            const productId = btn.dataset.productId;
            
            // Try to find quantity input (only on detail page)
            const qtyInput = document.getElementById('product-qty');
            const quantity = qtyInput ? parseInt(qtyInput.value) : 1;
            
            addToCart(productId, quantity);
        }

        // Toggle Wishlist
        if (e.target.closest('.js-toggle-wishlist')) {
            const btn = e.target.closest('.js-toggle-wishlist');
            const productId = btn.dataset.productId;
            toggleWishlist(productId);
        }
    });
}

/**
 * Cart & Wishlist AJAX helpers
 */
function addToCart(productId, quantity = 1) {
    console.log(`Adding product ${productId} to cart with quantity ${quantity}`);
    
    // Simulate success
    showToast('Product added to cart!', 'success');
    
    // Update count in UI
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        cartCount.innerText = parseInt(cartCount.innerText) + quantity;
    }
}

function toggleWishlist(productId) {
    console.log(`Toggling wishlist for product ${productId}`);
    showToast('Wishlist updated!', 'success');
    
    const wishlistCount = document.querySelector('.wishlist-count');
    if (wishlistCount) {
        wishlistCount.innerText = parseInt(wishlistCount.innerText) + 1;
    }
}

/**
 * M-Pesa Coming Soon Trigger
 */
function showMpesaComingSoon() {
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.backgroundColor = 'rgba(0,0,0,0.7)';
    overlay.style.display = 'flex';
    overlay.style.alignItems = 'center';
    overlay.style.justifyContent = 'center';
    overlay.style.zIndex = '3000';
    overlay.id = 'mpesa-modal';

    const modal = document.createElement('div');
    modal.style.backgroundColor = 'white';
    modal.style.padding = '40px';
    modal.style.borderRadius = '20px';
    modal.style.textAlign = 'center';
    modal.style.maxWidth = '400px';

    modal.innerHTML = `
        <img src="https://upload.wikimedia.org/wikipedia/commons/1/15/M-PESA_LOGO-01.svg" style="height: 60px; margin-bottom: 20px;">
        <h2 style="margin-bottom: 10px;">Coming Soon!</h2>
        <p style="color: grey; margin-bottom: 30px;">Direct M-Pesa STK Push integration is being finalized and will be available shortly. Please use Card Payment for now.</p>
        <button onclick="document.getElementById('mpesa-modal').remove()" class="btn-primary" style="width: 100%;">Got it</button>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);
}

/**
 * Toast Notifications
 */
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `message message-${type}`;
    toast.innerHTML = `${message} <span class="close-msg" onclick="this.parentElement.remove()">&times;</span>`;
    
    const container = document.querySelector('.messages-container');
    if (!container) {
        const newContainer = document.createElement('div');
        newContainer.className = 'messages-container';
        document.body.appendChild(newContainer);
        newContainer.appendChild(toast);
    } else {
        container.appendChild(toast);
    }

    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

/**
 * Quantity steppers (+/- buttons)
 */
function initQuantitySteppers() {
    // Basic logic for generic buttons if needed
}
