/* ============================================================
   NEXORA AI - JAVASCRIPT FUNCTIONALITY
   ============================================================
   - Mobile Navigation
   - Smooth Scrolling
   - FAQ Accordion
   - Form Validation
   - Animated Counters
   - Intersection Observer for animations
   ============================================================ */

'use strict';

// ===== MOBILE NAVIGATION =====
/**
 * Initialize mobile hamburger menu functionality
 */
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle menu on hamburger click
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideNav = navMenu && navMenu.contains(event.target);
        const isClickOnHamburger = hamburger && hamburger.contains(event.target);
        
        if (!isClickInsideNav && !isClickOnHamburger && navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ===== SMOOTH SCROLLING =====
/**
 * Add smooth scrolling to navigation links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== FAQ ACCORDION =====
/**
 * Initialize FAQ accordion functionality
 */
function initFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            const answer = document.querySelector(`#${this.getAttribute('aria-controls')}`);

            // Close all other FAQs
            faqQuestions.forEach(q => {
                if (q !== this) {
                    q.setAttribute('aria-expanded', 'false');
                    const relatedAnswer = document.querySelector(`#${q.getAttribute('aria-controls')}`);
                    if (relatedAnswer) {
                        relatedAnswer.classList.remove('open');
                    }
                }
            });

            // Toggle current FAQ
            this.setAttribute('aria-expanded', !isExpanded);
            if (answer) {
                answer.classList.toggle('open');
            }
        });
    });
}

// ===== FORM VALIDATION =====
/**
 * Validate form fields
 */
function validateForm(form) {
    const nameInput = form.querySelector('#name');
    const emailInput = form.querySelector('#email');
    const messageInput = form.querySelector('#message');
    
    let isValid = true;

    // Validate name
    if (!nameInput.value.trim()) {
        showError('nameError', 'Please enter your name');
        isValid = false;
    } else if (nameInput.value.trim().length < 2) {
        showError('nameError', 'Name must be at least 2 characters');
        isValid = false;
    } else {
        clearError('nameError');
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim()) {
        showError('emailError', 'Please enter your email');
        isValid = false;
    } else if (!emailRegex.test(emailInput.value.trim())) {
        showError('emailError', 'Please enter a valid email');
        isValid = false;
    } else {
        clearError('emailError');
    }

    // Validate message
    if (!messageInput.value.trim()) {
        showError('messageError', 'Please enter a message');
        isValid = false;
    } else if (messageInput.value.trim().length < 10) {
        showError('messageError', 'Message must be at least 10 characters');
        isValid = false;
    } else {
        clearError('messageError');
    }

    return isValid;
}

/**
 * Show error message
 */
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

/**
 * Clear error message
 */
function clearError(elementId) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
}

/**
 * Initialize form handling
 */
function initForm() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(form)) {
                // Simulate form submission
                const submitButton = form.querySelector('button[type="submit"]');
                const originalText = submitButton.textContent;
                
                submitButton.textContent = 'Sending...';
                submitButton.disabled = true;

                // Simulate API call
                setTimeout(() => {
                    submitButton.textContent = '✓ Message Sent!';
                    
                    // Reset form after 2 seconds
                    setTimeout(() => {
                        form.reset();
                        submitButton.textContent = originalText;
                        submitButton.disabled = false;
                    }, 2000);
                }, 1000);
            }
        });

        // Clear errors on input
        const inputs = form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', function() {
                const errorId = this.id + 'Error';
                clearError(errorId);
            });
        });
    }
}

// ===== ANIMATED COUNTERS =====
/**
 * Count from 0 to target number
 */
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16); // 16ms per frame
    
    const updateCounter = () => {
        current += increment;
        
        if (current >= target) {
            element.textContent = target.toLocaleString();
        } else {
            element.textContent = Math.floor(current).toLocaleString();
            requestAnimationFrame(updateCounter);
        }
    };

    updateCounter();
}

/**
 * Initialize intersection observer for counters
 */
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
}

// ===== SCROLL REVEAL ANIMATIONS =====
/**
 * Initialize scroll reveal animations using Intersection Observer
 */
function initScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe feature cards, testimonial cards, etc.
    document.querySelectorAll('.feature-card, .testimonial-card, .pricing-card, .faq-item').forEach(element => {
        observer.observe(element);
    });
}

// ===== NAVBAR SHADOW ON SCROLL =====
/**
 * Add shadow to navbar on scroll
 */
function initNavbarScrollEffect() {
    const navbar = document.querySelector('.navbar');
    
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 10px 30px rgba(0, 212, 255, 0.15)';
        } else {
            navbar.style.boxShadow = 'var(--shadow-glass)';
        }
    });
}

// ===== CTA BUTTON EVENTS =====
/**
 * Handle CTA button clicks
 */
function initCTAButtons() {
    const ctaButtons = document.querySelectorAll('.btn-primary, .cta-btn-nav');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.textContent.includes('Get Started') || this.textContent.includes('Start Free Trial')) {
                e.preventDefault();
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

// ===== ACCESSIBILITY - FOCUS VISIBLE =====
/**
 * Add keyboard navigation support
 */
function initAccessibility() {
    // Handle keyboard focus
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const hamburger = document.querySelector('.hamburger');
            const navMenu = document.querySelector('.nav-menu');
            if (hamburger && navMenu && navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        }
    });

    // Add focus visible styles
    document.addEventListener('keyup', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-nav');
        }
    });

    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-nav');
    });
}

// ===== PERFORMANCE OPTIMIZATION =====
/**
 * Debounce function for scroll events
 */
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

/**
 * Throttle function for frequent events
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ===== INITIALIZATION =====
/**
 * Initialize all functionality when DOM is loaded
 */
document.addEventListener('DOMContentLoaded', function() {
    try {
        // Initialize all features
        initMobileMenu();
        initSmoothScroll();
        initFAQ();
        initForm();
        initCounters();
        initScrollReveal();
        initNavbarScrollEffect();
        initCTAButtons();
        initAccessibility();

        // Log initialization complete
        console.log('✓ Nexora AI - All features initialized successfully');
    } catch (error) {
        console.error('Error during initialization:', error);
    }
});

// ===== WINDOW LOAD EVENT =====
/**
 * Additional setup after all resources are loaded
 */
window.addEventListener('load', function() {
    // Ensure animations are smooth
    document.documentElement.style.scrollBehavior = 'smooth';
});

// ===== ERROR HANDLING =====
/**
 * Global error handler
 */
window.addEventListener('error', function(event) {
    console.error('Global error caught:', event.error);
});

/**
 * Handle unhandled promise rejections
 */
window.addEventListener('unhandledrejection', function(event) {
    console.error('Unhandled promise rejection:', event.reason);
});
