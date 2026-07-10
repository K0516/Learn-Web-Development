/**
 * Shared renderer for every product-listing page (Weight Management, Aloe
 * Drinks, Skincare, Infinite Anti-Aging, Sonya Collection, Wellness). Each
 * page sets `window.PAGE_CATEGORY` (key into PRODUCTS) and, optionally,
 * `window.PAGE_TESTIMONIAL_CATEGORY` before loading this script.
 */

const TESTIMONIAL_CATEGORY_MAP = {
  "weight-management": "weight-management",
  "aloe-drinks": "wellness",
  skincare: "skincare",
  "infinite-anti-aging": "skincare",
  "sonya-collection": "skincare",
  wellness: "wellness",
};

document.addEventListener("DOMContentLoaded", () => {
  const category = window.PAGE_CATEGORY;
  const grid = document.getElementById("productGrid");
  if (grid && category && PRODUCTS[category]) {
    grid.innerHTML = productGrid(PRODUCTS[category], 3);
  }

  const testimonialsMount = document.getElementById("relatedTestimonials");
  if (testimonialsMount) {
    const tCategory = window.PAGE_TESTIMONIAL_CATEGORY || TESTIMONIAL_CATEGORY_MAP[category];
    const filtered = TESTIMONIALS.filter((t) => t.category === tCategory);
    const list = (filtered.length ? filtered : TESTIMONIALS).slice(0, 3);
    testimonialsMount.innerHTML = list.map(testimonialCard).join("");
  }

  const faqMount = document.getElementById("pageFaq");
  if (faqMount) {
    faqMount.innerHTML = faqList(window.PAGE_FAQS || FAQS);
  }

  document.dispatchEvent(new Event("app:content-updated"));
});
