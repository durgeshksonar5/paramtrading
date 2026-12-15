# PARAM Textile — B2B Textile Catalogue & Enquiry Website

Introduced by **PARAM Trading Enterprise** (*We empower Indian trust globally*).

## Overview

Multi-page, responsive static B2B textile website built with semantic HTML5, modular CSS3, and vanilla JavaScript. Designed strictly around PARAM Textile's two core collections:

1. **Terry Towels** (`terry-towels.html`): Bath Towels, Hand Towels, Face Towels, Bath Sheets, Kids Towels, and Hotel Towels, with interactive filtering, reference specifications (construction types, material options, GSM reference ranges, standard reference dimensions, yarn counts, colour swatches, finishing options, and illustrative export spec panel), and product enquiry prefill.
2. **White Linen** (`white-linen.html`): White Bed Covers, White Cushion Covers, and Dual Sets (preserving the exact "Dual Sets" name and using "Enquire for Specifications" wherever specifications await owner confirmation).

## Project Structure

- `index.html`, `about.html`, `products.html`, `terry-towels.html`, `white-linen.html`, `quality-specifications.html`, `bulk-export.html`, `contact.html`, `privacy-policy.html`, `terms.html`, `404.html`
- `css/`: `style.css`, `components.css`, `animations.css`, `responsive.css`
- `js/`: `products.js` (central editable product catalogue data), `navigation.js`, `smooth-scroll.js`, `animations.js`, `filters.js`, `forms.js`, `main.js`
- `assets/`: `images/` (`logo/`, `hero/`, `terry-towels/`, `white-linen/`, `about/`, `general/`), `icons/favicon.svg`
- `robots.txt`, `sitemap.xml`, `.htaccess`

## Local Preview

Serve the directory over HTTP using Python or Node:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080/` in a browser.

## Required Pre-Launch Configuration

1. **Form Backend Integration (`js/main.js`)**:
   - Set `window.PARAM_CONFIG.formEndpoint` in `js/main.js` to your active form backend endpoint (e.g., Formspree, Web3Forms, or custom server endpoint).
   - Until configured, enquiry forms validate inputs honestly, display an informational notice instead of a fake success message, and provide a pre-filled `mailto:pparam.exim.trade@gmail.com` fallback.
2. **Photography Replacement (`assets/images/`)**:
   - Current product photographs are temporary high-resolution stock placeholders stored locally in WebP/JPG format. Replace them with verified PARAM Textile product images when provided by the business owner, keeping filenames or updating `js/products.js` and HTML `<picture>` tags.
3. **Unconfirmed Business & Product Details**:
   - Confirm White Linen specifications (fabric composition, weave type, thread count, dimensions, finish, packaging, and exact Dual Sets contents) before publishing fixed values.
   - Add street/office address and WhatsApp links in `contact.html` only after confirming the physical address and verifying that `+91 9689609116` is WhatsApp-enabled.
   - Review `privacy-policy.html` and `terms.html` against final operational and legal practices prior to launch.
4. **Hosting & Canonical Redirects**:
   - Verify HTTPS SSL on `www.pparam.com` before uncommenting the HTTPS/www redirect rule in `.htaccess` (or configure equivalent rules on Netlify/Vercel).
