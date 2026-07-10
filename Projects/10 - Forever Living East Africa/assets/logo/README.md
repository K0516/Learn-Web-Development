# Logo

The header and footer reference logo files here, so swapping the logo is a
**file replacement** — no code changes.

| File | Used in | Notes |
|---|---|---|
| `forever-logo.svg` | Header nav | Full lockup (eagle + FOREVER wordmark). Placeholder — replace with the official logo. |
| `forever-logo-mark.svg` | Footer, compact | Eagle icon only, gold (reads on dark backgrounds). |

## To use the official Forever Living logo
Save the official logo over `forever-logo.svg` (keep the **same filename**).
- **SVG is best** — infinitely crisp at every size and on retina screens.
- If you only have a PNG, save a high-resolution transparent PNG as
  `forever-logo.png` and change the two `src="assets/logo/forever-logo.svg"`
  references in `assets/js/layout.js` to `.png`.
- The header sizes the logo by height (`--logo-h`, default 46px) with
  `width:auto`, so it will never stretch or distort regardless of the file's
  native dimensions. Aim for a landscape lockup around a 3:1 ratio.

The current placeholder is an original, generic eagle — not the official
Forever Living logo — provided only so the layout looks complete before you
drop in the real file.
