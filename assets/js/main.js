/* ============================================
   HARMOI - Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // --- Language Toggle ---
    let currentLang = 'en';
    const langToggle = document.getElementById('langToggle');
    const announcementText = document.getElementById('announcementText');

    const announcementMessages = {
        en: 'FREE WORLDWIDE SHIPPING ON ORDERS $99+',
        zh: '订单满 $99 全球免费配送'
    };

    function switchLanguage(lang) {
        currentLang = lang;
        document.querySelectorAll('[data-en]').forEach(el => {
            const text = el.getAttribute(`data-${lang}`);
            if (text) el.textContent = text;
        });
        langToggle.textContent = lang === 'en' ? '中文' : 'EN';
        announcementText.textContent = announcementMessages[lang];
        document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    }

    langToggle.addEventListener('click', () => {
        switchLanguage(currentLang === 'en' ? 'zh' : 'en');
    });

    // --- Header Scroll Effect ---
    const header = document.getElementById('header');
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    });

    // --- Mobile Menu Toggle ---
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const spans = mobileToggle.querySelectorAll('span');
        if (navLinks.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Close mobile menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const spans = mobileToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });

    // --- Scroll Animations ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add fade-in class to elements
    const animateElements = document.querySelectorAll(
        '.section-header, .product-card, .gift-card-item, .story-image, .story-content, ' +
        '.offering-card, .howto-step, .community-card, .gift-content, .mission-content, ' +
        '.newsletter-content'
    );
    animateElements.forEach((el, index) => {
        el.classList.add('fade-in');
        el.style.transitionDelay = `${(index % 4) * 0.1}s`;
        observer.observe(el);
    });

    // --- Smooth Scroll for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = header.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Newsletter Form ---
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = newsletterForm.querySelector('input');
            const btn = newsletterForm.querySelector('button');
            if (input.value) {
                btn.textContent = currentLang === 'en' ? 'Subscribed!' : '已订阅！';
                btn.style.background = 'var(--color-accent)';
                input.value = '';
                setTimeout(() => {
                    btn.textContent = currentLang === 'en' ? 'Subscribe' : '订阅';
                    btn.style.background = '';
                }, 3000);
            }
        });
    }

    // --- Gift Cards Parallax Effect ---
    const giftSection = document.querySelector('.gift-section');
    if (giftSection) {
        window.addEventListener('scroll', () => {
            const rect = giftSection.getBoundingClientRect();
            const progress = 1 - (rect.top / window.innerHeight);
            if (progress > 0 && progress < 2) {
                const cards = document.querySelectorAll('.gift-card-item');
                cards.forEach((card, i) => {
                    const offset = (progress - 0.5) * (10 + i * 5);
                    card.style.transform = card.style.transform.replace(/translateY\([^)]*\)/, '') + ` translateY(${offset}px)`;
                });
            }
        });
    }
});
