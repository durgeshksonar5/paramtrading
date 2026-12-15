/* ==========================================================================
   PARAM TEXTILE — Main Application Bootstrap
   ========================================================================== */

(function () {
  'use strict';

  // Configure your production form backend endpoint here (e.g., Formspree, Web3Forms, or custom API).
  // Leave empty until credentials are configured so forms never display a false submission success message.
  window.PARAM_CONFIG = {
    formEndpoint: ''
  };

  document.addEventListener('DOMContentLoaded', () => {
    // Initialize UI Icons if Lucide is loaded
    if (typeof window.lucide !== 'undefined') {
      window.lucide.createIcons();
    }

    // Initialize Navigation & Mobile Drawer
    if (window.ParamNavigation) {
      window.ParamNavigation.init();
    }

    // Initialize Product Catalogues, Filters & Modals
    if (window.ParamCatalogue) {
      window.ParamCatalogue.init();
    }

    // Initialize Forms & Validation
    if (window.ParamForms) {
      window.ParamForms.init();
    }

    // Initialize Lenis Smooth Scroll
    if (window.ParamSmoothScroll) {
      window.ParamSmoothScroll.init();
    }

    // Initialize GSAP Animations
    if (window.ParamAnimations) {
      window.ParamAnimations.init();
    }

    // Initialize white bed linen split-block thumbnail switchers
    document.querySelectorAll('[data-linen-gallery]').forEach((gallery) => {
      const mainImg = gallery.querySelector('[data-gallery-main]');
      const captionEl = gallery.querySelector('[data-gallery-caption]');
      const thumbs = gallery.querySelectorAll('[data-gallery-thumb]');
      if (!mainImg || !thumbs.length) return;

      thumbs.forEach((btn) => {
        btn.addEventListener('click', () => {
          thumbs.forEach((t) => t.classList.remove('is-active'));
          btn.classList.add('is-active');
          const nextSrc = btn.getAttribute('data-src');
          const nextAlt = btn.getAttribute('data-alt');
          if (nextSrc) mainImg.src = nextSrc;
          if (nextAlt) mainImg.alt = nextAlt;
          if (captionEl && nextAlt) captionEl.textContent = nextAlt;
        });
      });
    });

    // Update dynamic copyright year
    document.querySelectorAll('[data-current-year]').forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });
  });
})();
