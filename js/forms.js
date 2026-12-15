/* ==========================================================================
   PARAM TEXTILE — Enquiry Forms Validation & Backend Integration Handler
   STRICT RULE: Never show a fake success message without a real backend response.
   Configure your form endpoint in js/main.js -> window.PARAM_CONFIG.formEndpoint.
   ========================================================================== */

(function () {
  'use strict';

  function initForms() {
    const forms = document.querySelectorAll('[data-enquiry-form]');
    if (!forms.length) return;

    applyUrlPrefill(forms);

    forms.forEach((form) => {
      const statusBox = form.querySelector('.form-status');
      const submitBtn = form.querySelector('[type="submit"]');
      const defaultBtnText = submitBtn ? submitBtn.innerHTML : 'Submit';

      // Dynamic collection -> category sync (used on Bulk & Export / General forms)
      const colSelect = form.querySelector('[name="product_collection"]');
      const catSelect = form.querySelector('[name="product_category"]');
      if (colSelect && catSelect && catSelect.dataset.dynamicCategories === 'true') {
        colSelect.addEventListener('change', () => updateCategoryOptions(colSelect.value, catSelect));
      }

      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        clearStatus(statusBox);

        // Honeypot spam check
        const hp = form.querySelector('.form-honeypot');
        if (hp && hp.value.trim() !== '') {
          return;
        }

        if (!validateForm(form)) {
          showStatus(
            statusBox,
            'error',
            'Please review and complete all required fields highlighted above.'
          );
          return;
        }

        const endpoint =
          (form.getAttribute('data-endpoint') || '').trim() ||
          (window.PARAM_CONFIG && window.PARAM_CONFIG.formEndpoint
            ? window.PARAM_CONFIG.formEndpoint.trim()
            : '');

        const formData = new FormData(form);
        const payload = {};
        formData.forEach((value, key) => {
          if (key !== 'website_url') payload[key] = String(value).trim();
        });

        // If no backend endpoint is configured yet, do NOT fake submission success
        if (!endpoint || endpoint.includes('YOUR_FORM_ENDPOINT')) {
          const mailtoUrl = buildMailtoFallback(form.getAttribute('data-form-title') || 'Business Enquiry', payload);
          showStatus(
            statusBox,
            'info',
            `<strong>Form endpoint configuration pending:</strong> Your enquiry details have been validated, but an automated backend form service has not yet been connected. To send this enquiry right away, <a href="${mailtoUrl}" style="text-decoration: underline; font-weight: 600;">click here to open it in your email client (pparam.exim.trade@gmail.com)</a> or call +91 9689609116.`
          );
          return;
        }

        // Loading state
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = '<span class="spinner" aria-hidden="true"></span> Sending Enquiry...';
        }

        try {
          const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json'
            },
            body: JSON.stringify(payload)
          });

          if (!response.ok) {
            throw new Error(`Submission failed with status ${response.status}`);
          }

          form.reset();
          showStatus(
            statusBox,
            'success',
            'Thank you. Your enquiry has been submitted to PARAM Textile (PARAM Trading Enterprise). Our team will review your requirements and respond shortly.'
          );
        } catch (err) {
          const mailtoUrl = buildMailtoFallback(form.getAttribute('data-form-title') || 'Business Enquiry', payload);
          showStatus(
            statusBox,
            'error',
            `We could not submit your enquiry automatically at this moment. Please <a href="${mailtoUrl}" style="text-decoration: underline; font-weight: 600;">send your enquiry directly via email</a> to pparam.exim.trade@gmail.com or contact +91 9689609116.`
          );
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = defaultBtnText;
          }
        }
      });

      // Clear individual error state on input
      form.querySelectorAll('.form-control').forEach((input) => {
        input.addEventListener('input', () => {
          input.classList.remove('is-invalid');
          const errEl = input.closest('.form-group')?.querySelector('.form-error');
          if (errEl) errEl.textContent = '';
        });
      });
    });
  }

  function validateForm(form) {
    let valid = true;
    const fields = form.querySelectorAll('.form-control');

    fields.forEach((field) => {
      const group = field.closest('.form-group');
      const errEl = group ? group.querySelector('.form-error') : null;
      const value = field.value.trim();
      let errorMsg = '';

      if (field.hasAttribute('required') && !value) {
        errorMsg = 'This field is required.';
      } else if (value && field.type === 'email') {
        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailRe.test(value)) {
          errorMsg = 'Please enter a valid email address.';
        }
      } else if (value && field.type === 'tel') {
        const digits = value.replace(/[^\d]/g, '');
        if (digits.length < 7 || digits.length > 16) {
          errorMsg = 'Please enter a valid phone number (7–16 digits).';
        }
      }

      if (errorMsg) {
        valid = false;
        field.classList.add('is-invalid');
        field.setAttribute('aria-invalid', 'true');
        if (errEl) errEl.textContent = errorMsg;
      } else {
        field.classList.remove('is-invalid');
        field.removeAttribute('aria-invalid');
        if (errEl) errEl.textContent = '';
      }
    });

    return valid;
  }

  function updateCategoryOptions(collection, catSelect) {
    const terryCats = [
      'Bath Towels',
      'Hand Towels',
      'Face Towels',
      'Bath Sheets',
      'Kids Towels',
      'Hotel Towels'
    ];
    const linenCats = ['White Bed Covers', 'White Cushion Covers', 'Dual Sets'];
    let options = [];

    if (collection === 'Terry Towels') {
      options = terryCats;
    } else if (collection === 'White Linen') {
      options = linenCats;
    } else {
      options = [...terryCats, ...linenCats];
    }

    const prev = catSelect.value;
    catSelect.innerHTML =
      '<option value="">Select product category</option>' +
      options.map((o) => `<option value="${o}">${o}</option>`).join('') +
      '<option value="Multiple / Custom Requirement">Multiple / Custom Requirement</option>';

    if (options.includes(prev)) {
      catSelect.value = prev;
    }
  }

  function applyUrlPrefill(forms) {
    const params = new URLSearchParams(window.location.search);
    if (!params.toString()) return;

    const collection = params.get('collection');
    const product = params.get('product') || params.get('category');
    const gsm = params.get('gsm');
    const color = params.get('color');

    forms.forEach((form) => {
      const colField = form.querySelector('[name="product_collection"]');
      const catField = form.querySelector('[name="product_category"]');
      const gsmField = form.querySelector('[name="required_gsm"]');
      const colorField = form.querySelector('[name="color_preference"]');

      if (colField && collection) {
        colField.value = collection;
        colField.dispatchEvent(new Event('change'));
      }
      if (catField && product) {
        const hasOpt = Array.from(catField.options).some((opt) => opt.value === product);
        if (!hasOpt) {
          const opt = document.createElement('option');
          opt.value = product;
          opt.textContent = product;
          catField.appendChild(opt);
        }
        catField.value = product;
      }
      if (gsmField && gsm) {
        gsmField.value = gsm;
      }
      if (colorField && color) {
        colorField.value = color;
      }
    });
  }

  function buildMailtoFallback(title, payload) {
    const email = 'pparam.exim.trade@gmail.com';
    const subject = encodeURIComponent(`PARAM Textile — ${title}`);
    const lines = Object.entries(payload)
      .filter(([, v]) => v !== '')
      .map(([k, v]) => `${k.replace(/_/g, ' ').toUpperCase()}: ${v}`);
    const body = encodeURIComponent(lines.join('\n'));
    return `mailto:${email}?subject=${subject}&body=${body}`;
  }

  function showStatus(box, type, html) {
    if (!box) return;
    box.className = `form-status is-visible form-status--${type}`;
    box.innerHTML = html;
    box.setAttribute('role', 'status');
  }

  function clearStatus(box) {
    if (!box) return;
    box.className = 'form-status';
    box.innerHTML = '';
  }

  window.ParamForms = { init: initForms };
})();
