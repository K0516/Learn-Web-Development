/**
 * Client-side cart (localStorage) with a WhatsApp checkout — this is an
 * independent distributor storefront without a payment gateway, so instead
 * of a traditional checkout, "Order via WhatsApp" sends a prefilled order
 * summary straight to the distributor's WhatsApp to confirm pricing,
 * payment (M-Pesa/mobile money) and delivery.
 */

const CART_KEY = "flp_cart_v1";

function readCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function writeCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCart();
}

function addToCart(productId, qty = 1) {
  const cart = readCart();
  const line = cart.find((l) => l.id === productId);
  if (line) {
    line.qty += qty;
  } else {
    cart.push({ id: productId, qty });
  }
  writeCart(cart);
  openCart();
}

function updateQty(productId, delta) {
  const cart = readCart();
  const line = cart.find((l) => l.id === productId);
  if (!line) return;
  line.qty = Math.max(1, line.qty + delta);
  writeCart(cart);
}

function removeFromCart(productId) {
  writeCart(readCart().filter((l) => l.id !== productId));
}

function cartTotal(cart) {
  return cart.reduce((sum, line) => {
    const product = findProductById(line.id);
    return product ? sum + product.price * line.qty : sum;
  }, 0);
}

function ensureCartMount() {
  let mount = document.getElementById("cart-drawer");
  if (!mount) {
    mount = document.createElement("div");
    mount.id = "cart-drawer";
    document.body.appendChild(mount);
  }
  return mount;
}

function renderCart() {
  const cart = readCart();
  const countEl = document.getElementById("cartCount");
  const totalCount = cart.reduce((n, l) => n + l.qty, 0);
  if (countEl) {
    countEl.textContent = totalCount;
    countEl.hidden = totalCount === 0;
  }

  const mount = ensureCartMount();
  const isOpen = mount.querySelector(".cart-drawer")?.dataset.open === "true";

  const linesHtml = cart
    .map((line) => {
      const product = findProductById(line.id);
      if (!product) return "";
      return `
        <div class="cart-line">
          ${mediaFrame(product.img, product.name)}
          <div>
            <div class="cart-line__name">${product.name}</div>
            <div class="cart-line__meta">
              <button class="qty-btn" data-qty-down="${product.id}" aria-label="Decrease quantity">−</button>
              <span>${line.qty}</span>
              <button class="qty-btn" data-qty-up="${product.id}" aria-label="Increase quantity">+</button>
              <span style="margin-left:.5rem;">${formatPrice(product.price * line.qty)}</span>
            </div>
            <button class="cart-line__remove" data-remove="${product.id}">Remove</button>
          </div>
        </div>
      `;
    })
    .join("");

  mount.innerHTML = `
    <div class="cart-drawer" data-open="${isOpen ? "true" : "false"}" role="dialog" aria-modal="true" aria-label="Your cart">
      <div class="cart-drawer__backdrop" data-cart-close></div>
      <div class="cart-drawer__panel">
        <div class="cart-drawer__head">
          <h3 style="font-size:1.2rem;">Your Cart</h3>
          <button class="mobile-nav__close" data-cart-close aria-label="Close cart">${icon("close")}</button>
        </div>
        <div class="cart-drawer__items">
          ${
            cart.length
              ? linesHtml
              : `<div class="cart-empty">Your cart is empty.<br>Browse our collections and add products you love.</div>`
          }
        </div>
        <div class="cart-drawer__foot">
          <div class="cart-drawer__total"><span>Estimated Total</span><span>${formatPrice(cartTotal(cart))}</span></div>
          <a class="btn btn-primary btn-block" href="${buildCheckoutLink(cart)}" target="_blank" rel="noopener" ${cart.length ? "" : "aria-disabled='true' tabindex='-1' style='pointer-events:none;opacity:.5;'"}>
            Order via WhatsApp
          </a>
          <p style="font-size:.78rem;color:var(--color-text-muted);text-align:center;">Prices are estimates. We'll confirm final pricing, payment and delivery on WhatsApp.</p>
        </div>
      </div>
    </div>
  `;

  initImageFallbacks(mount);
  bindCartEvents(mount);
}

function buildCheckoutLink(cart) {
  if (!cart.length) return "#";
  const lines = cart.map((line) => {
    const product = findProductById(line.id);
    return `• ${product.name} x${line.qty} — ${formatPrice(product.price * line.qty)}`;
  });
  const message = [
    "Hi! I'd like to place an order:",
    "",
    ...lines,
    "",
    `Estimated total: ${formatPrice(cartTotal(cart))}`,
    "",
    "Please confirm availability, payment and delivery. Thank you!",
  ].join("\n");
  return whatsappLink(message);
}

function bindCartEvents(mount) {
  mount.querySelectorAll("[data-qty-up]").forEach((btn) =>
    btn.addEventListener("click", () => updateQty(btn.dataset.qtyUp, 1))
  );
  mount.querySelectorAll("[data-qty-down]").forEach((btn) =>
    btn.addEventListener("click", () => updateQty(btn.dataset.qtyDown, -1))
  );
  mount.querySelectorAll("[data-remove]").forEach((btn) =>
    btn.addEventListener("click", () => removeFromCart(btn.dataset.remove))
  );
  mount.querySelectorAll("[data-cart-close]").forEach((el) => el.addEventListener("click", closeCart));
}

function openCart() {
  const panel = document.querySelector(".cart-drawer");
  if (!panel) return;
  panel.dataset.open = "true";
  document.body.style.overflow = "hidden";
}

function closeCart() {
  const panel = document.querySelector(".cart-drawer");
  if (!panel) return;
  panel.dataset.open = "false";
  document.body.style.overflow = "";
}

document.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add-to-cart]");
  if (addBtn) {
    addToCart(addBtn.dataset.addToCart);
  }
  if (e.target.closest("#cartToggle")) {
    openCart();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeCart();
});

document.addEventListener("DOMContentLoaded", renderCart);
