const searchToggle = document.getElementById("searchToggle");
const searchInput = document.getElementById("searchInput");
const sideMenu = document.getElementById("sideMenu");
const menuBackdrop = document.getElementById("menuBackdrop");
const menuToggle = document.querySelector(".menu-toggle");
const closeMenu = document.getElementById("closeMenu");

searchToggle.addEventListener("click", () => {
  searchInput.classList.toggle("is-visible");
  if (searchInput.classList.contains("is-visible")) {
    searchInput.focus();
  }
});

function openMenu() {
  sideMenu.classList.add("is-open");
  menuBackdrop.classList.add("is-visible");
  sideMenu.setAttribute("aria-hidden", "false");
}

function closeSideMenu() {
  sideMenu.classList.remove("is-open");
  menuBackdrop.classList.remove("is-visible");
  sideMenu.setAttribute("aria-hidden", "true");
}

menuToggle.addEventListener("click", openMenu);
closeMenu.addEventListener("click", closeSideMenu);
menuBackdrop.addEventListener("click", closeSideMenu);
