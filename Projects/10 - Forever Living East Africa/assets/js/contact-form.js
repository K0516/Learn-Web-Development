/**
 * Contact form: client-side validation, then hands the message to WhatsApp
 * (primary, since the distributor already lives there) with a mailto
 * fallback link — there's no backend on this static site to receive posts.
 */

function validateField(field, testFn, message) {
  const wrap = field.closest(".form-field");
  const valid = testFn(field.value.trim());
  wrap.classList.toggle("has-error", !valid);
  const errorEl = wrap.querySelector(".error-msg");
  if (errorEl) errorEl.textContent = valid ? "" : message;
  return valid;
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const name = form.querySelector("#name");
  const email = form.querySelector("#email");
  const phone = form.querySelector("#phone");
  const message = form.querySelector("#message");
  const successNote = form.querySelector(".form-note");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const validations = [
      validateField(name, (v) => v.length > 1, "Please enter your name."),
      validateField(email, (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Please enter a valid email."),
      validateField(phone, (v) => v.length >= 7, "Please enter a valid phone number."),
      validateField(message, (v) => v.length > 8, "Tell us a little more — a few words is fine."),
    ];

    if (!validations.every(Boolean)) return;

    const text = [
      `Hi! My name is ${name.value.trim()}.`,
      `Phone: ${phone.value.trim()}`,
      `Email: ${email.value.trim()}`,
      "",
      message.value.trim(),
    ].join("\n");

    window.open(whatsappLink(text), "_blank", "noopener");
    successNote.hidden = false;
    form.reset();
  });

  [name, email, phone, message].forEach((field) => {
    field.addEventListener("input", () => field.closest(".form-field").classList.remove("has-error"));
  });
}

document.addEventListener("DOMContentLoaded", initContactForm);
