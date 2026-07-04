/**
 * inventory.js — Inventory listing, filtering, sorting, and detail view
 */

(function () {
  'use strict';

  let allVehicles = [];
  let filtered = [];
  let currentLang = 'en';

  // DOM refs
  const listEl = document.getElementById('inventory-list');
  const countEl = document.getElementById('inventory-count');
  const sortEl = document.getElementById('sort-select');
  const filterPanel = document.getElementById('filter-panel');
  const filterToggle = document.getElementById('filter-toggle');
  const resetBtn = document.getElementById('filter-reset');

  // Filter inputs & containers
  const fMakeContainer = document.getElementById('f-make-container');
  const fTypeContainer = document.getElementById('f-type-container');
  const fFuelContainer = document.getElementById('f-fuel-container');
  const fTransContainer = document.getElementById('f-transmission-container');
  const fPriceMin = document.getElementById('f-price-min');
  const fPriceMax = document.getElementById('f-price-max');
  const fYearMin = document.getElementById('f-year-min');
  const fYearMax = document.getElementById('f-year-max');

  // ── Load data ─────────────────────────────────────────────────────────────────
  async function loadInventory() {
    try {
      const basePath = window.i18n ? window.i18n.getBasePath() : '../';
      const response = await fetch(`${basePath}data/cars.json`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      allVehicles = await response.json();
      filtered = [...allVehicles];
      populateFilterOptions();
      renderList();
    } catch (err) {
      console.error('[inventory] Failed to load cars.json:', err);
      if (listEl) {
        listEl.innerHTML = `<div class="inventory-empty">
          <div class="inventory-empty__icon"><i class="fas fa-circle-exclamation"></i></div>
          <p class="inventory-empty__text">Failed to load inventory. Please try again later.</p>
        </div>`;
      }
    }
  }

  // Helper to get checked values
  function getSelectedCheckboxes(container) {
    if (!container) return [];
    return Array.from(container.querySelectorAll('input[type="checkbox"]:checked')).map(cb => cb.value);
  }

  // Helper to populate checkbox list
  function fillCheckboxList(container, options, namePrefix, selectedValues = []) {
    container.innerHTML = options.map((opt, index) => {
      const isChecked = selectedValues.includes(opt) ? 'checked' : '';
      const id = `cb-${namePrefix}-${index}`;
      return `
        <label class="filter-checkbox-label" for="${id}">
          <input type="checkbox" id="${id}" name="${namePrefix}" value="${opt}" ${isChecked} />
          <span>${opt}</span>
        </label>
      `;
    }).join('');

    // Bind change listener to new checkboxes
    container.querySelectorAll('input[type="checkbox"]').forEach(cb => {
      cb.addEventListener('change', applyFiltersAndSort);
    });
  }

  // ── Populate checkboxes dynamically ──────────────────────────────────────────
  function populateFilterOptions() {
    if (!fMakeContainer || !fTypeContainer || !fFuelContainer || !fTransContainer) return;

    const makes = [...new Set(allVehicles.map(v => v.make))].sort();
    const types = [...new Set(allVehicles.map(v => v.vehicleType).filter(Boolean))].sort();
    const fuels = [...new Set(allVehicles.map(v => v.fuel))].sort();
    const transmissions = [...new Set(allVehicles.map(v => v.transmission))].sort();

    const selectedMakes = getSelectedCheckboxes(fMakeContainer);
    const selectedTypes = getSelectedCheckboxes(fTypeContainer);
    const selectedFuels = getSelectedCheckboxes(fFuelContainer);
    const selectedTrans = getSelectedCheckboxes(fTransContainer);

    fillCheckboxList(fMakeContainer, makes, 'make', selectedMakes);
    fillCheckboxList(fTypeContainer, types, 'type', selectedTypes);
    fillCheckboxList(fFuelContainer, fuels, 'fuel', selectedFuels);
    fillCheckboxList(fTransContainer, transmissions, 'trans', selectedTrans);
  }

  function i18n_t(key) {
    return (window.i18n && window.i18n.t) ? window.i18n.t(key) : key.split('.').pop();
  }

  // ── Filter & Sort ─────────────────────────────────────────────────────────────
  function applyFiltersAndSort() {
    const selectedMakes = getSelectedCheckboxes(fMakeContainer);
    const selectedTypes = getSelectedCheckboxes(fTypeContainer);
    const selectedFuels = getSelectedCheckboxes(fFuelContainer);
    const selectedTrans = getSelectedCheckboxes(fTransContainer);

    const priceMin = fPriceMin && fPriceMin.value ? Number(fPriceMin.value) : 0;
    const priceMax = fPriceMax && fPriceMax.value ? Number(fPriceMax.value) : Infinity;
    const yearMin = fYearMin && fYearMin.value ? Number(fYearMin.value) : 0;
    const yearMax = fYearMax && fYearMax.value ? Number(fYearMax.value) : 9999;

    filtered = allVehicles.filter(v =>
      (selectedMakes.length === 0 || selectedMakes.includes(v.make)) &&
      (selectedTypes.length === 0 || selectedTypes.includes(v.vehicleType)) &&
      (selectedFuels.length === 0 || selectedFuels.includes(v.fuel)) &&
      (selectedTrans.length === 0 || selectedTrans.includes(v.transmission)) &&
      v.price >= priceMin && v.price <= priceMax &&
      v.year >= yearMin && v.year <= yearMax
    );

    // Sort
    const sortVal = sortEl ? sortEl.value : 'date_desc';
    filtered.sort((a, b) => {
      switch (sortVal) {
        case 'price_asc': return a.price - b.price;
        case 'price_desc': return b.price - a.price;
        case 'year_desc': return b.year - a.year;
        case 'year_asc': return a.year - b.year;
        case 'mileage_asc': return a.mileage - b.mileage;
        case 'mileage_desc': return b.mileage - a.mileage;
        case 'date_asc': return new Date(a.dateAdded) - new Date(b.dateAdded);
        case 'date_desc':
        default: return new Date(b.dateAdded) - new Date(a.dateAdded);
      }
    });

    renderList();
  }

  // ── Render the inventory list ─────────────────────────────────────────────────
  function renderList() {
    if (!listEl) return;

    // Update count
    if (countEl) {
      const n = filtered.length;
      const label = n === 1
        ? i18n_t('inventory.count_singular')
        : i18n_t('inventory.count_plural');
      countEl.innerHTML = `<span>${n}</span> ${label}`;
    }

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="inventory-empty">
        <div class="inventory-empty__icon">🔍</div>
        <p class="inventory-empty__text">${i18n_t('inventory.no_results')}</p>
      </div>`;
      return;
    }

    listEl.innerHTML = filtered.map(v => buildInventoryCard(v)).join('');

    // Init carousels
    listEl.querySelectorAll('.inventory-card__carousel').forEach(el => {
      if (window.utils) window.utils.initCarousel(el);
    });

    // Lazy load images
    if (window.utils) window.utils.lazyLoadImages();

    // Bind image clicks to navigate to vehicle detail page
    listEl.querySelectorAll('.inventory-card__carousel').forEach(el => {
      el.addEventListener('click', () => {
        const card = el.closest('[data-vehicle-id]');
        if (card) {
          const id = parseInt(card.getAttribute('data-vehicle-id'), 10);
          window.location.href = `../vehicle-detail.html?id=${id}`;
        }
      });
    });
  }

  // ── Build an inventory card HTML ──────────────────────────────────────────────
  function buildInventoryCard(v) {
    const lang = window.i18n ? window.i18n.getCurrentLang() : 'en';
    const price = window.utils ? window.utils.formatPrice(v.price) : `€${v.price}`;
    const mileage = window.utils ? window.utils.formatMileage(v.mileage) : `${v.mileage} km`;
    const isNew = window.utils ? window.utils.isNewVehicle(v.dateAdded) : false;

    const images = v.images && v.images.length ? v.images : [''];
    const imgSlides = images.map((src, i) => `
      <img
        data-src="${src}"
        src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 10'%3E%3C/svg%3E"
        alt="${v.make} ${v.model} - Image ${i + 1}"
        class="vehicle-card__img${i === 0 ? ' active' : ''}"
        loading="lazy"
      >`).join('');

    const dots = images.length > 1
      ? `<div class="carousel-dots">${images.map((_, i) => `<span class="carousel-dot${i === 0 ? ' active' : ''}"></span>`).join('')}</div>`
      : '';

    const carouselBtns = images.length > 1 ? `
      <button class="carousel-btn carousel-btn--prev" aria-label="Previous image">&#8249;</button>
      <button class="carousel-btn carousel-btn--next" aria-label="Next image">&#8250;</button>
    ` : '';

    const featuredBadge = v.featured
      ? `<div class="vehicle-card__badge"><span class="badge badge--accent"><i class="fas fa-star"></i> Featured</span></div>`
      : '';

    const newBadge = isNew
      ? `<span class="badge badge--success">New</span>`
      : '';

    const chips = [v.vehicleType, v.fuel, v.transmission].filter(Boolean).map(c =>
      `<span class="badge badge--primary">${c}</span>`
    ).join('');

    return `
      <article class="inventory-card" data-vehicle-id="${v.id}">
        <div class="inventory-card__carousel vehicle-card__carousel">
          ${imgSlides}
          ${featuredBadge}
          ${carouselBtns}
          ${dots}
        </div>
        <div class="inventory-card__body">
          <div>
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
              ${newBadge}
            </div>
            <h2 class="vehicle-card__make-model">${v.make} ${v.model}</h2>
          </div>
          <div class="vehicle-card__meta">
            <span class="vehicle-card__meta-item"><i class="fas fa-calendar"></i> ${v.year}</span>
            <span class="vehicle-card__meta-item"><i class="fas fa-road"></i> ${mileage}</span>
          </div>
          <div class="vehicle-card__price">${price}</div>
          <div class="vehicle-card__chips">${chips}</div>
          <div style="margin-top:auto;padding-top:var(--space-md);">
            <a
              href="../vehicle-detail.html?id=${v.id}"
              class="btn btn--primary w-full"
              aria-label="View details for ${v.make} ${v.model}"
              style="display:inline-block;text-align:center;width:100%;"
            >
              ${i18n_t('inventory.view_details')}
            </a>
          </div>
        </div>
      </article>`;
  }

  // ── Filter toggle (mobile) ────────────────────────────────────────────────────
  function initFilterToggle() {
    if (!filterToggle || !filterPanel) return;
    filterToggle.addEventListener('click', () => {
      const isOpen = filterPanel.classList.toggle('open');
      filterToggle.innerHTML = isOpen ? '<i class="fas fa-times"></i> Close Filters' : '<i class="fas fa-filter"></i> Filters';
    });
  }

  // ── Reset filters ─────────────────────────────────────────────────────────────
  function resetFilters() {
    [fMakeContainer, fTypeContainer, fFuelContainer, fTransContainer].forEach(container => {
      if (container) {
        container.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
      }
    });
    [fPriceMin, fPriceMax, fYearMin, fYearMax].forEach(el => { if (el) el.value = ''; });
    applyFiltersAndSort();
  }

  // ── Bind events ───────────────────────────────────────────────────────────────
  function bindEvents() {
    if (sortEl) sortEl.addEventListener('change', applyFiltersAndSort);
    [fPriceMin, fPriceMax, fYearMin, fYearMax].forEach(el => {
      if (el) el.addEventListener('input', applyFiltersAndSort);
    });
    if (resetBtn) resetBtn.addEventListener('click', resetFilters);
  }

  // ── Update on language change ─────────────────────────────────────────────────
  document.addEventListener('langChanged', (e) => {
    currentLang = e.detail.lang;
    populateFilterOptions();
    renderList();
  });

  // ── Init ──────────────────────────────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', () => {
    bindEvents();
    initFilterToggle();
    loadInventory();
  });

  // Expose for external use
  window.inventory = { loadInventory: () => allVehicles };
})();
