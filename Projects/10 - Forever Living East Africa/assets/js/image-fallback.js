/**
 * Product photos haven't been uploaded yet for every SKU. Rather than show
 * a broken-image icon, any <img> inside a .media-frame that fails to load
 * (or has no src) gets marked data-broken="true" so CSS shows an elegant
 * placeholder with the product name instead. Once the real photo is added
 * at the expected path, it just renders normally — no code changes needed.
 */

function markBroken(img) {
  img.dataset.broken = "true";
  img.closest(".media-frame")?.classList.remove("img-pending");
}

function initImageFallbacks(root = document) {
  root.querySelectorAll(".media-frame img[data-src]").forEach((img) => {
    const src = img.dataset.src;
    if (!src) {
      markBroken(img);
      return;
    }
    img.addEventListener("error", () => markBroken(img), { once: true });
    img.addEventListener(
      "load",
      () => {
        if (img.naturalWidth === 0) markBroken(img);
      },
      { once: true }
    );
    img.src = src;
  });
}

document.addEventListener("DOMContentLoaded", () => initImageFallbacks());
