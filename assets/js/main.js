// ===== LANGUAGE TOGGLE =====
let currentLang = 'en';

function setLanguage(lang) {
  currentLang = lang;
  const toggle = document.getElementById('langToggle');
  toggle.textContent = lang === 'en' ? '中文' : 'EN';

  // Update all bilingual elements
  document.querySelectorAll('[data-zh][data-en]').forEach(el => {
    el.textContent = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-zh');
  });

  // Update html lang
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';

  // Update placeholders
  const emailInput = document.querySelector('.email-input');
  if (emailInput) {
    emailInput.placeholder = lang === 'en' ? 'your@email.com' : '您的邮箱地址';
  }
}

document.getElementById('langToggle').addEventListener('click', () => {
  setLanguage(currentLang === 'en' ? 'zh' : 'en');
});

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
  });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===== COURSE NOTIFY BUTTONS =====
document.querySelectorAll('.btn-notify').forEach(btn => {
  btn.addEventListener('click', () => {
    document.getElementById('notifyModal').classList.add('open');
  });
});

// ===== EMAIL SIGNUP FORM =====
function handleSignup(e) {
  e.preventDefault();
  document.getElementById('notifyModal').classList.add('open');
}

function closeModal() {
  document.getElementById('notifyModal').classList.remove('open');
}

// Close modal on backdrop click
document.getElementById('notifyModal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.product-card, .course-card, .step, .story-card, .value, .h-stat').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});
