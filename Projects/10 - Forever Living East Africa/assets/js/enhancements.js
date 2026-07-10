/**
 * Small interactive placeholders for Phase 1. Kept lightweight and clearly
 * non-persistent so they're easy to upgrade into real features later:
 *   - Newsletter form: client-side validation + success message (no backend
 *     yet — wire to an email provider / CRM in a future phase).
 *   - Wishlist heart: visual toggle only (a saved-items feature is future).
 */

/* ---- Newsletter ---- */
function initNewsletter() {
  const form = document.getElementById("newsletterForm");
  if (!form) return;

  const name = form.querySelector("#nl-name");
  const email = form.querySelector("#nl-email");
  // The confirmation note sits just after the form, not inside it.
  const note = (form.closest(".newsletter") || document).querySelector(".newsletter-note");

  const setError = (field, invalid) => field.closest(".field").classList.toggle("has-error", invalid);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameBad = name.value.trim().length < 2;
    const emailBad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    setError(name, nameBad);
    setError(email, emailBad);
    if (nameBad || emailBad) return;

    // Placeholder confirmation — no data is sent anywhere yet.
    if (note) {
      note.hidden = false;
      note.textContent = `Thanks, ${name.value.trim().split(" ")[0]}! You're on the list — we'll be in touch.`;
    }
    form.reset();
  });

  [name, email].forEach((f) => f.addEventListener("input", () => setError(f, false)));
}

/* ---- Wishlist heart (visual placeholder) ---- */
function initWishlist() {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-wishlist]");
    if (!btn) return;
    const pressed = btn.getAttribute("aria-pressed") === "true";
    btn.setAttribute("aria-pressed", String(!pressed));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initNewsletter();
  initWishlist();
});
