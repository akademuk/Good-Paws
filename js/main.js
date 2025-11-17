// =============================================
// ДОБРІ ЛАПКИ - JAVASCRIPT
// =============================================

document.addEventListener('DOMContentLoaded', function() {
    
    // === MOBILE MENU ===
    const burger = document.querySelector('.burger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (burger && navMenu) {
        burger.addEventListener('click', () => {
            const isActive = burger.classList.toggle('active');
            navMenu.classList.toggle('active');
            burger.setAttribute('aria-expanded', isActive);
        });
        
        // Закрити меню при кліку на посилання
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                burger.classList.remove('active');
                navMenu.classList.remove('active');
                burger.setAttribute('aria-expanded', 'false');
            });
        });
    }
    
    // === NAVBAR SCROLL ===
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.06)';
        }
        
        lastScroll = currentScroll;
    }, { passive: true });
    
    // === SWIPER SLIDER (Трансформації) ===
    const transformationSlider = document.querySelector('.transformation-slider');
    if (transformationSlider && typeof Swiper !== 'undefined') {
        new Swiper('.transformation-slider', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            speed: 600,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
                dynamicBullets: true,
            },
            lazy: {
                loadPrevNext: true,
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                }
            }
        });
    }
    
    // === SWIPER SLIDER (Відгуки) ===
    const testimonialsSlider = document.querySelector('.testimonials-slider');
    if (testimonialsSlider && typeof Swiper !== 'undefined') {
        new Swiper('.testimonials-slider', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            speed: 600,
            autoplay: {
                delay: 6000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
                dynamicBullets: true,
            },
            lazy: {
                loadPrevNext: true,
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                }
            }
        });
    }
    
    // === SWIPER SLIDER (Схожі тварини) ===
    const similarSlider = document.querySelector('.similar-slider');
    if (similarSlider && typeof Swiper !== 'undefined') {
        new Swiper('.similar-slider', {
            slidesPerView: 1,
            spaceBetween: 20,
            loop: true,
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            breakpoints: {
                576: {
                    slidesPerView: 2,
                },
                768: {
                    slidesPerView: 3,
                },
                1024: {
                    slidesPerView: 4,
                }
            }
        });
    }
    
    // === FANCYBOX (Галереї) ===
    if (typeof Fancybox !== 'undefined') {
        Fancybox.bind("[data-fancybox]", {
            Toolbar: {
                display: {
                    left: ["infobar"],
                    middle: [],
                    right: ["close"],
                },
            },
            Thumbs: {
                autoStart: true,
            },
        });
    }
    
    // === ANIMATE ON SCROLL ===
    const animateElements = document.querySelectorAll('[data-animate]');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animateElements.forEach(el => observer.observe(el));
    
    // === COUNTER ANIMATION (Статистика) ===
    const counters = document.querySelectorAll('[data-count]');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    };
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => counterObserver.observe(counter));
    
    // === ADOPT PAGE - ФІЛЬТРИ ===
    const filterButtons = document.querySelectorAll('.filter-btn');
    const filterSelects = document.querySelectorAll('.filter-select');
    const petCards = document.querySelectorAll('#pets-grid .pet-card');
    const resultsCount = document.getElementById('count');
    const resetButton = document.querySelector('.reset-filters');
    
    let currentFilters = {
        type: 'all',
        age: 'all',
        gender: 'all',
        size: 'all'
    };
    
    const applyFilters = () => {
        let visibleCount = 0;
        
        petCards.forEach(card => {
            const cardType = card.getAttribute('data-type');
            const cardAge = card.getAttribute('data-age');
            const cardGender = card.getAttribute('data-gender');
            const cardSize = card.getAttribute('data-size');
            
            const matchType = currentFilters.type === 'all' || cardType === currentFilters.type;
            const matchAge = currentFilters.age === 'all' || cardAge === currentFilters.age;
            const matchGender = currentFilters.gender === 'all' || cardGender === currentFilters.gender;
            const matchSize = currentFilters.size === 'all' || cardSize === currentFilters.size;
            
            if (matchType && matchAge && matchGender && matchSize) {
                card.style.display = 'flex';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });
        
        if (resultsCount) {
            resultsCount.textContent = visibleCount;
        }
    };
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const filterType = btn.closest('.filter-group').querySelector('[data-filter]').getAttribute('data-filter') || 'type';
            const filterValue = btn.getAttribute('data-filter');
            
            // Зняти active з усіх кнопок у групі
            btn.closest('.filter-buttons').querySelectorAll('.filter-btn').forEach(b => {
                b.classList.remove('active');
            });
            
            btn.classList.add('active');
            currentFilters[filterType] = filterValue;
            applyFilters();
        });
    });
    
    filterSelects.forEach(select => {
        select.addEventListener('change', () => {
            const filterType = select.getAttribute('data-filter');
            currentFilters[filterType] = select.value;
            applyFilters();
        });
    });
    
    if (resetButton) {
        resetButton.addEventListener('click', () => {
            currentFilters = {
                type: 'all',
                age: 'all',
                gender: 'all',
                size: 'all'
            };
            
            filterButtons.forEach(btn => {
                if (btn.getAttribute('data-filter') === 'all') {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });
            
            filterSelects.forEach(select => {
                select.value = 'all';
            });
            
            applyFilters();
        });
    }
    
    // === DONATE PAGE - Донат форма ===
    const donationType = document.querySelectorAll('.type-btn');
    const donationAmounts = document.querySelectorAll('.amount-btn');
    const customAmountInput = document.querySelector('.custom-amount-input');
    
    donationType.forEach(btn => {
        btn.addEventListener('click', () => {
            donationType.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
    
    donationAmounts.forEach(btn => {
        btn.addEventListener('click', () => {
            donationAmounts.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            if (btn.getAttribute('data-amount') === 'custom') {
                if (customAmountInput) {
                    customAmountInput.style.display = 'block';
                }
            } else {
                if (customAmountInput) {
                    customAmountInput.style.display = 'none';
                }
            }
        });
    });
    
    // === PET SINGLE - Modal для всиновлення ===
    window.openAdoptModal = function() {
        const modal = document.getElementById('adoptModal');
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    };
    
    window.closeAdoptModal = function() {
        const modal = document.getElementById('adoptModal');
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    };
    
    // Закрити modal при кліку поза ним
    const modal = document.getElementById('adoptModal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                window.closeAdoptModal();
            }
        });
    }
    
    // === VOLUNTEER PAGE - FAQ Accordion ===
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Закрити всі інші
            faqItems.forEach(i => i.classList.remove('active'));
            
            // Відкрити поточний, якщо він не був активним
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
    
    // === FORMS - Обробка відправки ===
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Тут можна додати реальну відправку на сервер
            // Наразі показуємо просто alert
            
            const formType = form.classList.contains('adopt-form') ? 'адопції' :
                           form.classList.contains('volunteer-form-card') ? 'волонтерства' :
                           form.classList.contains('donor-form') ? 'донату' :
                           form.classList.contains('contact-form') ? 'контактну' :
                           form.classList.contains('newsletter-form') ? 'підписки' : '';
            
            if (formType === 'підписки') {
                alert('Дякуємо за підписку! Ви будете отримувати наші новини.');
                form.reset();
            } else if (formType) {
                alert(`Дякуємо! Ваша заявка на ${formType} успішно відправлена. Ми зв'яжемося з вами найближчим часом.`);
                form.reset();
                
                // Закрити modal якщо це adopt форма
                if (form.classList.contains('adopt-form')) {
                    window.closeAdoptModal();
                }
            }
        });
    });
    
    // === SMOOTH SCROLL для анкорних посилань ===
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '#!') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // === LAZY LOADING для зображень ===
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    // === PERFORMANCE: Preload критичних ресурсів ===
    const preloadImages = () => {
        const heroImages = document.querySelectorAll('.hero-image, .pet-main-image img');
        heroImages.forEach(img => {
            if (img.src) {
                const link = document.createElement('link');
                link.rel = 'preload';
                link.as = 'image';
                link.href = img.src;
                document.head.appendChild(link);
            }
        });
    };
    
    preloadImages();
    
    // === ACCESSIBILITY: Фокус для клавіатурної навігації ===
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-nav');
        }
    });
    
    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-nav');
    });
    
    // === LOG для розробки ===
    console.log('🐾 Добрі Лапки - Сайт завантажено успішно!');
});

// === UTILITY FUNCTIONS ===

// Debounce для оптимізації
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

// Throttle для scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
