const menuToggleButton = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll("a") : [];
const yearElement = document.getElementById("year");

if (menuToggleButton && mobileMenu) {
  menuToggleButton.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => mobileMenu.classList.add("hidden"));
  });
}

if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}
