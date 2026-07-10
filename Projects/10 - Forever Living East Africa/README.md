# Forever Living Products — East Africa Distributor Site

A premium, responsive, production-ready storefront for an independent Forever
Living Products distributor serving East Africa (Kenya, Uganda, Tanzania,
Rwanda, Ethiopia, Zambia). Built with plain HTML, CSS and vanilla JavaScript
— no build step, no dependencies, deploy anywhere that serves static files
(GitHub Pages, Netlify, Vercel, or any web host).

## Pages

- `index.html` — Home, with a full-width hero slideshow, featured collections,
  Clean 9 and Sonya/Infinite spotlights, testimonials preview, FAQ preview.
- `weight-management.html` — Clean 9 (C9) & Fit 15
- `aloe-drinks.html` — Forever Aloe Vera Gel range
- `skincare.html` — Everyday Forever skincare
- `infinite-anti-aging.html` — Infinite by Forever
- `sonya-collection.html` — Sonya skincare & color cosmetics
- `wellness.html` — Nutritional supplements
- `about.html` — Distributor story & Forever Living heritage
- `testimonials.html` — Filterable customer story grid
- `contact.html` — Contact form + WhatsApp + service area + FAQ

## Folder structure

```
├── index.html, about.html, contact.html, ...   ← one file per page
├── assets/
│   ├── css/
│   │   ├── variables.css      ← brand colors, type scale, spacing tokens
│   │   ├── base.css           ← reset, typography, accessibility helpers
│   │   ├── layout.css         ← header, footer, nav, grid system
│   │   ├── components.css     ← buttons, cards, hero, cart drawer, forms
│   │   └── animations.css     ← scroll reveal, motion (respects reduced-motion)
│   ├── js/
│   │   ├── data.js            ← SINGLE SOURCE OF TRUTH: business info, nav,
│   │   │                          product catalogue, testimonials, FAQs
│   │   ├── templates.js       ← reusable markup generators (product card,
│   │   │                          testimonial card, FAQ item, collection tile)
│   │   ├── layout.js          ← renders header/footer/mobile nav into every page
│   │   ├── slideshow.js       ← accessible hero slideshow
│   │   ├── reveal.js          ← scroll-reveal animations
│   │   ├── faq.js             ← accordion behaviour
│   │   ├── cart.js            ← cart drawer + WhatsApp checkout
│   │   ├── contact-form.js    ← contact form validation + WhatsApp handoff
│   │   ├── image-fallback.js  ← graceful placeholder when a photo is missing
│   │   └── pages/              ← one small script per page for page-specific
│   │                              dynamic content (home, category listing,
│   │                              testimonials filter)
│   └── images/                 ← put your product photos here (see below)
```

## 1. Before you do anything: update `assets/js/data.js`

This file drives every page. Update it once and the whole site follows:

- `SITE` — your name, WhatsApp number, phone, email, social links, service area.
- `NAV_LINKS` — site navigation (already matches the pages above).
- `PRODUCTS` — the full catalogue, grouped by category. **Prices are
  placeholders** — update them to your current FLP East Africa price list.
- `COLLECTIONS` — the 6 category tiles on the Home page.
- `TESTIMONIALS` — sample reviews. Replace with real customer feedback (get
  permission before using full names/photos; initials + city is a safe default).
- `FAQS` — shown on Home and Contact.

## 2. Add your product photography

No images have been placed yet — every product/hero image shows a clean
placeholder with the product name until a real photo exists at its expected
path. See **`assets/images/README.md`** for the exact filename each product
and hero slide expects. Drop files in with matching names and they appear
automatically — no HTML/CSS/JS edits required.

**Do not recolor, desaturate or filter product photos** — keep Forever
Living's official packaging colors exactly as they are.

## 3. Run it locally

No build tools or server required — every asset path is relative, so you can
open `index.html` directly in a browser. For a closer-to-production feel
(and to catch any path issues early), serve it locally instead:

```bash
# from this folder
npx serve .
# or
python3 -m http.server 5500
```

## How ordering works

This is an independent distributor site without a payment gateway, so
"checkout" is a cart drawer that builds a plain-text order summary and opens
it in WhatsApp (`wa.me`) addressed to the number in `SITE.whatsappNumber`.
The distributor confirms stock, pricing (M-Pesa/mobile money) and delivery
directly with the customer. This mirrors how most Forever Living East Africa
distributors actually transact.

## Accessibility & performance notes

- Skip-to-content link, visible focus states, `aria-` attributes on nav/cart/
  accordion, and full keyboard support on the slideshow, mobile nav and cart.
- Respects `prefers-reduced-motion` (disables slideshow autoplay and scroll
  animations).
- Images are lazy-loaded by default; only the active hero slide's imagery
  needs to load eagerly.
- Fonts load from Google Fonts with `preconnect`; everything else is local,
  dependency-free vanilla JS/CSS.

## Customizing the brand

All brand colors, type and spacing live in `assets/css/variables.css` as CSS
custom properties (`--fl-green-*`, `--fl-gold-*`, `--font-display`, etc.) — the
palette matches Forever Living's official green/gold/white identity. Change a
value once and it updates across every page and component.
