const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));
}

const leadForm = document.querySelector("#lead-form");
const formNote = document.querySelector("#form-note");
if (leadForm && formNote) {
  leadForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!leadForm.reportValidity()) return;
    formNote.textContent = "Форма проверена в демо-режиме. Заявка пока не отправлена: подключите выбранный канал приёма заявок перед публикацией.";
    formNote.classList.add("form-note-warning");
  });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", event => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
});
