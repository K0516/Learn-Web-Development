# Header / Banner Images

Large, full-width photography for the home hero slideshow and each page's
banner. All are referenced by path, so you replace them by simply dropping a
file in with the matching name — no code changes.

**Recommended size:** ~2000 × 1000px (2:1), landscape, JPG or WebP, optimised
(< ~400 KB). Text overlays are added by the site as live HTML, so ideally
supply photography with the key subject to one side and open space on the
other for text. (If your image already has text baked in, you can hide a
slide's overlay — see the note at the bottom.)

## Save your uploaded slides to these exact paths

| Save this uploaded slide | To this file | Used for |
|---|---|---|
| "Nourish. Hydrate. Feel Alive." — 4 aloe drink bottles | `hero-aloe-drinks.jpg` | Home hero (gold) + Aloe Drinks page |
| "Look Better. Feel Better." — C9 + F15 boxes | `hero-weight-management.jpg` | Home hero (purple) |
| "Nature's Power. Pure Results." — Aloe Vera Gel | `hero-aloe-vera-gel.jpg` | Home hero (gold) + Aloe Drinks banner |
| "Live Better. Feel Forever." — yellow Forever bags | `hero-forever-bags.jpg` | Home hero (yellow) |
| "A Cleanse That Fuels Transformation" — purple C9 | `hero-c9.jpg` | Weight Management banner |
| Forever Marine Collagen — blue box | `hero-marine-collagen.jpg` | Home hero (blue) + Wellness banner |
| F15 — green weight-management box | `hero-f15.jpg` | Spare / future weight-management section |
| "Sonya by Forever — Nourish. Refresh. Glow." | `hero-sonya.jpg` | Home hero (green) + Sonya & Skincare banners |
| "infinite by Forever" — purple skincare | `hero-infinite.jpg` | Home hero (purple) + Infinite banner |

## Page banners
Each interior page pulls its banner via a CSS variable on the page header,
e.g. `style="--page-hero-image:url('assets/headers/hero-c9.jpg')"`. A dark
gradient overlay is applied automatically for text readability.

## Hiding a slide's overlay text
If a hero image already contains its own headline/CTA, set `overlayText: false`
on that slide in `HERO_SLIDES` (in `assets/js/data.js`) and the site will show
the image on its own.
