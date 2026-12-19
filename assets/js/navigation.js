/**
 * Нежеголь — Navigation
 * Mobile menu, dropdowns, keyboard navigation
 */

// ==========================================================================
// MOBILE MENU
// ==========================================================================

function initMobileMenu() {
  const toggle = $('.header__mobile-toggle');
  const mobileNav = $('.nav--mobile');
  const backdrop = $('.nav-backdrop');
  const body = document.body;

  if (!toggle || !mobileNav || !backdrop) return;

  let lastFocusedElement = null;

  const openMenu = () => {
    lastFocusedElement = document.activeElement;
    mobileNav.classList.add('is-open');
    backdrop.classList.add('is-visible');
    body.style.overflow = 'hidden';
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Закрыть меню');

    // Focus first link
    const firstLink = mobileNav.querySelector('.nav__link');
    firstLink?.focus();

    // Trap focus
    document.addEventListener('keydown', handleTab);
  };

  const closeMenu = () => {
    mobileNav.classList.remove('is-open');
    backdrop.classList.remove('is-visible');
    body.style.overflow = '';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Открыть меню');

    document.removeEventListener('keydown', handleTab);

    lastFocusedElement?.focus();
  };

  const handleTab = (e) => {
    if (e.key !== 'Tab') return;

    const focusable = mobileNav.querySelectorAll(
      'a, button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstFocusable = focusable[0];
    const lastFocusable = focusable[focusable.length - 1];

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

  toggle.addEventListener('click', () => {
    if (mobileNav.classList.contains('is-open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  backdrop.addEventListener('click', closeMenu);

  // Close on escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) {
      closeMenu();
    }
  });

  // Close on link click
  mobileNav.querySelectorAll('.nav__link').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  // Handle resize
  window.addEventListener('resize', debounce(() => {
    if (window.innerWidth > 768 && mobileNav.classList.contains('is-open')) {
      closeMenu();
    }
  }, 100));
}

// ==========================================================================
// DESKTOP DROPDOWN MENU (if needed)
// ==========================================================================

function initDropdowns() {
  const dropdowns = $$('.nav__dropdown');

  dropdowns.forEach((dropdown) => {
    const trigger = dropdown.querySelector('.nav__dropdown-trigger');
    const menu = dropdown.querySelector('.nav__dropdown-menu');

    if (!trigger || !menu) return;

    let isOpen = false;
    let closeTimeout;

    const open = () => {
      isOpen = true;
      dropdown.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
      clearTimeout(closeTimeout);
    };

    const close = () => {
      isOpen = false;
      dropdown.classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');
    };

    const scheduleClose = () => {
      closeTimeout = setTimeout(close, 150);
    };

    const cancelClose = () => {
      clearTimeout(closeTimeout);
    };

    // Mouse events
    dropdown.addEventListener('mouseenter', open);
    dropdown.addEventListener('mouseleave', scheduleClose);

    // Keyboard events
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      if (isOpen) {
        close();
      } else {
        open();
      }
    });

    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (isOpen) {
          close();
        } else {
          open();
        }
      } else if (e.key === 'Escape') {
        close();
        trigger.focus();
      } else if (e.key === 'ArrowDown' && !isOpen) {
        e.preventDefault();
        open();
        menu.querySelector('a, button')?.focus();
      }
    });

    menu.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        close();
        trigger.focus();
      } else if (e.key === 'Tab' && e.shiftKey && document.activeElement === menu.querySelector('a, button')) {
        e.preventDefault();
        trigger.focus();
      }
    });

    // Focus events for accessibility
    dropdown.addEventListener('focusin', cancelClose);
    dropdown.addEventListener('focusout', scheduleClose);
  });
}

// ==========================================================================
// KEYBOARD NAVIGATION FOR MENUS
// ==========================================================================

function initKeyboardNavigation() {
  // Arrow key navigation for horizontal menus
  const horizontalMenus = $$('.nav--horizontal, .tabs');

  horizontalMenus.forEach((menu) => {
    const items = menu.querySelectorAll('[role="tab"], .nav__link, .tabs__button');
    if (!items.length) return;

    let currentIndex = -1;

    menu.addEventListener('keydown', (e) => {
      const target = e.target.closest('[role="tab"], .nav__link, .tabs__button');
      if (!target) return;

      const index = Array.from(items).indexOf(target);
      if (index === -1) return;

      let newIndex = index;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        newIndex = (index + 1) % items.length;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        newIndex = (index - 1 + items.length) % items.length;
      } else if (e.key === 'Home') {
        e.preventDefault();
        newIndex = 0;
      } else if (e.key === 'End') {
        e.preventDefault();
        newIndex = items.length - 1;
      }

      if (newIndex !== index) {
        items[newIndex].focus();
      }
    });
  });
}

// ==========================================================================
// SCROLL TO TOP BUTTON
// ==========================================================================

function initScrollToTop() {
  const btn = document.createElement('button');
  btn.className = 'scroll-top';
  btn.setAttribute('aria-label', 'Наверх');
  btn.innerHTML = `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <line x1="18" y1="15" x2="12" y2="9"/>
      <line x1="6" y1="15" x2="12" y2="9"/>
    </svg>
  `;
  btn.style.cssText = `
    position: fixed;
    bottom: var(--space-6);
    right: var(--space-6);
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--color-accent);
    color: var(--color-text-inverse);
    border-radius: var(--radius-full);
    box-shadow: var(--shadow-lg);
    opacity: 0;
    visibility: hidden;
    transform: translateY(20px);
    transition: opacity var(--transition-normal), visibility var(--transition-normal), transform var(--transition-normal), background-color var(--transition-fast);
    z-index: var(--z-sticky);
  `;

  document.body.appendChild(btn);

  const toggleVisibility = throttle(() => {
    if (window.scrollY > 300) {
      btn.style.opacity = '1';
      btn.style.visibility = 'visible';
      btn.style.transform = 'translateY(0)';
    } else {
      btn.style.opacity = '0';
      btn.style.visibility = 'hidden';
      btn.style.transform = 'translateY(20px)';
    }
  }, 100);

  window.addEventListener('scroll', toggleVisibility, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  btn.addEventListener('mouseenter', () => {
    btn.style.background = 'var(--color-accent-hover)';
  });

  btn.addEventListener('mouseleave', () => {
    btn.style.background = 'var(--color-accent)';
  });
}

// ==========================================================================
// DEBOUNCE HELPER
// ==========================================================================

function debounce(fn, delay) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

// ==========================================================================
// INIT ALL
// ==========================================================================

function init() {
  initMobileMenu();
  initDropdowns();
  initKeyboardNavigation();
  initScrollToTop();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

export { initMobileMenu, initDropdowns, initKeyboardNavigation, initScrollToTop };