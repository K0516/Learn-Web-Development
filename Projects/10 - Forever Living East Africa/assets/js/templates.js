/**
 * Reusable markup generators shared by every page: media placeholder frames,
 * product cards, testimonial cards, FAQ items and collection tiles. Keeping
 * these in one place means a design tweak only needs to happen once.
 */

function mediaFrame(src, label, { eager = false } = {}) {
  return `
    <div class="media-frame ${src ? "img-pending" : "img-pending"}">
      <img data-src="${src || ""}" alt="${label}" loading="${eager ? "eager" : "lazy"}" />
      <div class="media-frame__placeholder">
        ${icon("bag")}
        <span>${label}<br>Photo coming soon</span>
      </div>
    </div>
  `;
}

function productCard(product) {
  return `
    <article class="product-card" data-reveal="fade">
      ${mediaFrame(product.img, product.name)}
      <div class="product-card__body">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:.5rem;">
          <span class="product-card__tag">${product.tag}</span>
          ${product.badge ? `<span class="badge badge-gold">${product.badge}</span>` : ""}
        </div>
        <h3 class="product-card__name">${product.name}</h3>
        <p class="product-card__desc">${product.desc}</p>
        <div class="product-card__footer">
          <span class="price">${formatPrice(product.price)} <small>approx.</small></span>
          <button class="btn btn-primary btn-sm" data-add-to-cart="${product.id}">Add to Cart</button>
        </div>
      </div>
    </article>
  `;
}

function productGrid(products, columns = 3) {
  return `<div class="grid grid--${columns}">${products.map(productCard).join("")}</div>`;
}

function testimonialCard(t) {
  const initials = t.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);
  return `
    <div class="testimonial-card" data-reveal="fade">
      <div class="testimonial-card__stars" aria-label="${t.rating} out of 5 stars">${"★".repeat(t.rating)}${"☆".repeat(5 - t.rating)}</div>
      <p class="testimonial-card__quote">&ldquo;${t.quote}&rdquo;</p>
      <div class="testimonial-card__author">
        <span class="avatar-initials">${initials}</span>
        <div>
          <strong>${t.name}</strong>
          <span>${t.location}</span>
        </div>
      </div>
    </div>
  `;
}

function faqItem(item, index) {
  return `
    <div class="faq-item" data-open="false">
      <button class="faq-item__q" aria-expanded="false" aria-controls="faq-a-${index}">
        <span>${item.q}</span>
        <span class="plus" aria-hidden="true">+</span>
      </button>
      <div class="faq-item__a" id="faq-a-${index}">
        <p>${item.a}</p>
      </div>
    </div>
  `;
}

function faqList(items) {
  return `<div class="faq-list">${items.map(faqItem).join("")}</div>`;
}

function collectionCard(href, imgSrc, title, desc, label) {
  return `
    <a href="${href}" class="collection-card" data-reveal="scale">
      <div class="collection-card__bg" style="${imgSrc ? `background-image:url('${imgSrc}');` : ""} background-color: var(--fl-green-700);"></div>
      <div class="collection-card__scrim"></div>
      <div class="collection-card__body">
        <h3>${title}</h3>
        <p>${desc}</p>
        <span class="collection-card__link">${label || "Shop the range"}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </span>
      </div>
    </a>
  `;
}
