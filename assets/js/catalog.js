/**
 * Нежеголь — Catalog Page
 * Filtering, sorting, pagination, product gallery
 */

// ==========================================================================
// CATALOG FILTERING
// ==========================================================================

function initCatalogFilters() {
  const filterContainer = $('.filter-pills');
  const productCards = $$('.catalog .card--product');
  const emptyState = $('.catalog__empty');
  const pagination = $('.catalog__pagination');

  if (!filterContainer || !productCards.length) return;

  const pills = $$('.filter-pill', filterContainer);
  let activeCategory = 'all';

  // Initialize: show all products
  productCards.forEach((card) => {
    card.style.display = '';
  });

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const category = pill.dataset.category;
      if (!category) return;

      // Update active state
      pills.forEach((p) => p.setAttribute('aria-pressed', 'false'));
      pill.setAttribute('aria-pressed', 'true');
      activeCategory = category;

      // Filter products
      let visibleCount = 0;

      productCards.forEach((card) => {
        const cardCategory = card.dataset.category;
        const shouldShow = category === 'all' || cardCategory === category;

        if (shouldShow) {
          card.style.display = '';
          card.style.animation = 'fadeIn 0.3s ease-out';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      // Toggle empty state
      if (emptyState) {
        emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
      }

      // Reset pagination to first page (if implemented)
      if (pagination) {
        const firstPage = pagination.querySelector('.pagination__item[aria-current="page"]');
        if (firstPage && !firstPage.classList.contains('pagination__item--first')) {
          // Would trigger page change
        }
      }
    });
  });
}

// ==========================================================================
// CATALOG SORTING
// ==========================================================================

function initCatalogSort() {
  const sortSelect = $('.catalog__sort select');
  const grid = $('.catalog__grid');

  if (!sortSelect || !grid) return;

  const cards = Array.from(grid.querySelectorAll('.card--product'));

  sortSelect.addEventListener('change', () => {
    const value = sortSelect.value;

    const sorted = [...cards].sort((a, b) => {
      const nameA = a.querySelector('.card__title')?.textContent?.trim() || '';
      const nameB = b.querySelector('.card__title')?.textContent?.trim() || '';
      const priceA = parseFloat(a.dataset.price || '0');
      const priceB = parseFloat(b.dataset.price || '0');

      switch (value) {
        case 'name-asc':
          return nameA.localeCompare(nameB, 'ru');
        case 'name-desc':
          return nameB.localeCompare(nameA, 'ru');
        case 'price-asc':
          return priceA - priceB;
        case 'price-desc':
          return priceB - priceA;
        default:
          return 0;
      }
    });

    // Re-append in sorted order with animation
    sorted.forEach((card, index) => {
      card.style.animation = 'none';
      card.offsetHeight; // trigger reflow
      card.style.animation = `slideIn 0.3s ease-out ${index * 0.05}s both`;
      grid.appendChild(card);
    });
  });
}

// ==========================================================================
// PRODUCT GALLERY (Product detail page)
// ==========================================================================

function initProductGallery() {
  const mainImage = $('.product__main-image');
  const thumbnails = $$('.product__thumbnail');

  if (!mainImage || !thumbnails.length) return;

  thumbnails.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const src = thumb.querySelector('img')?.src || thumb.dataset.src;
      if (!src) return;

      // Update active state
      thumbnails.forEach((t) => t.classList.remove('is-active'));
      thumb.classList.add('is-active');

      // Swap image with fade
      mainImage.style.opacity = '0';
      setTimeout(() => {
        mainImage.src = src;
        mainImage.onload = () => {
          mainImage.style.opacity = '1';
        };
      }, 150);
    });

    // Keyboard support
    thumb.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        thumb.click();
      }
    });
  });

  // Touch swipe for main image (simple)
  let touchStartX = 0;
  mainImage.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  mainImage.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    const activeIndex = Array.from(thumbnails).findIndex((t) => t.classList.contains('is-active'));

    if (Math.abs(diff) > 50) {
      const nextIndex = diff > 0 ? activeIndex + 1 : activeIndex - 1;
      if (nextIndex >= 0 && nextIndex < thumbnails.length) {
        thumbnails[nextIndex].click();
      }
    }
  });
}

// ==========================================================================
// PRODUCT QUANTITY SELECTOR
// ==========================================================================

function initQuantitySelector() {
  const selectors = $$('.quantity-selector');

  selectors.forEach((selector) => {
    const input = selector.querySelector('input[type="number"]');
    const minusBtn = selector.querySelector('[data-action="decrement"]');
    const plusBtn = selector.querySelector('[data-action="increment"]');

    if (!input || !minusBtn || !plusBtn) return;

    const min = parseInt(input.min || '1', 10);
    const max = parseInt(input.max || '99', 10);

    const updateButtons = () => {
      const value = parseInt(input.value || '0', 10);
      minusBtn.disabled = value <= min;
      plusBtn.disabled = value >= max;
    };

    minusBtn.addEventListener('click', () => {
      const value = parseInt(input.value || '0', 10);
      if (value > min) {
        input.value = value - 1;
        input.dispatchEvent(new Event('change', { bubbles: true }));
      }
      updateButtons();
    });

    plusBtn.addEventListener('click', () => {
      const value = parseInt(input.value || '0', 10);
      if (value < max) {
        input.value = value + 1;
        input.dispatchEvent(new Event('change', { bubbles: true }));
      }
      updateButtons();
    });

    input.addEventListener('change', updateButtons);
    input.addEventListener('blur', () => {
      const value = parseInt(input.value || '0', 10);
      if (value < min) input.value = min;
      if (value > max) input.value = max;
      updateButtons();
    });

    updateButtons();
  });
}

// ==========================================================================
// ADD TO CART / FAVORITE BUTTONS
// ==========================================================================

function initProductActions() {
  // Add to cart
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-to-cart]');
    if (!btn) return;

    const productId = btn.dataset.addToCart;
    const productName = btn.dataset.productName || 'Товар';

    // Visual feedback
    btn.classList.add('is-loading');
    btn.disabled = true;

    // Simulate API call
    setTimeout(() => {
      btn.classList.remove('is-loading');
      btn.classList.add('is-added');
      btn.disabled = false;

      window.Toast?.success('Добавлено в корзину', `${productName} добавлен в корзину`);

      setTimeout(() => {
        btn.classList.remove('is-added');
      }, 2000);
    }, 500);
  });

  // Toggle favorite
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-toggle-favorite]');
    if (!btn) return;

    e.preventDefault();
    const isFavorite = btn.classList.toggle('is-favorite');
    btn.setAttribute('aria-pressed', isFavorite);

    const icon = btn.querySelector('svg');
    if (icon) {
      if (isFavorite) {
        icon.innerHTML = '<path d="M20.84 4.61a5.5 5.5 0 0 1 0 7.78L12 19.59l-8.84-8.84a5.5 5.5 0 0 1 0-7.78 5.5 5.5 0 0 1 7.78 0l4.23 4.23 4.23-4.23a5.5 5.5 0 0 1 7.78 0z"/>';
        icon.setAttribute('fill', 'currentColor');
      } else {
        icon.innerHTML = '<path d="M20.84 4.61a5.5 5.5 0 0 1 0 7.78L12 19.59l-8.84-8.84a5.5 5.5 0 0 1 0-7.78 5.5 5.5 0 0 1 7.78 0l4.23 4.23 4.23-4.23a5.5 5.5 0 0 1 7.78 0z"/>';
        icon.removeAttribute('fill');
      }
    }

    window.Toast?.info(
      isFavorite ? 'Добавлено в избранное' : 'Удалено из избранного'
    );
  });
}

// ==========================================================================
// SEARCH SUGGESTIONS (if search input exists)
// ==========================================================================

function initSearchSuggestions() {
  const searchInput = $('[data-search-input]');
  const suggestionsContainer = $('[data-search-suggestions]');

  if (!searchInput || !suggestionsContainer) return;

  let debounceTimer;
  let selectedIndex = -1;
  let suggestions = [];

  const sampleProducts = [
    'Молоко пастеризованное 3.2%',
    'Кефир 2.5%',
    'Сметана 20%',
    'Творог 5%',
    'Масло сливочное 82.5%',
    'Йогурт натуральный',
    'Ряженка 4%',
    'Сыр твердый',
  ];

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLowerCase();
    clearTimeout(debounceTimer);

    if (query.length < 2) {
      hideSuggestions();
      return;
    }

    debounceTimer = setTimeout(() => {
      suggestions = sampleProducts
        .filter((p) => p.toLowerCase().includes(query))
        .slice(0, 5);

      renderSuggestions();
    }, 150);
  });

  searchInput.addEventListener('keydown', (e) => {
    if (!suggestionsContainer.classList.contains('is-open')) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectedIndex = Math.min(selectedIndex + 1, suggestions.length - 1);
      updateSelection();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectedIndex = Math.max(selectedIndex - 1, 0);
      updateSelection();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0) {
        selectSuggestion(suggestions[selectedIndex]);
      } else {
        searchInput.form?.submit();
      }
    } else if (e.key === 'Escape') {
      hideSuggestions();
    }
  });

  document.addEventListener('click', (e) => {
    if (!searchInput.contains(e.target) && !suggestionsContainer.contains(e.target)) {
      hideSuggestions();
    }
  });

  function renderSuggestions() {
    if (!suggestions.length) {
      hideSuggestions();
      return;
    }

    suggestionsContainer.innerHTML = suggestions
      .map((s, i) => `
        <button
          type="button"
          class="search-suggestion"
          data-index="${i}"
          tabindex="-1"
        >${escapeHtml(s)}</button>
      `).join('');

    suggestionsContainer.classList.add('is-open');
    selectedIndex = -1;

    suggestionsContainer.querySelectorAll('.search-suggestion').forEach((btn) => {
      btn.addEventListener('click', () => selectSuggestion(btn.textContent));
    });
  }

  function updateSelection() {
    suggestionsContainer.querySelectorAll('.search-suggestion').forEach((btn, i) => {
      btn.classList.toggle('is-selected', i === selectedIndex);
    });
  }

  function selectSuggestion(text) {
    searchInput.value = text;
    hideSuggestions();
    searchInput.form?.submit();
  }

  function hideSuggestions() {
    suggestionsContainer.classList.remove('is-open');
    suggestionsContainer.innerHTML = '';
    selectedIndex = -1;
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

// ==========================================================================
// INIT ALL
// ==========================================================================

function init() {
  initCatalogFilters();
  initCatalogSort();
  initProductGallery();
  initQuantitySelector();
  initProductActions();
  initSearchSuggestions();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

export { initCatalogFilters, initCatalogSort, initProductGallery, initQuantitySelector, initProductActions };