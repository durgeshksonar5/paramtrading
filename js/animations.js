/* ==========================================================================
   PARAM TEXTILE — GSAP & ScrollTrigger Editorial Animations
   Uses gsap.matchMedia(), respects prefers-reduced-motion, never hides content.
   ========================================================================== */

(function () {
  'use strict';

  let initialized = false;
  let mm = null;

  function initAnimations() {
    if (initialized) return;
    initialized = true;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof window.gsap === 'undefined') {
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    if (ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    }

    mm = gsap.matchMedia();

    // Hero text & media reveal (runs immediately above the fold)
    const heroEls = document.querySelectorAll('.hero .js-hero-reveal');
    const heroMedia = document.querySelector('.hero__media img');

    if (heroEls.length) {
      gsap.from(heroEls, {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.11,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
    }

    if (heroMedia) {
      gsap.from(heroMedia, {
        scale: 1.07,
        duration: 1.35,
        ease: 'power2.out',
        clearProps: 'transform'
      });
    }

    // Inner page hero reveal
    const pageHeroEls = document.querySelectorAll('.page-hero .js-reveal');
    if (pageHeroEls.length) {
      gsap.from(pageHeroEls, {
        y: 20,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
    }

    if (!ScrollTrigger) return;

    // Desktop & Tablet subtle scroll choreography
    mm.add('(min-width: 768px)', () => {
      // Section reveal items
      gsap.utils.toArray('.js-reveal:not(.page-hero .js-reveal)').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.78,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true
          }
        });
      });

      // Staggered card grids (batch per row for tall multi-row grids)
      gsap.utils.toArray('.js-stagger-grid').forEach((grid) => {
        const items = grid.querySelectorAll('.js-stagger-item');
        if (!items.length) return;
        if (items.length > 6) {
          ScrollTrigger.batch(items, {
            start: 'top 94%',
            once: true,
            onEnter: (batch) => {
              gsap.from(batch, {
                y: 20,
                opacity: 0,
                duration: 0.52,
                stagger: 0.05,
                ease: 'power2.out',
                clearProps: 'transform,opacity'
              });
            }
          });
        } else {
          gsap.from(items, {
            y: 24,
            opacity: 0,
            duration: 0.65,
            stagger: 0.07,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: grid,
              start: 'top 86%',
              once: true
            }
          });
        }
      });

      // Subtle image clip-path reveal
      gsap.utils.toArray('.js-clip-reveal').forEach((frame) => {
        gsap.from(frame, {
          clipPath: 'inset(0 0 12% 0)',
          opacity: 0.4,
          duration: 0.9,
          ease: 'power2.out',
          clearProps: 'clipPath,opacity',
          scrollTrigger: {
            trigger: frame,
            start: 'top 86%',
            once: true
          }
        });
      });

      // Subtle hero parallax on desktop
      if (heroMedia) {
        gsap.to(heroMedia, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      }
    });

    // Lighter mobile scroll animations (no parallax, short travel)
    mm.add('(max-width: 767px)', () => {
      gsap.utils.toArray('.js-reveal:not(.page-hero .js-reveal)').forEach((el) => {
        gsap.from(el, {
          y: 16,
          opacity: 0,
          duration: 0.55,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true
          }
        });
      });
    });

    // Footer subtle reveal
    const footer = document.querySelector('.site-footer');
    if (footer) {
      gsap.from('.footer-grid > *', {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: footer,
          start: 'top 92%',
          once: true
        }
      });
    }
  }

  function refresh() {
    if (typeof window.ScrollTrigger !== 'undefined') {
      window.ScrollTrigger.refresh();
    }
  }

  window.ParamAnimations = {
    init: initAnimations,
    refresh: refresh
  };
})();
