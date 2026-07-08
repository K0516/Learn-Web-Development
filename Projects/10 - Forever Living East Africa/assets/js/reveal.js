/**
 * Lightweight scroll-reveal using IntersectionObserver. Add data-reveal
 * (optionally "fade" or "scale") to any element and it fades/slides in once
 * it enters the viewport. No-ops gracefully if IO is unavailable.
 */

function initScrollReveal() {
  const targets = document.querySelectorAll("[data-reveal]");
  if (!targets.length) return;

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );

  targets.forEach((el, i) => {
    el.style.setProperty("--reveal-index", i % 8);
    observer.observe(el);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initScrollReveal();
  document.addEventListener(
    "app:content-updated",
    () => {
      initScrollReveal();
      initImageFallbacks();
    },
    false
  );
});
