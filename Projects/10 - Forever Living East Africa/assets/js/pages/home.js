/**
 * Home page controller — renders every data-driven section from data.js
 * using the shared template helpers, then wires up the ingredients
 * slideshow. Each section is rendered independently so it can be edited
 * or removed in isolation.
 */

document.addEventListener("DOMContentLoaded", () => {
  // Section 1 — Hero slideshow (data-driven, product-colour themed)
  const heroTrack = document.getElementById("heroSlides");
  if (heroTrack) {
    heroTrack.innerHTML = HERO_SLIDES.map((s, i) => heroSlide(s, i === 0)).join("");
    const heroEl = document.querySelector(".hero-slideshow");
    if (heroEl) initSlideshow(heroEl);
  }

  // Section 2 — About: ingredients slideshow (left column)
  const ingWrap = document.getElementById("ingredientSlides");
  if (ingWrap) {
    ingWrap.innerHTML = INGREDIENTS.map((ing, i) => ingredientSlide(ing, i === 0)).join("");
    const slideshow = document.getElementById("ingredientSlideshow");
    if (slideshow) initIngredientSlideshow(slideshow);
  }

  // Section 3 — Shop by Category
  const shop = document.getElementById("shopCategories");
  if (shop) {
    shop.innerHTML = SHOP_CATEGORIES.map(categoryGroup).join("");
  }

  // Section 4 — Reviews
  const reviews = document.getElementById("testimonialsPreview");
  if (reviews) {
    reviews.innerHTML = TESTIMONIALS.slice(0, 3).map(testimonialCard).join("");
  }

  // Section 5 — FAQ
  const faq = document.getElementById("faqPreview");
  if (faq) {
    faq.innerHTML = faqList(FAQS);
  }

  // Section 7 — Contact info cards
  const contact = document.getElementById("contactCards");
  if (contact) {
    contact.innerHTML = [
      contactCard("phone", "Call / Text", SITE.phoneDisplay, `tel:${SITE.phoneDisplay.replace(/\s/g, "")}`),
      contactCard("whatsapp", "WhatsApp", "Chat with us", whatsappLink("Hi! I'd like to know more about Forever Living products.")),
      contactCard("mail", "Email", SITE.email, `mailto:${SITE.email}`),
      contactCard("pin", "Location", SITE.location, ""),
      contactCard("clock", "Business Hours", SITE.hours, ""),
    ].join("");
  }

  // Let shared behaviours (scroll reveal + image fallbacks) pick up new DOM.
  document.dispatchEvent(new Event("app:content-updated"));
});
