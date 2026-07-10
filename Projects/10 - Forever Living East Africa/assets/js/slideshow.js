/**
 * Reusable, accessible autoplay slideshow.
 *
 * initSlideshow(root, config) drives any container that holds a set of
 * slide elements plus (optional) dot + arrow controls. It's used for both
 * the full-width hero and the inline ingredients slideshow — only the
 * selectors and timing differ. Features: dots, prev/next, keyboard focus
 * pause, hover pause, touch swipe, and prefers-reduced-motion support.
 */

function initSlideshow(root, config) {
  const cfg = Object.assign(
    {
      slideSelector: ".hero-slide",
      dotsSelector: ".hero-dots",
      prevSelector: '[data-slide="prev"]',
      nextSelector: '[data-slide="next"]',
      dotLabel: (i) => `Go to slide ${i + 1}`,
      interval: 6500,
    },
    config || {}
  );

  const slides = Array.from(root.querySelectorAll(cfg.slideSelector));
  if (slides.length <= 1) return; // nothing to rotate

  const dotsWrap = root.querySelector(cfg.dotsSelector);
  let index = Math.max(0, slides.findIndex((s) => s.classList.contains("is-active")));
  let timer = null;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (dotsWrap) {
    dotsWrap.innerHTML = slides
      .map((_, i) => `<button type="button" aria-label="${cfg.dotLabel(i)}" class="${i === index ? "is-active" : ""}"></button>`)
      .join("");
  }
  const dots = dotsWrap ? Array.from(dotsWrap.children) : [];

  function show(newIndex) {
    slides[index].classList.remove("is-active");
    dots[index]?.classList.remove("is-active");
    index = (newIndex + slides.length) % slides.length;
    slides[index].classList.add("is-active");
    dots[index]?.classList.add("is-active");
  }
  const next = () => show(index + 1);
  const prev = () => show(index - 1);

  function start() {
    if (reduceMotion) return;
    stop();
    timer = setInterval(next, cfg.interval);
  }
  function stop() {
    if (timer) clearInterval(timer);
  }

  dots.forEach((dot, i) => dot.addEventListener("click", () => (show(i), start())));
  root.querySelector(cfg.nextSelector)?.addEventListener("click", () => (next(), start()));
  root.querySelector(cfg.prevSelector)?.addEventListener("click", () => (prev(), start()));

  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", start);
  root.addEventListener("focusin", stop);
  root.addEventListener("focusout", start);

  let touchStartX = 0;
  root.addEventListener("touchstart", (e) => (touchStartX = e.touches[0].clientX), { passive: true });
  root.addEventListener(
    "touchend",
    (e) => {
      const delta = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(delta) > 40) (delta < 0 ? next : prev)();
      start();
    },
    { passive: true }
  );

  start();
}

/** Convenience wrapper for the ingredients slideshow (About section). */
function initIngredientSlideshow(root) {
  initSlideshow(root, {
    slideSelector: ".ingredient-slide",
    dotsSelector: ".ingredient-dots",
    prevSelector: '[data-ing-slide="prev"]',
    nextSelector: '[data-ing-slide="next"]',
    dotLabel: (i) => `Show ingredient ${i + 1}`,
    interval: 4800,
  });
}

// Auto-init any static hero slideshows present at load. (The ingredients
// slideshow is injected dynamically, so home.js inits it after rendering.)
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".hero-slideshow").forEach((el) => initSlideshow(el));
});
