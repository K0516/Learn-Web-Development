/**
 * Renders the shared header, mobile nav drawer, footer and WhatsApp float
 * button into every page's #site-header / #site-footer mount points, so nav
 * links, business info and social links only ever need to change in data.js.
 */

function currentFile() {
  const path = window.location.pathname.split("/").pop();
  return path === "" ? "index.html" : path;
}

function renderHeader() {
  const mount = document.getElementById("site-header");
  if (!mount) return;
  const active = currentFile();

  mount.innerHTML = `
    <div class="promo-bar">
      100% Genuine Forever Living Products &middot; Delivered across East Africa &middot;
      <a href="${whatsappLink("Hi! I'd like to know more about Forever Living products.")}" target="_blank" rel="noopener">Order on WhatsApp</a>
    </div>
    <header class="site-header" id="siteHeader">
      <div class="site-header__inner">
        <a href="index.html" class="brand" aria-label="${SITE.businessName} home">
          <img class="brand__logo" src="assets/logo/forever-logo.svg" width="163" height="48" alt="Forever — East Africa distributor" />
        </a>

        <nav class="main-nav" aria-label="Primary">
          ${NAV_LINKS.map(
            (link) =>
              `<a href="${link.href}" class="${link.href === active ? "is-active" : ""}" ${
                link.href === active ? 'aria-current="page"' : ""
              }>${link.label}</a>`
          ).join("")}
        </nav>

        <div class="header-actions">
          <a class="icon-btn" href="${whatsappLink("Hi! I'd like to know more about Forever Living products.")}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
            ${icon("whatsapp")}
          </a>
          <button class="icon-btn" id="cartToggle" aria-label="Open cart" aria-haspopup="dialog">
            ${icon("bag")}
            <span class="cart-badge" id="cartCount" hidden>0</span>
          </button>
          <button class="nav-toggle" id="navToggle" aria-label="Open menu" aria-haspopup="dialog" aria-expanded="false">
            ${icon("menu")}
          </button>
        </div>
      </div>
    </header>

    <div class="mobile-nav" id="mobileNav" data-open="false" role="dialog" aria-modal="true" aria-label="Site menu">
      <div class="mobile-nav__backdrop" data-nav-close></div>
      <div class="mobile-nav__panel">
        <button class="mobile-nav__close" data-nav-close aria-label="Close menu">${icon("close")}</button>
        <ul>
          ${NAV_LINKS.map(
            (link) =>
              `<li><a href="${link.href}" class="${link.href === active ? "is-active" : ""}">${link.label}</a></li>`
          ).join("")}
        </ul>
        <a class="btn btn-primary btn-block" href="${whatsappLink("Hi! I'd like to know more about Forever Living products.")}" target="_blank" rel="noopener">
          Chat on WhatsApp
        </a>
      </div>
    </div>
  `;
}

function renderFooter() {
  const mount = document.getElementById("site-footer");
  if (!mount) return;

  mount.innerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="brand" style="color:#fff;">
              <img class="brand__logo brand__logo--mark" src="assets/logo/forever-logo-mark.svg" width="44" height="44" alt="" aria-hidden="true" />
              <span>Forever Living<span class="brand__text-sub">East Africa</span></span>
            </div>
            <p>${SITE.tagline} Independently owned and operated by ${SITE.distributorName}.</p>
            <div class="footer-social">
              <a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icon("instagram")}</a>
              <a href="${SITE.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icon("facebook")}</a>
              <a href="${whatsappLink("Hi! I'd like to know more about Forever Living products.")}" target="_blank" rel="noopener" aria-label="WhatsApp">${icon("whatsapp")}</a>
            </div>
          </div>

          <div>
            <h4>Shop</h4>
            <ul>
              <li><a href="weight-management.html">Weight Management</a></li>
              <li><a href="aloe-drinks.html">Aloe Drinks</a></li>
              <li><a href="skincare.html">Skincare</a></li>
              <li><a href="infinite-anti-aging.html">Infinite Anti-Aging</a></li>
              <li><a href="sonya-collection.html">Sonya Collection</a></li>
              <li><a href="wellness.html">Wellness</a></li>
            </ul>
          </div>

          <div>
            <h4>Company</h4>
            <ul>
              <li><a href="about.html">About</a></li>
              <li><a href="testimonials.html">Testimonials</a></li>
              <li><a href="contact.html">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4>Get in touch</h4>
            <ul>
              <li><a href="tel:${SITE.phoneDisplay.replace(/\s/g, "")}">${SITE.phoneDisplay}</a></li>
              <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
              <li>Serving ${SITE.serviceArea.slice(0, 3).join(", ")} &amp; more</li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <span>&copy; ${new Date().getFullYear()} ${SITE.businessName}. Independent Forever Business Owner. ${SITE.fboId}.</span>
          <span>Forever Living Products&reg; is a registered trademark of its respective owner. This is an independent distributor site.</span>
        </div>
      </div>
    </footer>

    <a class="whatsapp-float pulse-ring" href="${whatsappLink("Hi! I'd like to know more about Forever Living products.")}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
      ${icon("whatsapp")}
      <span>WhatsApp</span>
    </a>
  `;
}

function icon(name) {
  const icons = {
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    whatsapp:
      '<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 3C9 3 3.2 8.7 3.2 15.8c0 2.5.7 4.9 1.9 7L3 29l6.4-2c2 1.1 4.2 1.7 6.5 1.7 7 0 12.8-5.7 12.8-12.8S23 3 16 3Zm0 23.2c-2 0-4-.5-5.7-1.6l-.4-.2-3.8 1.2 1.2-3.7-.3-.4a10.4 10.4 0 0 1-1.7-5.7C5.3 9.8 10.1 5 16 5s10.7 4.8 10.7 10.7S21.9 26.2 16 26.2Zm5.9-8c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-.9 1.2-.3.2-.6 0a8.7 8.7 0 0 1-2.6-1.6 9.6 9.6 0 0 1-1.8-2.2c-.2-.3 0-.5.1-.7l.5-.5c.2-.2.2-.3.3-.5s0-.4 0-.5c0-.2-.7-1.7-1-2.3s-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.8.4 3.6 3.6 0 0 0-1.1 2.6c0 1.5 1.1 3 1.3 3.2s2.2 3.3 5.3 4.7a17.9 17.9 0 0 0 1.8.6 4.3 4.3 0 0 0 2-.1c.6-.2 1.9-.8 2.1-1.5s.3-1.4.2-1.5-.3-.2-.6-.3Z"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>',
    facebook:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7.6h2.6l.4-3h-3V8.4c0-.9.2-1.5 1.5-1.5h1.6V4.2C15.9 4.1 15 4 13.9 4c-2.5 0-4.2 1.5-4.2 4.3v2.1H7v3h2.7V21h3.8Z"/></svg>',
    phone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    pin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    clock:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    close2: "",
  };
  return icons[name] || "";
}

function initHeaderScrollShadow() {
  const header = document.getElementById("siteHeader");
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("mobileNav");
  if (!toggle || !nav) return;

  const open = () => {
    nav.dataset.open = "true";
    toggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  };
  const close = () => {
    nav.dataset.open = "false";
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };

  toggle.addEventListener("click", open);
  nav.querySelectorAll("[data-nav-close]").forEach((el) => el.addEventListener("click", close));
  nav.querySelectorAll("a").forEach((el) => el.addEventListener("click", close));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.dataset.open === "true") close();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
  initHeaderScrollShadow();
  initMobileNav();
});
