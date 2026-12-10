const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
});
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle?.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

// Checklist state is stored only in this browser/device.
const checks = [...document.querySelectorAll('.check-list input[type="checkbox"]')];
checks.forEach((item, index) => {
  const key = `family-observation-${index}`;
  item.checked = localStorage.getItem(key) === "true";
  item.addEventListener("change", () => localStorage.setItem(key, String(item.checked)));
});
