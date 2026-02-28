/**
 * Portfolio Website - JavaScript
 * Handles: Smooth scrolling, mobile nav, scroll animations, form validation
 */

(function () {
  'use strict';

  // ========== SMOOTH SCROLLING ==========
  // Intercept all anchor links for in-page navigation
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });

        // Close mobile menu if open
        const navMenu = document.querySelector('.nav__menu');
        const navToggle = document.querySelector('.nav__toggle');
        if (navMenu && navMenu.classList.contains('is-open')) {
          navMenu.classList.remove('is-open');
          navToggle?.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // ========== MOBILE NAVIGATION TOGGLE ==========
  const navToggle = document.querySelector('.nav__toggle');
  const navMenu = document.querySelector('.nav__menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });
  }

  // ========== SCROLL ANIMATIONS (Intersection Observer) ==========
  const animateOnScroll = () => {
    const animatedElements = document.querySelectorAll('[data-animate]');
    const options = {
      root: null,
      rootMargin: '0px 0px -80px 0px', // Trigger when element is 80px from viewport bottom
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // Optionally unobserve after animation (performance)
          observer.unobserve(entry.target);
        }
      });
    }, options);

    animatedElements.forEach((el) => observer.observe(el));
  };

  animateOnScroll();

  // ========== CONTACT FORM VALIDATION ==========
  const form = document.getElementById('contactForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');

  const errors = {
    name: '',
    email: '',
    message: ''
  };

  // Validation helpers
  const isEmpty = (value) => !value || !value.trim();
  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validateField = (field, value) => {
    switch (field) {
      case 'name':
        if (isEmpty(value)) return 'Please enter your name.';
        if (value.trim().length < 2) return 'Name must be at least 2 characters.';
        return '';
      case 'email':
        if (isEmpty(value)) return 'Please enter your email.';
        if (!isValidEmail(value)) return 'Please enter a valid email address.';
        return '';
      case 'message':
        if (isEmpty(value)) return 'Please enter a message.';
        if (value.trim().length < 10) return 'Message must be at least 10 characters.';
        return '';
      default:
        return '';
    }
  };

  const showError = (inputEl, errorEl, error) => {
    if (error) {
      inputEl.classList.add('is-invalid');
      errorEl.textContent = error;
    } else {
      inputEl.classList.remove('is-invalid');
      errorEl.textContent = '';
    }
  };

  // Real-time validation on blur
  if (nameInput) {
    nameInput.addEventListener('blur', () => {
      errors.name = validateField('name', nameInput.value);
      showError(nameInput, nameError, errors.name);
    });
  }
  if (emailInput) {
    emailInput.addEventListener('blur', () => {
      errors.email = validateField('email', emailInput.value);
      showError(emailInput, emailError, errors.email);
    });
  }
  if (messageInput) {
    messageInput.addEventListener('blur', () => {
      errors.message = validateField('message', messageInput.value);
      showError(messageInput, messageError, errors.message);
    });
  }

  // Form submit handler
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Validate all required fields
      errors.name = validateField('name', nameInput?.value || '');
      errors.email = validateField('email', emailInput?.value || '');
      errors.message = validateField('message', messageInput?.value || '');

      showError(nameInput, nameError, errors.name);
      showError(emailInput, emailError, errors.email);
      showError(messageInput, messageError, errors.message);

      const hasErrors = Object.values(errors).some((err) => err !== '');

      if (hasErrors) {
        // Focus first invalid field
        if (errors.name) nameInput?.focus();
        else if (errors.email) emailInput?.focus();
        else if (errors.message) messageInput?.focus();
        return;
      }

      // Success: In production, you would send data to a server here
      // For now, show a simple success feedback
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn?.textContent;
      if (submitBtn) {
        submitBtn.textContent = 'Message Sent!';
        submitBtn.disabled = true;
        form.reset();
        Object.keys(errors).forEach((k) => (errors[k] = ''));
        showError(nameInput, nameError, '');
        showError(emailInput, emailError, '');
        showError(messageInput, messageError, '');

        setTimeout(() => {
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
        }, 3000);
      }
    });
  }

  // ========== HEADER SCROLL EFFECT (Optional) ==========
  const header = document.querySelector('.header');
  if (header) {
    let lastScroll = 0;
    window.addEventListener(
      'scroll',
      () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 100) {
          header.style.background = 'rgba(13, 13, 15, 0.95)';
        } else {
          header.style.background = 'rgba(13, 13, 15, 0.8)';
        }
        lastScroll = currentScroll;
      },
      { passive: true }
    );
  }
})();
