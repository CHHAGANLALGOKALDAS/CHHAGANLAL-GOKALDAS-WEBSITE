/* ===== MAIN JAVASCRIPT ===== */
(function() {
  'use strict';

  /* --- Header Scroll Effect --- */
  const header = document.querySelector('.header');
  const backToTop = document.querySelector('.back-to-top');

  function handleScroll() {
    const scrollY = window.scrollY;
    if (header) {
      header.classList.toggle('scrolled', scrollY > 50);
    }
    if (backToTop) {
      backToTop.classList.toggle('visible', scrollY > 400);
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* --- Mobile Menu --- */
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const overlay = document.querySelector('.mobile-menu-overlay');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function() {
      menuToggle.classList.toggle('active');
      navLinks.classList.toggle('open');
      if (overlay) overlay.classList.toggle('open');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    if (overlay) {
      overlay.addEventListener('click', function() {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('open');
        overlay.classList.remove('open');
        document.body.style.overflow = '';
      });
    }

    navLinks.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('open');
        if (overlay) overlay.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* --- Active Nav Link --- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function(link) {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* --- Scroll Animations --- */
  const animateElements = document.querySelectorAll('.animate-on-scroll');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    animateElements.forEach(function(el) {
      observer.observe(el);
    });
  } else {
    animateElements.forEach(function(el) {
      el.classList.add('is-visible');
    });
  }

  /* --- Back to Top --- */
  if (backToTop) {
    backToTop.addEventListener('click', function(e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* --- Contact Form --- */
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_SCRIPT_WEB_APP_URL';

    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      // Clear previous errors
      clearFormErrors();

      // Validate
      const fullName = document.getElementById('fullName');
      const phone = document.getElementById('phone');
      const email = document.getElementById('email');
      const message = document.getElementById('message');
      let isValid = true;

      if (!fullName.value.trim()) {
        showFieldError(fullName, 'Please enter your full name.');
        isValid = false;
      }

      if (!phone.value.trim()) {
        showFieldError(phone, 'Please enter your phone number.');
        isValid = false;
      } else if (!/^[+]?[\d\s\-()]{7,15}$/.test(phone.value.trim())) {
        showFieldError(phone, 'Please enter a valid phone number.');
        isValid = false;
      }

      if (!email.value.trim()) {
        showFieldError(email, 'Please enter your email address.');
        isValid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        showFieldError(email, 'Please enter a valid email address.');
        isValid = false;
      }

      if (!message.value.trim()) {
        showFieldError(message, 'Please enter your message.');
        isValid = false;
      }

      if (!isValid) return;

      // Submit
      const submitBtn = contactForm.querySelector('.form-submit');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span class="spinner"></span> Sending...';
      submitBtn.classList.add('loading');

      const formData = new FormData();
      formData.append('fullName', fullName.value.trim());
      formData.append('phone', phone.value.trim());
      formData.append('email', email.value.trim());
      formData.append('message', message.value.trim());
      formData.append('timestamp', new Date().toISOString());

      fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        body: formData
      })
      .then(function(response) {
        if (!response.ok) throw new Error('Network response was not ok');
        return response.json();
      })
      .then(function(data) {
        showFormMessage('success', 'Thank you! Your message has been sent successfully. We will get back to you soon.');
        contactForm.reset();
      })
      .catch(function(error) {
        showFormMessage('error-msg', 'Something went wrong. Please try again or visit our store directly.');
        console.error('Form submission error:', error);
      })
      .finally(function() {
        submitBtn.innerHTML = originalText;
        submitBtn.classList.remove('loading');
      });
    });
  }

  function showFieldError(input, message) {
    input.classList.add('error');
    const errorEl = input.parentElement.querySelector('.form-error');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add('show');
    }
  }

  function clearFormErrors() {
    document.querySelectorAll('.form-control').forEach(function(el) {
      el.classList.remove('error');
    });
    document.querySelectorAll('.form-error').forEach(function(el) {
      el.classList.remove('show');
      el.textContent = '';
    });
    const msg = document.querySelector('.form-message');
    if (msg) {
      msg.className = 'form-message';
      msg.style.display = 'none';
    }
  }

  function showFormMessage(type, text) {
    const msgEl = document.querySelector('.form-message');
    if (msgEl) {
      msgEl.className = 'form-message ' + type;
      msgEl.textContent = text;
      msgEl.style.display = 'block';
      msgEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  /* --- Smooth anchor scrolling --- */
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

})();
