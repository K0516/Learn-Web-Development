/** Home page: populates dynamic sections from data.js using shared templates. */

document.addEventListener("DOMContentLoaded", () => {
  const collectionsGrid = document.getElementById("collectionsGrid");
  if (collectionsGrid) {
    collectionsGrid.innerHTML = COLLECTIONS.map((c, i) =>
      collectionCard(c.href, c.img, c.title, c.desc)
    ).join("");
  }

  const c9Media = document.getElementById("c9SpotlightMedia");
  if (c9Media) c9Media.innerHTML = mediaFrame("assets/images/products/weight-management/c9-kit.jpg", "Clean 9 (C9)");

  const skinMedia = document.getElementById("skinSpotlightMedia");
  if (skinMedia)
    skinMedia.innerHTML = mediaFrame("assets/images/products/sonya-collection/sonya-skin-care-system.jpg", "Sonya Skin Care System");

  const testimonialsPreview = document.getElementById("testimonialsPreview");
  if (testimonialsPreview) {
    testimonialsPreview.innerHTML = TESTIMONIALS.slice(0, 3).map(testimonialCard).join("");
  }

  const faqPreview = document.getElementById("faqPreview");
  if (faqPreview) {
    faqPreview.innerHTML = faqList(FAQS.slice(0, 5));
  }

  document.dispatchEvent(new Event("app:content-updated"));
});
