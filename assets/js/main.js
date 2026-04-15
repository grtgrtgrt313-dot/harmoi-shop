/* ============================================
   HARMOI — Main JavaScript
   Language toggle + Animations + UI
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // --- Language Toggle ---
    const langBtn = document.getElementById('langToggle');
    let isEn = true;

    if (langBtn) {
        langBtn.addEventListener('click', () => {
            isEn = !isEn;
            langBtn.textContent = isEn ? '中文' : 'EN';

            // Toggle visibility of lang-en and lang-zh elements
            document.querySelectorAll('.lang-en').forEach(el => {
                el.style.display = isEn ? '' : 'none';
            });
            document.querySelectorAll('.lang-zh').forEach(el => {
                el.style.display = isEn ? 'none' : '';
            });
        });
    }

    // --- Mobile Menu ---
    const menuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const spans = menuBtn.querySelectorAll('span');
            if (navLinks.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(4px, 4px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(4px, -4px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close menu on link click
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const spans = menuBtn.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }

    // --- Scroll Animations ---
    const observerOptions = {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay * 120);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all animatable elements
    const animateSelectors = [
        '.product-card',
        '.gift-set-image',
        '.gift-set-info',
        '.gifting-card',
        '.inbox-section',
        '.howto-step',
        '.story-image',
        '.story-content',
        '.mission-content',
        '.offering-card'
    ];

    animateSelectors.forEach(selector => {
        document.querySelectorAll(selector).forEach((el, index) => {
            el.dataset.delay = index;
            observer.observe(el);
        });
    });

    // --- Smooth Scroll for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // --- Navbar Shadow on Scroll ---
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.style.boxShadow = window.scrollY > 50
                ? '0 2px 20px rgba(0,0,0,0.06)'
                : 'none';
        });
    }

    // --- Newsletter Form ---
    const form = document.querySelector('.newsletter-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = form.querySelector('input');
            if (input && input.value) {
                const btns = form.querySelectorAll('button');
                btns.forEach(btn => {
                    btn.textContent = btn.classList.contains('lang-zh') ? '已订阅!' : 'SUBSCRIBED!';
                    btn.style.background = '#7D8B6E';
                    btn.style.borderColor = '#7D8B6E';
                });
                input.value = '';
                setTimeout(() => {
                    btns.forEach(btn => {
                        btn.textContent = btn.classList.contains('lang-zh') ? '订阅' : 'SUBSCRIBE';
                        btn.style.background = '#1A1A1A';
                        btn.style.borderColor = '#1A1A1A';
                    });
                }, 3000);
            }
        });
    }

});
