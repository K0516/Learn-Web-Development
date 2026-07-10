/** Testimonials page: filterable grid of customer stories. */

const TESTIMONIAL_FILTERS = [
  { key: "all", label: "All Stories" },
  { key: "weight-management", label: "Weight Management" },
  { key: "skincare", label: "Skincare" },
  { key: "wellness", label: "Wellness" },
];

function renderTestimonialGrid(filterKey) {
  const grid = document.getElementById("testimonialGrid");
  if (!grid) return;
  const items = filterKey === "all" ? TESTIMONIALS : TESTIMONIALS.filter((t) => t.category === filterKey);
  grid.innerHTML = items.map(testimonialCard).join("");
  document.dispatchEvent(new Event("app:content-updated"));
}

document.addEventListener("DOMContentLoaded", () => {
  const tabsWrap = document.getElementById("testimonialTabs");
  if (tabsWrap) {
    tabsWrap.innerHTML = TESTIMONIAL_FILTERS.map(
      (f, i) => `<button data-filter="${f.key}" class="${i === 0 ? "is-active" : ""}">${f.label}</button>`
    ).join("");

    tabsWrap.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-filter]");
      if (!btn) return;
      tabsWrap.querySelectorAll("button").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderTestimonialGrid(btn.dataset.filter);
    });
  }

  renderTestimonialGrid("all");
});
