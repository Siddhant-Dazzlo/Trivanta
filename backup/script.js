// Enhanced JavaScript for Trivanta Edge Website

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

// Initialize all website functionality
function initializeWebsite() {
    setupNavigation();
    setupScrollEffects();
    setupFormValidation();
    setupPopups();
    setupDiscountSystem();
    setupAnimations();
    setupScrollToTop();
    setupLoadingAnimation();
    setupParallaxEffects();
    setupInteractiveElements();
}

// Floating Navigation Setup
function setupNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navCircle = document.getElementById('navCircle');
    const navItems = document.querySelectorAll('.nav-item');
    const floatingLogo = document.querySelector('.floating-logo');

    // Logo hover effects
    if (floatingLogo) {
        floatingLogo.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
            this.style.boxShadow = '0 15px 40px rgba(0, 188, 212, 0.4)';
        });
        
        floatingLogo.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 8px 25px rgba(0, 188, 212, 0.2)';
        });
    }

    // Navigation toggle functionality
    if (navToggle) {
        navToggle.addEventListener('click', function(e) {
            console.log('Nav toggle clicked!');
            e.preventDefault();
            e.stopPropagation();
            
            navToggle.classList.toggle('active');
            navCircle.classList.toggle('active');
            
            console.log('Nav circle active:', navCircle.classList.contains('active'));
            
            // Add rotation animation to toggle button
            if (navCircle.classList.contains('active')) {
                navToggle.style.transform = 'scale(1.1) rotate(180deg)';
                // Animate nav items entrance
                navItems.forEach((item, index) => {
                    item.style.animationDelay = `${index * 0.1}s`;
                    item.style.animation = 'navItemEntrance 0.5s ease-out forwards';
                });
                console.log('Navigation opened');
            } else {
                navToggle.style.transform = 'scale(1) rotate(0deg)';
                // Hide nav items
                navItems.forEach(item => {
                    item.style.animation = 'navItemExit 0.3s ease-out forwards';
                });
                console.log('Navigation closed');
            }
        });
    }

    // Navigation items functionality
    navItems.forEach((item, index) => {
        // Add entrance animation delay
        item.style.animationDelay = `${index * 0.1}s`;
        
        // Add hover effects
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2)';
            this.style.boxShadow = '0 12px 35px rgba(0, 188, 212, 0.4)';
            createNavRipple(this);
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = '0 8px 25px rgba(0, 188, 212, 0.2)';
        });
        
        // Navigation functionality
        item.addEventListener('click', function(e) {
            console.log('Nav item clicked!');
            e.preventDefault();
            e.stopPropagation();
            
            const section = this.getAttribute('data-section');
            console.log('Data section attribute:', section);
            
            // Close navigation circle
            navToggle.classList.remove('active');
            navCircle.classList.remove('active');
            navToggle.style.transform = 'scale(1) rotate(0deg)';
            
            // Add click effect
            createNavClickEffect(this);
            
            // Navigate to section
            navigateToSection(section);
        });
    });

    // Create ripple effect for nav items
    function createNavRipple(element) {
        const ripple = document.createElement('div');
        ripple.className = 'nav-ripple';
        ripple.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            background: radial-gradient(circle, rgba(0, 188, 212, 0.3) 0%, transparent 70%);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            pointer-events: none;
            z-index: -1;
            animation: navRipple 0.6s ease-out;
        `;
        
        element.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    // Create click effect for nav items
    function createNavClickEffect(element) {
        const clickEffect = document.createElement('div');
        clickEffect.className = 'nav-click-effect';
        clickEffect.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            background: radial-gradient(circle, rgba(255, 255, 255, 0.8) 0%, transparent 70%);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            pointer-events: none;
            z-index: 1;
            animation: navClickEffect 0.4s ease-out;
        `;
        
        element.appendChild(clickEffect);
        
        setTimeout(() => {
            clickEffect.remove();
        }, 400);
    }

    // Navigate to section
    function navigateToSection(section) {
        console.log('Navigating to section:', section);
        
        // Define page mapping - these should always navigate to external pages
        const pageMap = {
            'about': 'about.html',
            'products': 'products.html', 
            'features': 'features.html',
            'contact': 'contact.html',
            'showcase': 'showcase.html'
        };
        
        // For 'home', scroll to home section if we're on index.html
        if (section === 'home') {
            const homeSection = document.getElementById('home');
            if (homeSection) {
                console.log('Scrolling to home section');
                homeSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
            return;
        }
        
        // For all other sections, navigate to their dedicated pages
        if (pageMap[section]) {
            console.log('Navigating to external page:', pageMap[section]);
            window.location.href = pageMap[section];
        } else {
            console.log('No page mapping found for section:', section);
        }
    }

    // Add CSS for new animations
    const navStyle = document.createElement('style');
    navStyle.textContent = `
        @keyframes navRipple {
            0% { 
                width: 0;
                height: 0;
                opacity: 1;
            }
            100% { 
                width: 150px;
                height: 150px;
                opacity: 0;
            }
        }
        
        @keyframes navClickEffect {
            0% { 
                width: 0;
                height: 0;
                opacity: 1;
            }
            100% { 
                width: 80px;
                height: 80px;
                opacity: 0;
            }
        }
        
        @keyframes navItemEntrance {
            0% {
                opacity: 0;
                transform: scale(0.5) rotate(180deg);
            }
            100% {
                opacity: 1;
                transform: scale(1) rotate(0deg);
            }
        }
        
        @keyframes navItemExit {
            0% {
                opacity: 1;
                transform: scale(1) rotate(0deg);
            }
            100% {
                opacity: 0;
                transform: scale(0.5) rotate(180deg);
            }
        }
    `;
    document.head.appendChild(navStyle);

    // Close navigation when clicking outside
    document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navCircle.contains(e.target)) {
            navToggle.classList.remove('active');
            navCircle.classList.remove('active');
            navToggle.style.transform = 'scale(1) rotate(0deg)';
        }
    });

    // Add keyboard navigation support
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            navToggle.classList.remove('active');
            navCircle.classList.remove('active');
            navToggle.style.transform = 'scale(1) rotate(0deg)';
        }
    });
}

// Scroll Effects
function setupScrollEffects() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.feature-card, .product-card, .stat-item, .mv-card, .safety-item, .benefit-item').forEach(el => {
        observer.observe(el);
    });
}

// Enhanced Form Validation and Functionality
function setupFormValidation() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmission);
        
        // Real-time validation
        const inputs = contactForm.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearFieldError);
        });
    }
}

function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    const fieldName = field.name;
    
    clearFieldError(field);
    
    let isValid = true;
    let errorMessage = '';
    
    switch(fieldName) {
        case 'name':
            if (value.length < 2) {
                isValid = false;
                errorMessage = 'Name must be at least 2 characters long';
            }
            break;
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
            break;
        case 'phone':
            const phoneRegex = /^[0-9+\-\s()]{10,}$/;
            if (!phoneRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid phone number';
            }
            break;
        case 'service':
            if (!value) {
                isValid = false;
                errorMessage = 'Please select a service';
            }
            break;
        case 'message':
            if (value.length < 10) {
                isValid = false;
                errorMessage = 'Message must be at least 10 characters long';
            }
            break;
    }
    
    if (!isValid) {
        showFieldError(field, errorMessage);
    }
    
    return isValid;
}

function showFieldError(field, message) {
    field.classList.add('error');
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.color = '#e74c3c';
    errorDiv.style.fontSize = '0.8rem';
    errorDiv.style.marginTop = '0.25rem';
    field.parentNode.appendChild(errorDiv);
}

function clearFieldError(field) {
    field.classList.remove('error');
    const errorDiv = field.parentNode.querySelector('.field-error');
    if (errorDiv) {
        errorDiv.remove();
    }
}

function handleFormSubmission(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Validate all fields
    const inputs = form.querySelectorAll('input, select, textarea');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField({ target: input })) {
            isValid = false;
        }
    });
    
    if (!isValid) {
        showNotification('Please correct the errors in the form', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        showNotification('Thank you! We will contact you within 2 hours.', 'success');
        form.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Track form submission
        trackFormSubmission(data);
        
        // Show discount popup
        showDiscountPopup();
        
        console.log('Form submitted:', data);
    }, 2000);
}

// Popup System
function setupPopups() {
    // Create popup container
    const popupContainer = document.createElement('div');
    popupContainer.id = 'popupContainer';
    popupContainer.className = 'popup-container';
    document.body.appendChild(popupContainer);
    
    // Close popup when clicking outside
    popupContainer.addEventListener('click', function(e) {
        if (e.target === popupContainer) {
            closePopup();
        }
    });
    
    // Close popup with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closePopup();
        }
    });
}

function showPopup(content) {
    const popupContainer = document.getElementById('popupContainer');
    popupContainer.innerHTML = `
        <div class="popup-content">
            <button class="popup-close" onclick="closePopup()">
                <i class="fas fa-times"></i>
            </button>
            ${content}
        </div>
    `;
    popupContainer.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Mobile-specific: Add touch event listeners for swipe to close
    const popupContent = popupContainer.querySelector('.popup-content');
    let startY = 0;
    let currentY = 0;
    
    popupContent.addEventListener('touchstart', function(e) {
        startY = e.touches[0].clientY;
    });
    
    popupContent.addEventListener('touchmove', function(e) {
        currentY = e.touches[0].clientY;
        const diff = startY - currentY;
        
        if (diff < -100) { // Swipe down to close
            closePopup();
        }
    });
}

function closePopup() {
    const popupContainer = document.getElementById('popupContainer');
    popupContainer.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Discount System
function setupDiscountSystem() {
    // Add discount buttons to product cards
    document.querySelectorAll('.product-card').forEach(card => {
        const discountBtn = document.createElement('button');
        discountBtn.className = 'discount-btn';
        discountBtn.innerHTML = '<i class="fas fa-percentage"></i> Get Quote';
        discountBtn.onclick = () => showQuotePopup(card);
        card.appendChild(discountBtn);
    });
    
    // Add floating discount banner
    createFloatingDiscountBanner();
}

function createFloatingDiscountBanner() {
    const banner = document.createElement('div');
    banner.className = 'floating-discount-banner';
    banner.innerHTML = `
        <div class="banner-content">
            <div class="banner-text">
                <i class="fas fa-gift"></i>
                <h3>Special Offer!</h3>
                <p>15% Off on First Order</p>
            </div>
            <button onclick="showDiscountPopup()" class="banner-button">
                <i class="fas fa-percentage"></i> Claim Now
            </button>
        </div>
    `;
    document.body.appendChild(banner);
    
    // Show banner after 3 seconds
    setTimeout(() => {
        banner.classList.add('show');
    }, 3000);
    
    // Mobile-specific: Auto-hide banner after 10 seconds on mobile
    if (window.innerWidth <= 768) {
        setTimeout(() => {
            banner.classList.remove('show');
        }, 10000);
    }
}

function showDiscountPopup() {
    const content = `
        <div class="discount-popup">
            <div class="discount-header">
                <i class="fas fa-gift"></i>
                <h2>Special Discount Offer!</h2>
            </div>
            <div class="discount-content">
                <div class="discount-offer">
                    <span class="discount-percentage">15% OFF</span>
                    <p>on your first stacker system order</p>
                </div>
                <div class="discount-features">
                    <h3>What's Included:</h3>
                    <ul>
                        <li><i class="fas fa-check"></i> Free site survey</li>
                        <li><i class="fas fa-check"></i> Installation support</li>
                        <li><i class="fas fa-check"></i> 1-year extended warranty</li>
                        <li><i class="fas fa-check"></i> Priority customer support</li>
                    </ul>
                </div>
                <div class="discount-form">
                    <h3>Claim Your Discount</h3>
                    <form id="discountForm">
                        <input type="text" name="name" placeholder="Your Name" required>
                        <input type="email" name="email" placeholder="Your Email" required>
                        <input type="tel" name="phone" placeholder="Your Phone" required>
                        <button type="submit" class="btn-primary">Claim 15% Discount</button>
                    </form>
                </div>
                <p class="discount-note">* Limited time offer. Valid until end of month.</p>
            </div>
        </div>
    `;
    showPopup(content);
    
    // Handle discount form
    const discountForm = document.getElementById('discountForm');
    if (discountForm) {
        discountForm.addEventListener('submit', handleDiscountForm);
    }
}

function showQuotePopup(productCard) {
    const productName = productCard.querySelector('h3').textContent;
    const content = `
        <div class="quote-popup">
            <div class="quote-header">
                <i class="fas fa-calculator"></i>
                <h2>Get Instant Quote</h2>
            </div>
            <div class="quote-content">
                <div class="product-info">
                    <h3>${productName}</h3>
                    <p>Get a detailed quote for your specific requirements</p>
                </div>
                <form id="quoteForm">
                    <div class="form-row">
                        <input type="text" name="name" placeholder="Your Name" required>
                        <input type="email" name="email" placeholder="Your Email" required>
                    </div>
                    <div class="form-row">
                        <input type="tel" name="phone" placeholder="Your Phone" required>
                        <select name="location" required>
                            <option value="">Select Location</option>
                            <option value="mumbai">Mumbai</option>
                            <option value="pune">Pune</option>
                            <option value="delhi">Delhi</option>
                            <option value="bangalore">Bangalore</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    <div class="form-row">
                        <select name="project-type" required>
                            <option value="">Project Type</option>
                            <option value="residential">Residential</option>
                            <option value="commercial">Commercial</option>
                            <option value="industrial">Industrial</option>
                        </select>
                        <input type="number" name="parking-spaces" placeholder="Number of Parking Spaces" required>
                    </div>
                    <textarea name="requirements" placeholder="Additional Requirements" rows="4"></textarea>
                    <button type="submit" class="btn-primary">
                        <i class="fas fa-paper-plane"></i> Get Quote
                    </button>
                </form>
            </div>
        </div>
    `;
    showPopup(content);
    
    // Handle quote form
    const quoteForm = document.getElementById('quoteForm');
    if (quoteForm) {
        quoteForm.addEventListener('submit', handleQuoteForm);
    }
}

function handleDiscountForm(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    showNotification('Discount claimed successfully! Check your email for details.', 'success');
    closePopup();
    
    // Track discount claim
    trackDiscountClaim(data);
}

function handleQuoteForm(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    showNotification('Quote request sent! We will contact you within 1 hour.', 'success');
    closePopup();
    
    // Track quote request
    trackQuoteRequest(data);
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

function getNotificationIcon(type) {
    switch(type) {
        case 'success': return 'check-circle';
        case 'error': return 'exclamation-circle';
        case 'warning': return 'exclamation-triangle';
        default: return 'info-circle';
    }
}

// Animation System
function setupAnimations() {
    // Add hover effects to cards
    document.querySelectorAll('.product-card, .feature-card, .stat-item').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add click effects to buttons
    document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            this.appendChild(ripple);
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Scroll to Top
function setupScrollToTop() {
    const scrollTopBtn = document.createElement('a');
    scrollTopBtn.href = '#';
    scrollTopBtn.className = 'scroll-top';
    scrollTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    document.body.appendChild(scrollTopBtn);
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });
    
    scrollTopBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Loading Animation
function setupLoadingAnimation() {
    const loader = document.createElement('div');
    loader.className = 'page-loader';
    loader.innerHTML = `
        <div class="loader-content">
            <div class="loader-logo">
                <h2>Trivanta Edge</h2>
                <div class="loader-bar"></div>
            </div>
        </div>
    `;
    document.body.appendChild(loader);
    
    // Hide loader after page loads
    window.addEventListener('load', function() {
        setTimeout(() => {
            loader.classList.add('fade-out');
            setTimeout(() => {
                loader.remove();
            }, 500);
        }, 1000);
    });
}

// Parallax Effects
function setupParallaxEffects() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.parallax');
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// Interactive Elements
function setupInteractiveElements() {
    // Add progress bars to stats
    document.querySelectorAll('.stat-item').forEach(stat => {
        const progressBar = document.createElement('div');
        progressBar.className = 'stat-progress';
        stat.appendChild(progressBar);
        
        // Animate progress bar
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    progressBar.style.width = '100%';
                }
            });
        });
        observer.observe(stat);
    });
    
    // Add tooltips
    document.querySelectorAll('[data-tooltip]').forEach(element => {
        element.addEventListener('mouseenter', showTooltip);
        element.addEventListener('mouseleave', hideTooltip);
    });
}

function showTooltip(e) {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = e.target.dataset.tooltip;
    document.body.appendChild(tooltip);
    
    const rect = e.target.getBoundingClientRect();
    tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
    tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
}

function hideTooltip() {
    const tooltip = document.querySelector('.tooltip');
    if (tooltip) {
        tooltip.remove();
    }
}

// Analytics and Tracking
function trackFormSubmission(data) {
    // Track form submission for analytics
    console.log('Form submitted:', data);
    // Add your analytics tracking code here
}

function trackDiscountClaim(data) {
    // Track discount claim
    console.log('Discount claimed:', data);
    // Add your analytics tracking code here
}

function trackQuoteRequest(data) {
    // Track quote request
    console.log('Quote requested:', data);
    // Add your analytics tracking code here
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Export functions for global access
window.showDiscountPopup = showDiscountPopup;
window.closePopup = closePopup;
window.showNotification = showNotification;
