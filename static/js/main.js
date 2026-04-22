/**
 * ShopWise Main JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initHero();
    initQuantitySteppers();
    initProductActions();
    initAboutStats();
    initAccordions();
    initContactForm();
    initMessageAutoHide();
    initRegisterForm();
    initProductDetail();
});

// ... existing code ... (keeping it concise for the tool)

/**
 * Stat Counter Animation (About Page)
 */
function initAboutStats() {
    const stats = document.querySelectorAll('.stat-counter');
    if (!stats.length) return;

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const countTo = parseInt(target.dataset.target);
                animateCount(target, countTo);
                observer.unobserve(target);
            }
        });
    }, observerOptions);

    stats.forEach(stat => observer.observe(stat));
}

function animateCount(element, target) {
    let start = 0;
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Ease out quadratic
        const easeProgress = progress * (2 - progress);
        const currentCount = Math.floor(easeProgress * target);
        
        element.innerText = currentCount.toLocaleString() + (target > 100 ? '+' : '%');

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.innerText = target.toLocaleString() + (target > 100 ? '+' : '%');
        }
    }

    requestAnimationFrame(update);
}

/**
 * FAQ Accordion (Contact Page)
 */
function initAccordions() {
    const accordionItems = document.querySelectorAll('.accordion-item');
    if (!accordionItems.length) return;

    accordionItems.forEach(item => {
        const question = item.querySelector('.accordion-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all others
            accordionItems.forEach(i => i.classList.remove('active'));
            
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

/**
 * Contact Form Validation
 */
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        let hasError = false;
        const requiredFields = form.querySelectorAll('[required]');

        requiredFields.forEach(field => {
            field.classList.remove('error-shake');
            field.style.borderColor = 'var(--color-border)';

            if (!field.value.trim()) {
                hasError = true;
                field.classList.add('error-shake');
                field.style.borderColor = '#e74c3c';
            }
        });

        const emailField = form.querySelector('input[type="email"]');
        if (emailField && emailField.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailField.value)) {
                hasError = true;
                emailField.classList.add('error-shake');
                emailField.style.borderColor = '#e74c3c';
                showToast('Please enter a valid email address', 'error');
            }
        }

        if (hasError) {
            e.preventDefault();
            showToast('Please fill in all required fields correctly.', 'error');
        }
    });
}

/**
 * Auto-hide Django Success Messages
 */
function initMessageAutoHide() {
    const messages = document.querySelectorAll('.message-success');
    messages.forEach(msg => {
        setTimeout(() => {
            msg.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            msg.style.opacity = '0';
            msg.style.transform = 'translateY(-20px)';
            setTimeout(() => msg.remove(), 800);
        }, 5000);
    });
}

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

/**
 * Registration Page Interactivity
 */
function initRegisterForm() {
    const form = document.getElementById('register-form');
    if (!form) return;

    const pwdMain = document.getElementById('password-main');
    const pwdConfirm = document.getElementById('password-confirm');
    const matchIndicator = document.getElementById('match-indicator');
    const strengthWrap = document.querySelector('.password-strength-wrap');
    const strengthLabel = strengthWrap?.querySelector('.strength-label');
    const submitBtn = document.getElementById('submit-btn');

    // Password Visibility Toggle
    const toggles = document.querySelectorAll('.js-toggle-pwd');
    toggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const targetId = toggle.dataset.target;
            const input = document.getElementById(targetId);
            if (!input) return;

            const isHidden = input.type === 'password';
            input.type = isHidden ? 'text' : 'password';
            
            // Toggle Icon (Simple swap of visibility for SVG paths if needed, but here we just toggle type)
            toggle.classList.toggle('visible');
        });
    });

    // Password Strength Meter
    if (pwdMain && strengthWrap) {
        pwdMain.addEventListener('input', () => {
            const val = pwdMain.value;
            let score = 0;

            if (!val) {
                strengthWrap.className = 'password-strength-wrap';
                strengthLabel.innerText = 'Very Weak';
                return;
            }

            // Simple scoring logic
            if (val.length >= 8) score++;
            if (/[A-Z]/.test(val)) score++;
            if (/[0-9]/.test(val)) score++;
            if (/[^A-Za-z0-9]/.test(val)) score++;

            const scores = ['very-weak', 'weak', 'medium', 'strong'];
            const labels = ['Very Weak', 'Weak', 'Good', 'Strong'];
            
            strengthWrap.className = 'password-strength-wrap strength-' + (scores[score-1] || 'very-weak');
            strengthLabel.innerText = labels[score-1] || 'Very Weak';
        });
    }

    // Password Match Indicator
    if (pwdMain && pwdConfirm && matchIndicator) {
        const checkMatch = () => {
            const v1 = pwdMain.value;
            const v2 = pwdConfirm.value;
            const textEl = matchIndicator.querySelector('.match-text');

            if (!v2) {
                matchIndicator.className = 'match-indicator';
                textEl.innerText = '';
                return;
            }

            if (v1 === v2) {
                matchIndicator.className = 'match-indicator matching';
                textEl.innerText = 'Passwords match';
            } else {
                matchIndicator.className = 'match-indicator not-matching';
                textEl.innerText = 'Passwords do not match';
            }
        };

        pwdMain.addEventListener('input', checkMatch);
        pwdConfirm.addEventListener('input', checkMatch);
    }

    // Form Submission Loading State
    form.addEventListener('submit', (e) => {
        // Basic browser validation check
        if (!form.checkValidity()) {
            return; // Let browser handle required fields
        }

        // Add loading state
        submitBtn.disabled = true;
        const originalText = submitBtn.querySelector('.btn-text').innerText;
        submitBtn.innerHTML = `<div class="btn-spinner"></div> <span class="btn-text">Creating Account...</span>`;
    });
}

/**
 * Product Detail Suite
 */
function initProductDetail() {
    const detailPage = document.querySelector('.product-detail-page');
    if (!detailPage) return;

    initGallery();
    initTabs();
    initStepper();
    initReviewModal();
    initAjaxActions();
    updateRecentlyViewed();
}

/** 1. Gallery & Zoom */
function initGallery() {
    const mainImg = document.getElementById('mainProductImage');
    const container = document.getElementById('mainImageContainer');
    const thumbs = document.querySelectorAll('.thumb');
    const lens = document.getElementById('zoomLens');
    const result = document.getElementById('zoomResult');

    if (!mainImg || !container) return;

    // Thumbnail Switching
    thumbs.forEach(thumb => {
        thumb.addEventListener('click', () => {
            thumbs.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            
            const newSrc = thumb.dataset.image;
            mainImg.style.opacity = '0';
            setTimeout(() => {
                mainImg.src = newSrc;
                mainImg.style.opacity = '1';
                // Reset zoom background
                result.style.backgroundImage = `url('${newSrc}')`;
            }, 200);
        });
    });

    // Zoom Logic
    container.addEventListener('mouseenter', () => {
        lens.style.display = 'block';
        result.style.display = 'block';
        result.style.backgroundImage = `url('${mainImg.src}')`;
    });

    container.addEventListener('mouseleave', () => {
        lens.style.display = 'none';
        result.style.display = 'none';
    });

    container.addEventListener('mousemove', (e) => {
        const rect = container.getBoundingClientRect();
        let x = e.clientX - rect.left - (lens.offsetWidth / 2);
        let y = e.clientY - rect.top - (lens.offsetHeight / 2);

        // Boundary checks
        if (x > container.offsetWidth - lens.offsetWidth) x = container.offsetWidth - lens.offsetWidth;
        if (x < 0) x = 0;
        if (y > container.offsetHeight - lens.offsetHeight) y = container.offsetHeight - lens.offsetHeight;
        if (y < 0) y = 0;

        lens.style.left = x + 'px';
        lens.style.top = y + 'px';

        // Result background calculation
        const cx = result.offsetWidth / lens.offsetWidth;
        const cy = result.offsetHeight / lens.offsetHeight;
        result.style.backgroundSize = (container.offsetWidth * cx) + "px " + (container.offsetHeight * cy) + "px";
        result.style.backgroundPosition = "-" + (x * cx) + "px -" + (y * cy) + "px";
    });
}

/** 2. Tab Switching */
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;
            
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));
            
            btn.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });
}

/** 3. Quantity Stepper */
function initStepper() {
    const minus = document.getElementById('qtyMinus');
    const plus = document.getElementById('qtyPlus');
    const input = document.getElementById('productQty');

    if (!input) return;

    minus.addEventListener('click', () => {
        let val = parseInt(input.value);
        if (val > 1) input.value = val - 1;
    });

    plus.addEventListener('click', () => {
        let val = parseInt(input.value);
        let max = parseInt(input.max) || 99;
        if (val < max) input.value = val + 1;
    });
}

/** 4. Review Modal */
function initReviewModal() {
    const modal = document.getElementById('reviewModal');
    const openBtn = id => document.getElementById(id);
    const closeBtn = id => document.getElementById(id);
    
    const openTrigger = openBtn('openReviewModal');
    if (!openTrigger) return;

    openTrigger.addEventListener('click', () => modal.classList.remove('hide'));
    
    const closer = closeBtn('closeReviewModal');
    if (closer) closer.addEventListener('click', () => modal.classList.add('hide'));
    
    // Star Input Logic
    const stars = document.querySelectorAll('#starRatingInput span');
    const input = document.getElementById('selectedRating');
    
    stars.forEach(star => {
        star.addEventListener('click', () => {
            const val = star.dataset.value;
            input.value = val;
            stars.forEach(s => {
                if (parseInt(s.dataset.value) <= parseInt(val)) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });
        });
    });
}

/** 5. AJAX Actions (Cart, Wishlist, Reviews) */
function initAjaxActions() {
    // Add to Cart
    const addBtn = document.getElementById('addToCartBtn');
    if (addBtn) {
        addBtn.addEventListener('click', async () => {
            const productId = addBtn.dataset.productId;
            const quantityInput = document.getElementById('productQty');
            const quantity = quantityInput ? quantityInput.value : 1;
            
            addBtn.classList.add('loading');
            
            try {
                const response = await fetch('/cart/add/', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRFToken': getCookie('csrftoken')
                    },
                    body: JSON.stringify({ product_id: productId, quantity: quantity })
                });
                
                const data = await response.json();
                if (data.status === 'success') {
                    showPremiumToast(data.message, 'success');
                    const badge = document.querySelector('.icon-badge');
                    if (badge) badge.innerText = data.cart_count;
                } else {
                    showPremiumToast(data.message, 'error');
                }
            } catch (err) {
                showPremiumToast('Failed to add to cart. Try again.', 'error');
            } finally {
                addBtn.classList.remove('loading');
            }
        });
    }

    // Wishlist Toggle
    const wishBtn = document.getElementById('wishlistBtn');
    if (wishBtn) {
        wishBtn.addEventListener('click', async () => {
            const productId = wishBtn.dataset.productId;
            
            try {
                const response = await fetch('/wishlist/toggle/', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRFToken': getCookie('csrftoken')
                    },
                    body: JSON.stringify({ product_id: productId })
                });
                
                const data = await response.json();
                if (data.status === 'success') {
                    wishBtn.classList.toggle('active', data.added);
                    wishBtn.querySelector('.text').innerText = data.added ? 'In Wishlist' : 'Add to Wishlist';
                    showPremiumToast(data.message, 'success');
                } else {
                    showPremiumToast('Please login to update your wishlist', 'error');
                }
            } catch (err) {
                showPremiumToast('Action failed locally.', 'error');
            }
        });
    }

    // Review Submit
    const reviewForm = document.getElementById('reviewForm');
    if (reviewForm) {
        reviewForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = reviewForm.querySelector('button[type="submit"]');
            btn.disabled = true;
            btn.innerText = 'Submitting...';
            
            const prodBtn = document.getElementById('addToCartBtn');
            const formData = {
                product_id: prodBtn ? prodBtn.dataset.productId : null,
                rating: document.getElementById('selectedRating').value,
                comment: document.getElementById('reviewComment').value
            };
            
            try {
                const response = await fetch('/reviews/submit/', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRFToken': getCookie('csrftoken')
                    },
                    body: JSON.stringify(formData)
                });
                
                const data = await response.json();
                if (data.status === 'success') {
                    showPremiumToast(data.message, 'success');
                    document.getElementById('reviewModal').classList.add('hide');
                    location.reload(); 
                } else {
                    showPremiumToast(data.message, 'error');
                }
            } catch (err) {
                showPremiumToast('Error submitting review.', 'error');
            } finally {
                btn.disabled = false;
                btn.innerText = 'Submit Review';
            }
        });
    }
}

/** 6. Recently Viewed Logic */
function updateRecentlyViewed() {
    const addBtn = document.getElementById('addToCartBtn');
    if (!addBtn) return;

    const productId = addBtn.dataset.productId;
    const titleEl = document.querySelector('.product-title');
    const priceEl = document.querySelector('.current-price');
    const imgEl = document.getElementById('mainProductImage');
    
    if(!titleEl || !priceEl || !imgEl) return;

    const productName = titleEl.innerText;
    const productPrice = priceEl.innerText;
    const productImage = imgEl.src;
    const productUrl = window.location.pathname;

    let recent = JSON.parse(localStorage.getItem('shopwise_recent') || '[]');
    recent = recent.filter(p => p.id !== productId);
    recent.unshift({ id: productId, name: productName, price: productPrice, image: productImage, url: productUrl });
    if (recent.length > 5) recent.pop();
    
    localStorage.setItem('shopwise_recent', JSON.stringify(recent));
    renderRecentlyViewed(recent);
}

function renderRecentlyViewed(recent) {
    const grid = document.getElementById('recentlyViewedGrid');
    const section = document.getElementById('recentlyViewedSection');
    if (!grid || !section) return;
    
    if (recent.length < 2) return; 

    const currentId = document.getElementById('addToCartBtn').dataset.productId;
    const filtered = recent.filter(p => p.id !== currentId);
    
    if (filtered.length === 0) return;

    section.classList.remove('hide');
    grid.innerHTML = '';
    
    filtered.forEach(p => {
        grid.innerHTML += `
            <div class="product-card">
                <a href="${p.url}" class="card-link">
                    <div class="image-box">
                        <img src="${p.image}" alt="${p.name}">
                    </div>
                    <div class="card-info">
                        <h3 class="name" style="height: auto; margin-bottom: 5px;">${p.name}</h3>
                        <div class="price">${p.price}</div>
                    </div>
                </a>
            </div>
        `;
    });
}

function showPremiumToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <div class="toast-icon">
            ${type === 'success' ? '✓' : '⚠'}
        </div>
        <div class="toast-message">${message}</div>
    `;
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 400);
    }, 4000);
}
