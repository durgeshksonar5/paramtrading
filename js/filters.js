/* ==========================================================================
   PARAM TEXTILE — Product Catalogue Rendering, Filtering & Modal Details
   Supports Terry Towels and White Linen catalogues cleanly.
   ========================================================================== */

(function () {
  'use strict';

  function initCatalogue() {
    const terryContainer = document.getElementById('terry-catalogue-grid');
    const linenContainer = document.getElementById('linen-catalogue-grid');

    if (terryContainer && window.PARAM_DATA) {
      initTerryCatalogue(terryContainer);
    }

    if (linenContainer && window.PARAM_DATA) {
      initWhiteLinenCatalogue(linenContainer);
    }

    initProductModal();
  }

  function initTerryCatalogue(gridEl) {
    const products = window.PARAM_DATA.terryProducts || [];
    const countEl = document.getElementById('terry-filter-count');
    const resetBtn = document.getElementById('terry-filter-reset');
    const mobileFilterBtn = document.getElementById('terry-filter-toggle');
    const filterControls = document.getElementById('terry-filter-controls');

    const filters = {
      category: document.getElementById('filter-terry-category'),
      construction: document.getElementById('filter-terry-construction'),
      material: document.getElementById('filter-terry-material'),
      gsm: document.getElementById('filter-terry-gsm'),
      size: document.getElementById('filter-terry-size'),
      color: document.getElementById('filter-terry-color')
    };

    if (mobileFilterBtn && filterControls) {
      mobileFilterBtn.addEventListener('click', () => {
        const isOpen = filterControls.classList.toggle('is-open');
        mobileFilterBtn.setAttribute('aria-expanded', String(isOpen));
      });
    }

    function applyFilters() {
      const val = {
        category: filters.category ? filters.category.value : 'all',
        construction: filters.construction ? filters.construction.value : 'all',
        material: filters.material ? filters.material.value : 'all',
        gsm: filters.gsm ? filters.gsm.value : 'all',
        size: filters.size ? filters.size.value : 'all',
        color: filters.color ? filters.color.value : 'all'
      };

      const filtered = products.filter((item) => {
        if (val.category !== 'all' && item.category !== val.category) return false;
        if (val.construction !== 'all' && item.construction !== val.construction) return false;
        if (val.material !== 'all' && !item.material.toLowerCase().includes(val.material.toLowerCase())) return false;
        if (val.gsm !== 'all' && item.gsmRange !== val.gsm) return false;
        if (val.size !== 'all' && !item.sizes.some((s) => s === val.size)) return false;
        if (val.color !== 'all' && !item.colors.some((c) => c === val.color)) return false;
        return true;
      });

      renderTerryCards(gridEl, filtered);

      if (countEl) {
        countEl.textContent = `Showing ${filtered.length} of ${products.length} terry towel categories`;
      }

      if (window.ParamAnimations) {
        window.ParamAnimations.refresh();
      }
    }

    Object.values(filters).forEach((sel) => {
      if (sel) sel.addEventListener('change', applyFilters);
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        Object.values(filters).forEach((sel) => {
          if (sel) sel.value = 'all';
        });
        applyFilters();
      });
    }

    // Allow clicking GSM reference pills or colour swatches to prefill enquiry / filter
    document.querySelectorAll('[data-gsm-select]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-gsm-select]').forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        const gsmVal = btn.getAttribute('data-gsm-select');
        const enquiryGsm = document.getElementById('terry-gsm');
        if (enquiryGsm && gsmVal) {
          enquiryGsm.value = gsmVal;
        }
      });
    });

    document.querySelectorAll('[data-color-select]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-color-select]').forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        const colorVal = btn.getAttribute('data-color-select');
        const enquiryColor = document.getElementById('terry-color');
        if (enquiryColor && colorVal) {
          enquiryColor.value = colorVal;
        }
      });
    });

    applyFilters();
  }

  function renderTerryCards(container, items) {
    if (!items.length) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>No matching reference categories</h3>
          <p style="margin: 0.75rem auto 1.25rem;">Try clearing one or more filters, or submit a custom requirement in the enquiry form below.</p>
          <button type="button" class="btn btn--outline btn--sm" id="terry-empty-reset">Reset Filters</button>
        </div>
      `;
      const btn = document.getElementById('terry-empty-reset');
      if (btn) {
        btn.addEventListener('click', () => {
          const resetBtn = document.getElementById('terry-filter-reset');
          if (resetBtn) resetBtn.click();
        });
      }
      return;
    }

    container.innerHTML = items
      .map(
        (item) => `
      <article class="product-card card-hover" data-product-id="${escapeHtml(item.id)}">
        <div class="product-card__media media-frame media-frame--4x3">
          <picture>
            <source srcset="${escapeHtml(item.image)}" type="image/webp">
            <img src="${escapeHtml(item.fallbackImage)}" alt="${escapeHtml(item.name)} — PARAM Textile Terry Towels" width="960" height="720" loading="lazy">
          </picture>
          <span class="product-card__badge">${escapeHtml(item.category)}</span>
        </div>
        <div class="product-card__body">
          <h3 class="product-card__title">${escapeHtml(item.name)}</h3>
          <p class="product-card__desc">${escapeHtml(item.shortDesc)}</p>
          <div class="product-card__specs">
            <div>
              <span class="spec-mini__label">Construction</span>
              <span class="spec-mini__val">${escapeHtml(item.construction)}</span>
            </div>
            <div>
              <span class="spec-mini__label">GSM (Reference)</span>
              <span class="spec-mini__val">${escapeHtml(item.gsmRange)}</span>
            </div>
            <div>
              <span class="spec-mini__label">Material Option</span>
              <span class="spec-mini__val">${escapeHtml(item.material)}</span>
            </div>
            <div>
              <span class="spec-mini__label">Reference Sizes</span>
              <span class="spec-mini__val">${escapeHtml(item.sizes.slice(0, 2).join(', '))}</span>
            </div>
          </div>
          <div class="product-card__actions">
            <button type="button" class="btn btn--outline btn--sm js-view-details" data-collection="terry" data-id="${escapeHtml(item.id)}">View Details</button>
            <button type="button" class="btn btn--primary btn--sm js-enquire-product" data-collection="Terry Towels" data-category="${escapeHtml(item.category)}" data-gsm="${escapeHtml(item.gsmRange)}">Enquire Now</button>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    bindCardActions(container);
  }

  function initWhiteLinenCatalogue(gridEl) {
    const products = window.PARAM_DATA.whiteLinenProducts || [];
    const catSelect = document.getElementById('filter-linen-category');
    const countEl = document.getElementById('linen-filter-count');
    const resetBtn = document.getElementById('linen-filter-reset');

    function applyLinenFilter() {
      const cat = catSelect ? catSelect.value : 'all';
      const filtered = products.filter((item) => cat === 'all' || item.category === cat);

      gridEl.innerHTML = filtered
        .map(
          (item) => `
        <article class="product-card card-hover" data-product-id="${escapeHtml(item.id)}">
          <div class="product-card__media media-frame media-frame--4x3">
            <picture>
              <source srcset="${escapeHtml(item.image)}" type="image/webp">
              <img src="${escapeHtml(item.fallbackImage)}" alt="${escapeHtml(item.name)} — PARAM Textile White Linen" width="960" height="720" loading="lazy">
            </picture>
            <span class="product-card__badge">White Linen</span>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${escapeHtml(item.name)}</h3>
            <p class="product-card__desc">${escapeHtml(item.shortDesc)}</p>
            <div class="product-card__specs">
              <div>
                <span class="spec-mini__label">Colour</span>
                <span class="spec-mini__val">${escapeHtml(item.colour)}</span>
              </div>
              <div>
                <span class="spec-mini__label">Material</span>
                <span class="spec-mini__val">${escapeHtml(item.material)}</span>
              </div>
              <div>
                <span class="spec-mini__label">Dimensions</span>
                <span class="spec-mini__val">${escapeHtml(item.sizes)}</span>
              </div>
              <div>
                <span class="spec-mini__label">Specifications</span>
                <span class="spec-mini__val">Confirmed on Enquiry</span>
              </div>
            </div>
            <div class="product-card__actions">
              <button type="button" class="btn btn--outline btn--sm js-view-details" data-collection="linen" data-id="${escapeHtml(item.id)}">View Details</button>
              <button type="button" class="btn btn--primary btn--sm js-enquire-product" data-collection="White Linen" data-category="${escapeHtml(item.category)}">Enquire Now</button>
            </div>
          </div>
        </article>
      `
        )
        .join('');

      if (countEl) {
        countEl.textContent = `Showing ${filtered.length} of ${products.length} White Linen categories`;
      }

      bindCardActions(gridEl);

      if (window.ParamAnimations) {
        window.ParamAnimations.refresh();
      }
    }

    if (catSelect) catSelect.addEventListener('change', applyLinenFilter);
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (catSelect) catSelect.value = 'all';
        applyLinenFilter();
      });
    }

    applyLinenFilter();
  }

  function bindCardActions(scopeEl) {
    scopeEl.querySelectorAll('.js-view-details').forEach((btn) => {
      btn.addEventListener('click', () => {
        const col = btn.getAttribute('data-collection');
        const id = btn.getAttribute('data-id');
        openProductModal(col, id);
      });
    });

    scopeEl.querySelectorAll('.js-enquire-product').forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-category') || '';
        const collection = btn.getAttribute('data-collection') || '';
        const gsm = btn.getAttribute('data-gsm') || '';
        prefillAndScrollToForm({ collection, category, gsm });
      });
    });
  }

  function prefillAndScrollToForm({ collection, category, gsm }) {
    const form = document.querySelector('[data-enquiry-form]');
    if (!form) return;

    const categoryField = form.querySelector('[name="product_category"]');
    const collectionField = form.querySelector('[name="product_collection"]');
    const gsmField = form.querySelector('[name="required_gsm"]');

    if (collectionField && collection) {
      collectionField.value = collection;
      collectionField.dispatchEvent(new Event('change'));
    }
    if (categoryField && category) {
      categoryField.value = category;
    }
    if (gsmField && gsm) {
      gsmField.value = gsm;
    }

    if (window.paramLenis) {
      window.paramLenis.scrollTo(form, { offset: -110 });
    } else {
      const top = form.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top, behavior: 'smooth' });
    }

    const firstInput = form.querySelector('input:not([type="hidden"]):not(.form-honeypot)');
    if (firstInput) {
      setTimeout(() => firstInput.focus({ preventScroll: true }), 450);
    }
  }

  function initProductModal() {
    const modal = document.getElementById('product-detail-modal');
    if (!modal) return;

    const closeBtns = modal.querySelectorAll('[data-modal-close]');
    closeBtns.forEach((btn) => {
      btn.addEventListener('click', closeProductModal);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeProductModal();
      }
    });
  }

  function openProductModal(collectionType, id) {
    const modal = document.getElementById('product-detail-modal');
    if (!modal || !window.PARAM_DATA) return;

    const list =
      collectionType === 'linen'
        ? window.PARAM_DATA.whiteLinenProducts
        : window.PARAM_DATA.terryProducts;
    const item = list.find((p) => p.id === id);
    if (!item) return;

    const bodyEl = modal.querySelector('#modal-product-body');
    const isTerry = collectionType !== 'linen';

    const specRows = isTerry
      ? `
        <tr><th>Category</th><td>${escapeHtml(item.category)}</td></tr>
        <tr><th>Construction Type</th><td>${escapeHtml(item.construction)}</td></tr>
        <tr><th>Material Options</th><td>${escapeHtml(item.material)}</td></tr>
        <tr><th>Reference GSM</th><td>${escapeHtml(item.gsmLabel)}</td></tr>
        <tr><th>Reference Sizes</th><td>${escapeHtml(item.sizes.join(' | '))}</td></tr>
        <tr><th>Yarn Count Options</th><td>${escapeHtml(item.yarnCounts)}</td></tr>
        <tr><th>Reference Colours</th><td>${escapeHtml(item.colors.join(', '))}</td></tr>
        <tr><th>Finishing Options</th><td>${escapeHtml(item.finishing)}</td></tr>
      `
      : `
        <tr><th>Category</th><td>${escapeHtml(item.category)}</td></tr>
        <tr><th>Colour</th><td>${escapeHtml(item.colour)}</td></tr>
        <tr><th>Fabric Composition / Material</th><td>${escapeHtml(item.material)}</td></tr>
        <tr><th>Weave Type</th><td>${escapeHtml(item.weaveType)}</td></tr>
        <tr><th>Thread Count</th><td>${escapeHtml(item.threadCount)}</td></tr>
        <tr><th>Available Sizes</th><td>${escapeHtml(item.sizes)}</td></tr>
        <tr><th>Fabric Finish</th><td>${escapeHtml(item.finish)}</td></tr>
        <tr><th>Packaging</th><td>${escapeHtml(item.packaging)}</td></tr>
      `;

    const thumbsHtml = (item.gallery || [item.image])
      .map(
        (imgSrc, idx) => `
      <button type="button" class="modal__thumb ${idx === 0 ? 'is-active' : ''}" data-gallery-src="${escapeHtml(imgSrc)}" aria-label="View product image ${idx + 1}">
        <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(item.name)} view ${idx + 1}" width="320" height="240">
      </button>
    `
      )
      .join('');

    bodyEl.innerHTML = `
      <div class="modal__grid">
        <div>
          <div class="media-frame media-frame--4x3">
            <img id="modal-main-image" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" width="960" height="720">
          </div>
          <div class="modal__thumbs">${thumbsHtml}</div>
        </div>
        <div>
          <span class="eyebrow">${isTerry ? 'Terry Towels Collection' : 'White Linen Collection'}</span>
          <h2 id="modal-product-title" style="font-size: var(--text-h3); margin-bottom: 0.75rem;">${escapeHtml(item.name)}</h2>
          <p style="margin-bottom: 1.25rem;">${escapeHtml(item.shortDesc)}</p>
          <div class="spec-table-wrap">
            <table class="spec-table" style="min-width: 100%;">
              <tbody>${specRows}</tbody>
            </table>
          </div>
          <div class="spec-note">${escapeHtml(item.notes)}</div>
          <div class="btn-group" style="margin-top: 1.5rem;">
            <button type="button" class="btn btn--primary" id="modal-enquire-btn">Enquire About ${escapeHtml(item.category)}</button>
            <button type="button" class="btn btn--outline" data-modal-close>Close</button>
          </div>
        </div>
      </div>
    `;

    bodyEl.querySelectorAll('.modal__thumb').forEach((thumb) => {
      thumb.addEventListener('click', () => {
        bodyEl.querySelectorAll('.modal__thumb').forEach((t) => t.classList.remove('is-active'));
        thumb.classList.add('is-active');
        const mainImg = document.getElementById('modal-main-image');
        if (mainImg) mainImg.src = thumb.getAttribute('data-gallery-src');
      });
    });

    bodyEl.querySelectorAll('[data-modal-close]').forEach((b) => {
      b.addEventListener('click', closeProductModal);
    });

    const enquireBtn = document.getElementById('modal-enquire-btn');
    if (enquireBtn) {
      enquireBtn.addEventListener('click', () => {
        closeProductModal();
        prefillAndScrollToForm({
          collection: isTerry ? 'Terry Towels' : 'White Linen',
          category: item.category,
          gsm: item.gsmRange || ''
        });
      });
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (window.paramLenis) window.paramLenis.stop();
  }

  function closeProductModal() {
    const modal = document.getElementById('product-detail-modal');
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (window.paramLenis) window.paramLenis.start();
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  window.ParamCatalogue = {
    init: initCatalogue,
    prefillAndScrollToForm: prefillAndScrollToForm
  };
})();
