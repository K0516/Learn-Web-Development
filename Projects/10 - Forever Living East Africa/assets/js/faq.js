/**
 * Accessible accordion behaviour for any .faq-list rendered on the page
 * (Home preview, full Contact/FAQ sections, etc.). Delegated so it also
 * works on FAQ lists injected after page load.
 */

function toggleFaqItem(item) {
  const isOpen = item.dataset.open === "true";
  const answer = item.querySelector(".faq-item__a");
  const button = item.querySelector(".faq-item__q");

  if (isOpen) {
    answer.style.maxHeight = "0px";
    item.dataset.open = "false";
    button.setAttribute("aria-expanded", "false");
  } else {
    item.dataset.open = "true";
    button.setAttribute("aria-expanded", "true");
    answer.style.maxHeight = `${answer.scrollHeight}px`;
  }
}

document.addEventListener("click", (e) => {
  const button = e.target.closest(".faq-item__q");
  if (!button) return;
  toggleFaqItem(button.closest(".faq-item"));
});
