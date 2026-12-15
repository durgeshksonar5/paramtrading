/* ==========================================================================
   PARAM TEXTILE — Navigation, Sticky Header & Mobile Drawer
   ========================================================================== */

(function () {
  'use strict';

  function initNavigation() {
    const header = document.querySelector('.site-header');
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileClose = document.querySelector('.mobile-drawer__close');
    const submenuToggle = document.querySelector('.mobile-submenu-toggle');
    const submenu = document.getElementById('mobile-products-submenu');
    const dropdownItems = document.querySelectorAll('.nav-item--dropdown');

    // Sticky scroll state
    if (header) {
      const updateHeader = () => {
        if (window.scrollY > 36) {
          header.classList.add('is-scrolled');
        } else {
          header.classList.remove('is-scrolled');
        }
      };
      updateHeader();
      window.addEventListener('scroll', updateHeader, { passive: true });
    }

    // Desktop dropdown keyboard & click support
    dropdownItems.forEach((item) => {
      const btn = item.querySelector('.nav-dropdown-btn');
      if (!btn) return;

      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const isOpen = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(isOpen));
      });

      document.addEventListener('click', (e) => {
        if (!item.contains(e.target)) {
          item.classList.remove('is-open');
          btn.setAttribute('aria-expanded', 'false');
        }
      });
    });

    // Mobile drawer helpers
    const openDrawer = () => {
      if (!mobileDrawer) return;
      mobileDrawer.classList.add('is-open');
      mobileDrawer.setAttribute('aria-hidden', 'false');
      if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      if (window.paramLenis) window.paramLenis.stop();
      if (mobileClose) mobileClose.focus();
    };

    const closeDrawer = () => {
      if (!mobileDrawer) return;
      mobileDrawer.classList.remove('is-open');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      if (mobileToggle) {
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.focus();
      }
      document.body.style.overflow = '';
      if (window.paramLenis) window.paramLenis.start();
    };

    if (mobileToggle && mobileDrawer) {
      mobileToggle.addEventListener('click', openDrawer);
    }

    if (mobileClose) {
      mobileClose.addEventListener('click', closeDrawer);
    }

    if (mobileDrawer) {
      mobileDrawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          mobileDrawer.classList.remove('is-open');
          mobileDrawer.setAttribute('aria-hidden', 'true');
          if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
          if (window.paramLenis) window.paramLenis.start();
        });
      });
    }

    if (submenuToggle && submenu) {
      submenuToggle.addEventListener('click', () => {
        const isOpen = submenu.classList.toggle('is-open');
        submenuToggle.setAttribute('aria-expanded', String(isOpen));
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (mobileDrawer && mobileDrawer.classList.contains('is-open')) {
          closeDrawer();
        }
        dropdownItems.forEach((item) => {
          item.classList.remove('is-open');
          const btn = item.querySelector('.nav-dropdown-btn');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });
      }
    });
  }

  window.ParamNavigation = { init: initNavigation };
})();
