/**
 * Нежеголь — Main JavaScript
 * Core functionality: header scroll, smooth scroll, utilities
 */

// ==========================================================================
// UTILITIES
// ==========================================================================

const $ = (selector, context = document) => context.querySelector(selector);
const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];

const debounce = (fn, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
};

const throttle = (fn, limit) => {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

// ==========================================================================
// HEADER SCROLL EFFECT
// ==========================================================================

function initHeaderScroll() {
  const header = $('.header');
  if (!header) return;

  const handleScroll = throttle(() => {
    if (window.scrollY > 20) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  }, 50);

  window.addEventListener('scroll', handleScroll, { passive: true });
}

// ==========================================================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ==========================================================================

function initSmoothScroll() {
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const href = link.getAttribute('href');
    if (href === '#') return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();

    const header = $('.header');
    const headerHeight = header ? header.offsetHeight : 0;
    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth',
    });

    // Focus for accessibility
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
    target.removeAttribute('tabindex');
  });
}

// ==========================================================================
// ACTIVE NAV HIGHLIGHT ON SCROLL
// ==========================================================================

function initScrollSpy() {
  const sections = $$('section[id], main > [id]');
  const navLinks = $$('.nav__link[href^="#"]');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            const href = link.getAttribute('href');
            if (href === `#${id}`) {
              link.setAttribute('aria-current', 'page');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        }
      });
    },
    {
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

// ==========================================================================
// LAZY LOAD IMAGES
// ==========================================================================

function initLazyImages() {
  if (!('IntersectionObserver' in window)) return;

  const images = $$('img[data-src]');

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          img.classList.add('is-loaded');
          obs.unobserve(img);
        }
      });
    },
    {
      rootMargin: '100px 0px',
      threshold: 0.01,
    }
  );

  images.forEach((img) => observer.observe(img));
}

// ==========================================================================
// TOAST NOTIFICATIONS
// ==========================================================================

const Toast = {
  container: null,

  init() {
    this.container = document.createElement('div');
    this.container.className = 'toast-container';
    this.container.style.cssText = `
      position: fixed;
      bottom: var(--space-6);
      right: var(--space-6);
      z-index: var(--z-toast);
      display: flex;
      flex-direction: column;
      gap: var(--space-3);
      pointer-events: none;
    `;
    document.body.appendChild(this.container);
  },

  show({ title, message, type = 'info', duration = 5000 }) {
    if (!this.container) this.init();

    const icons = {
      success: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
      error: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
      warning: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
      info: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
    };

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.pointerEvents = 'auto';
    toast.innerHTML = `
      <div class="toast__icon" style="color: var(--color-${type === 'error' ? 'error' : type === 'success' ? 'success' : type === 'warning' ? 'warning' : 'accent'});">${icons[type]}</div>
      <div class="toast__content">
        <div class="toast__title">${title}</div>
        ${message ? `<div class="toast__message">${message}</div>` : ''}
      </div>
      <button class="toast__close" aria-label="Закрыть">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    `;

    this.container.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => {
      toast.classList.add('is-visible');
    });

    const close = () => {
      toast.classList.remove('is-visible');
      setTimeout(() => toast.remove(), 300);
    };

    toast.querySelector('.toast__close').addEventListener('click', close);

    if (duration > 0) {
      setTimeout(close, duration);
    }

    return { close };
  },

  success(title, message, duration) {
    return this.show({ title, message, type: 'success', duration });
  },

  error(title, message, duration) {
    return this.show({ title, message, type: 'error', duration });
  },

  warning(title, message, duration) {
    return this.show({ title, message, type: 'warning', duration });
  },

  info(title, message, duration) {
    return this.show({ title, message, type: 'info', duration });
  },
};

// ==========================================================================
// MODAL HELPER
// ==========================================================================

const Modal = {
  open(selector) {
    const modal = document.querySelector(selector);
    if (!modal) return;

    const backdrop = document.querySelector('.modal-backdrop');
    if (backdrop) {
      backdrop.classList.add('is-open');
    }

    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    // Focus trap
    const focusable = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstFocusable = focusable[0];
    const lastFocusable = focusable[focusable.length - 1];

    const handleTab = (e) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        if (document.activeElement === firstFocusable) {
          e.preventDefault();
          lastFocusable.focus();
        }
      } else {
        if (document.activeElement === lastFocusable) {
          e.preventDefault();
          firstFocusable.focus();
        }
      }
    };

    modal.addEventListener('keydown', handleTab);
    modal._focusTrap = handleTab;

    firstFocusable?.focus();

    const close = () => {
      modal.classList.remove('is-open');
      if (backdrop) backdrop.classList.remove('is-open');
      document.body.style.overflow = '';
      modal.removeEventListener('keydown', modal._focusTrap);
    };

    backdrop?.addEventListener('click', close, { once: true });
    modal.querySelectorAll('[data-modal-close]').forEach((btn) => {
      btn.addEventListener('click', close, { once: true });
    });

    return { close };
  },

  close(selector) {
    const modal = document.querySelector(selector);
    if (!modal) return;

    const backdrop = document.querySelector('.modal-backdrop');
    modal.classList.remove('is-open');
    if (backdrop) backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  },
};

// ==========================================================================
// COPY TO CLIPBOARD
// ==========================================================================

async function copyToClipboard(text, successMessage = 'Скопировано') {
  try {
    await navigator.clipboard.writeText(text);
    Toast.success(successMessage);
    return true;
  } catch (e) {
    Toast.error('Не удалось скопировать');
    return false;
  }
}

// ==========================================================================
// FORM VALIDATION HELPER
// ==========================================================================

function validateForm(form) {
  const errors = [];
  const requiredFields = form.querySelectorAll('[required]');

  requiredFields.forEach((field) => {
    if (!field.value.trim()) {
      errors.push({ field, message: 'Это поле обязательно' });
      field.setAttribute('aria-invalid', 'true');
    } else {
      field.removeAttribute('aria-invalid');
    }

    // Email validation
    if (field.type === 'email' && field.value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(field.value)) {
        errors.push({ field, message: 'Введите корректный email' });
        field.setAttribute('aria-invalid', 'true');
      }
    }

    // Phone validation (Russian)
    if (field.type === 'tel' && field.value) {
      const phoneRegex = /^\+?[78][\s(]?\d{3}[\s)]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/;
      if (!phoneRegex.test(field.value.replace(/\s/g, ''))) {
        errors.push({ field, message: 'Введите корректный телефон' });
        field.setAttribute('aria-invalid', 'true');
      }
    }
  });

  return { isValid: errors.length === 0, errors };
}

// ==========================================================================
// INIT ALL
// ==========================================================================

function init() {
  initHeaderScroll();
  initSmoothScroll();
  initScrollSpy();
  initLazyImages();

  // Expose globally for inline handlers
  window.Toast = Toast;
  window.Modal = Modal;
  window.copyToClipboard = copyToClipboard;
  window.validateForm = validateForm;
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Export for modules
export { $, $$, debounce, throttle, Toast, Modal, copyToClipboard, validateForm };