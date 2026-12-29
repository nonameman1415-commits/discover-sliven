"use strict";
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("#nav");
const compact = window.matchMedia("(max-width: 1070px)");
function updateMenu() {
  const isCompact = compact.matches;
  menuButton.hidden = !isCompact;
  nav.classList.toggle("is-collapsed", isCompact);
  menuButton.setAttribute("aria-expanded", String(!isCompact));
}
updateMenu();
compact.addEventListener("change", updateMenu);
menuButton.addEventListener("click", () => {
  const expanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!expanded));
  nav.classList.toggle("is-collapsed", expanded);
});
document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach(b =>
      b.setAttribute("aria-pressed", String(b === button)));
    let count = 0;
    document.querySelectorAll(".landmark").forEach(card => {
      const shown = category === "all" || card.dataset.category === category;
      card.hidden = !shown;
      if (shown) count++;
    });
    document.querySelector("#filter-status").textContent =
      count === 1 ? "1 място" : count + " места";
  });
});
const dialog = document.querySelector("#lightbox");
if (dialog) {
  const photo = document.querySelector("#dialog-image");
  const caption = document.querySelector("#dialog-caption");
  document.querySelectorAll("[data-photo]").forEach(button => {
    button.addEventListener("click", () => {
      photo.src = "images/" + button.dataset.photo;
      photo.alt = button.dataset.caption;
      caption.textContent = button.dataset.caption;
      dialog.showModal();
    });
  });
  document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
}
