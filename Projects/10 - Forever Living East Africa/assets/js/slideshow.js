/**
 * Accessible autoplay hero slideshow: dots, prev/next arrows, keyboard
 * support, pause on hover/focus, and respects prefers-reduced-motion.
 */

function initSlideshow(root) {
  const slides = Array.from(root.querySelectorAll(".hero-slide"));
  const dotsWrap = root.querySelector(".hero-dots");
  if (!slides.length) return;

  let index = slides.findIndex((s) => s.classList.contains("is-active"));
  if (index < 0) index = 0;
  let timer = null;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const interval = 6500;

  if (dotsWrap) {
    dotsWrap.innerHTML = slides
      .map((_, i) => `<button aria-label="Go to slide ${i + 1}" class="${i === index ? "is-active" : ""}"></button>`)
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

  function next() {
    show(index + 1);
  }
  function prev() {
    show(index - 1);
  }

  function start() {
    if (reduceMotion) return;
    stop();
    timer = setInterval(next, interval);
  }
  function stop() {
    if (timer) clearInterval(timer);
  }

  dots.forEach((dot, i) => dot.addEventListener("click", () => (show(i), start())));
  root.querySelector('[data-slide="next"]')?.addEventListener("click", () => (next(), start()));
  root.querySelector('[data-slide="prev"]')?.addEventListener("click", () => (prev(), start()));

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

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".hero-slideshow").forEach(initSlideshow);
});
