const messages = [
  "Bem-vindo a CB Empreendimentos",
  "Encontre o lote ideal para seu futuro",
  "Conheca nossos loteamentos no litoral",
  "CB Empreendimentos: oportunidades que transformam"
];

const announcement = document.getElementById("textoscroll");
let messageIndex = 0;

if (announcement) {
  window.setInterval(() => {
    announcement.classList.add("text-out");
    window.setTimeout(() => {
      messageIndex = (messageIndex + 1) % messages.length;
      announcement.textContent = messages[messageIndex];
      announcement.classList.remove("text-out");
    }, 220);
  }, 4000);
}

const menuToggle = document.querySelector(".menu-toggle");
const menuClose = document.querySelector(".menu-close");
const mobileMenu = document.querySelector(".mobile-menu");
const menuOverlay = document.querySelector(".menu-overlay");

function setMenu(open) {
  if (!mobileMenu || !menuOverlay || !menuToggle) return;
  mobileMenu.classList.toggle("active", open);
  menuOverlay.classList.toggle("active", open);
  document.body.classList.toggle("menu-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
}

menuToggle?.addEventListener("click", () => setMenu(true));
menuClose?.addEventListener("click", () => setMenu(false));
menuOverlay?.addEventListener("click", () => setMenu(false));

document.querySelectorAll(".mobile-menu a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

const revealTargets = document.querySelectorAll(
  ".property-header, .property-gallery img, .property-highlight, .property-footer, .contact-info, .contact-form"
);

if ("IntersectionObserver" in window) {
  revealTargets.forEach((element) => element.classList.add("reveal"));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((element) => observer.observe(element));
}
