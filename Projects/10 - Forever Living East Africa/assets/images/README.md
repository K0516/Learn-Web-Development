# Image Manifest

This site is built to work perfectly with **no photos at all** — every product
card and hero slide shows an elegant placeholder (soft green/gold gradient +
product name) until a real photo exists at the expected path. To bring your
photography in, just save files with the **exact names and folders** below.
No code changes needed — the page will pick them up automatically on refresh.

Guidelines for all photos:
- Keep product photography true to Forever Living's official packaging colors
  — do not desaturate, recolor, or filter the products.
- Product shots: `assets/images/products/**` — portrait orientation works
  best (4:5 ratio), plain or lightly textured background.
- Hero/collection shots: `assets/images/hero/**` — wide, landscape orientation
  (site crops to fill), since text sits on top of a dark gradient overlay.

## Hero slideshow (Home page)

| File | Used for |
|---|---|
| `hero/hero-c9.jpg` | Clean 9 hero slide |
| `hero/hero-aloe.jpg` | Aloe Vera Gel hero slide |
| `hero/hero-infinite.jpg` | Infinite Anti-Aging hero slide |
| `hero/hero-sonya.jpg` | Sonya Collection hero slide |
| `hero/hero-wellness.jpg` | Wellness hero slide |

## Collection tiles (Home page)

| File | Collection |
|---|---|
| `hero/collection-weight-management.jpg` | Weight Management |
| `hero/collection-aloe-drinks.jpg` | Aloe Drinks |
| `hero/collection-skincare.jpg` | Skincare |
| `hero/collection-infinite-anti-aging.jpg` | Infinite Anti-Aging |
| `hero/collection-sonya.jpg` | Sonya Collection |
| `hero/collection-wellness.jpg` | Wellness |

## Weight Management (`products/weight-management/`)

- `c9-kit.jpg` — Clean 9 (C9)
- `fit15-kit.jpg` — Fit 15
- `lite-ultra-vanilla.jpg` — Forever Lite Ultra (Vanilla)
- `lite-ultra-chocolate.jpg` — Forever Lite Ultra (Chocolate)
- `forever-therm.jpg` — Forever Therm
- `forever-fiber.jpg` — Forever Fiber
- `forever-garcinia-plus.jpg` — Forever Garcinia Plus

## Aloe Drinks (`products/aloe-drinks/`)

- `aloe-vera-gel.jpg` — Forever Aloe Vera Gel
- `aloe-berry-nectar.jpg` — Forever Aloe Berry Nectar
- `aloe-peaches.jpg` — Forever Aloe Peaches
- `forever-freedom.jpg` — Forever Freedom
- `forever-argi-plus.jpg` — Forever ARGI+
- `pomesteen-power.jpg` — Forever Pomesteen Power

## Skincare (`products/skincare/`)

- `aloe-scrub.jpg` — Forever Aloe Scrub
- `aloe-body-wash.jpg` — Forever Aloe Body Wash
- `bright-toothgel.jpg` — Forever Bright Toothgel
- `aloe-moisturizing-lotion.jpg` — Forever Aloe Moisturizing Lotion
- `aloe-fleur-de-jouvence.jpg` — Aloe Fleur de Jouvence Set
- `marine-mask.jpg` — Forever Marine Mask

## Infinite Anti-Aging (`products/infinite-anti-aging/`)

- `infinite-restoring-creme.jpg` — Infinite Restoring Crème
- `infinite-illuminating-serum.jpg` — Infinite Illuminating Serum
- `infinite-eye-serum.jpg` — Infinite Restoring Eye Serum
- `infinite-cleanser.jpg` — Infinite Cleanser

## Sonya Collection (`products/sonya-collection/`)

- `sonya-cleanser.jpg` — Sonya Daily Cleanser
- `sonya-daily-moisturizer.jpg` — Sonya Daily Moisturizer
- `sonya-skin-care-system.jpg` — Sonya Skin Care System
- `sonya-primer.jpg` — Sonya Radiance Perfecting Primer
- `sonya-concealer.jpg` — Sonya Correcting Concealer
- `sonya-color-cosmetics.jpg` — Sonya Color Cosmetics Set

## Wellness (`products/wellness/`)

- `arctic-sea.jpg` — Forever Arctic Sea
- `multi-maca.jpg` — Forever Multi-Maca
- `active-ha.jpg` — Forever Active HA
- `immublend.jpg` — Forever Immublend
- `forever-move.jpg` — Forever Move
- `b12-plus.jpg` — Forever B12 Plus
- `forever-daily.jpg` — Forever Daily

## Ingredients (`ingredients/`) — Home "About" slideshow

- `aloe-vera.jpg` — Aloe Vera
- `bee-propolis.jpg` — Bee Propolis
- `bee-honey.jpg` — Bee Honey
- `bee-pollen.jpg` — Bee Pollen
- `royal-jelly.jpg` — Royal Jelly
- `botanicals.jpg` — Botanical Extracts
- `natural-wellness.jpg` — Natural Wellness

## About page

- `about/distributor-portrait.jpg` — your own photo, used on the About page

## Adding a brand-new product

1. Add an entry to the relevant array in `assets/js/data.js` (copy an existing
   product object, give it a unique `id`, and point `img` at your new file).
2. Drop the photo at that exact path.

That's it — the product card renders everywhere automatically (grid, cart,
WhatsApp order summary).
