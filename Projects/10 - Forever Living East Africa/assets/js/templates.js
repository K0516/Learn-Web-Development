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

/**
 * Reusable product card. Built to already support future commerce features
 * with placeholder-friendly, data-driven flags:
 *   product.badge  -> gold pill (e.g. "Best Seller")
 *   product.sale   -> "Sale" badge over the image (future promotions)
 *   product.stock  -> "in" | "low" | "out" (defaults to "in")
 * The wishlist heart and Learn More are wired but intentionally lightweight
 * for Phase 1 (wishlist is a visual toggle; Learn More opens a WhatsApp
 * enquiry until dedicated product pages exist).
 */
function productCard(product) {
  const stock = product.stock || "in";
  const stockLabel = { in: "In stock", low: "Low stock", out: "Out of stock" }[stock] || "In stock";
  return `
    <article class="product-card" data-reveal="fade">
      <div class="product-card__media">
        ${mediaFrame(product.img, product.name)}
        ${product.sale ? `<span class="sale-badge">${product.sale}</span>` : ""}
        <button class="wishlist-btn" data-wishlist="${product.id}" aria-pressed="false" aria-label="Save ${product.name} to your wishlist" title="Save to wishlist">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-10-9.2C.4 8.5 2 5 5.4 5c2 0 3.3 1.1 4.1 2.3l.5.8.5-.8C11.3 6.1 12.6 5 14.6 5 18 5 19.6 8.5 22 11.8 19.5 16.4 12 21 12 21Z"/></svg>
        </button>
      </div>
      <div class="product-card__body">
        <div class="product-card__meta">
          <span class="product-card__tag">${product.tag}</span>
          ${product.badge ? `<span class="badge badge-gold">${product.badge}</span>` : ""}
        </div>
        <h3 class="product-card__name">${product.name}</h3>
        <p class="product-card__desc">${product.desc}</p>
        <div class="product-card__footer">
          <span class="price">${formatPrice(product.price)} <small>approx.</small></span>
          <span class="stock-status stock-status--${stock}">${stockLabel}</span>
        </div>
        <div class="product-card__actions">
          <button class="btn btn-primary btn-sm" data-add-to-cart="${product.id}"${stock === "out" ? " disabled" : ""}>Add to Cart</button>
          <a class="btn btn-outline btn-sm" href="${whatsappLink(`Hi! I'd like to learn more about ${product.name}.`)}" target="_blank" rel="noopener">Learn More</a>
        </div>
      </div>
    </article>
  `;
}

/** One full-width hero slide, themed to its product line's colour. */
function heroSlide(slide, isActive) {
  const showText = slide.overlayText !== false;
  const cta = showText
    ? `
        <span class="eyebrow">${slide.eyebrow}</span>
        <h1>${slide.title}${slide.accent ? ` <em>${slide.accent}</em>` : ""}</h1>
        ${slide.text ? `<p>${slide.text}</p>` : ""}
        <div class="hero-slide__cta">
          <a class="btn btn-gold" href="${slide.ctaHref}">${slide.ctaLabel}</a>
          ${slide.secondaryLabel ? `<a class="btn btn-ghost-light" href="${slide.secondaryHref}">${slide.secondaryLabel}</a>` : ""}
        </div>`
    : "";
  return `
    <div class="hero-slide${isActive ? " is-active" : ""}" data-theme="${slide.theme}" style="--slide-image:url('${slide.image}')">
      <div class="hero-slide__bg"></div>
      <div class="hero-slide__scrim"></div>
      <div class="hero-slide__content">${cta}</div>
    </div>
  `;
}

/** One slide in the ingredients / natural-sources slideshow (About section). */
function ingredientSlide(ingredient, isActive) {
  return `
    <div class="ingredient-slide${isActive ? " is-active" : ""}">
      <div class="ingredient-slide__bg" style="${ingredient.img ? `background-image:url('${ingredient.img}');` : ""}"></div>
      <div class="ingredient-slide__scrim"></div>
      <div class="ingredient-slide__body">
        <span class="eyebrow">Natural Source</span>
        <h3>${ingredient.title}</h3>
        <p>${ingredient.text}</p>
      </div>
    </div>
  `;
}

/** A "Shop by Category" group: heading row + a grid of product cards. */
function categoryGroup(category) {
  const products = category.productIds.map(findProductById).filter(Boolean);
  return `
    <div class="category-group" data-reveal="fade">
      <div class="category-group__head">
        <div>
          <h3>${category.title}</h3>
          <p>${category.desc}</p>
        </div>
        <a class="category-group__link" href="${category.href}">
          Explore
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </a>
      </div>
      <div class="grid grid--4">${products.map(productCard).join("")}</div>
    </div>
  `;
}

/** Small contact info card used in the on-page Contact section. */
function contactCard(iconName, label, value, href) {
  const inner = `
    <span class="contact-card__icon">${icon(iconName)}</span>
    <div>
      <strong>${label}</strong>
      <span>${value}</span>
    </div>`;
  return href
    ? `<a class="contact-card" href="${href}"${href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${inner}</a>`
    : `<div class="contact-card">${inner}</div>`;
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
