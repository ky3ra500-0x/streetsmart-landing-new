
// Nav Button Dropdown 

const dropdownLi = document.querySelector(".has-dropdown");

dropdownLi.querySelector(".btn-dropdown").addEventListener("click", (e) => {
  e.preventDefault(); // stops the #resources anchor jumping, if you want that
  e.stopPropagation(); // so the outside-click handler below doesn't fire
  dropdownLi.classList.toggle("open");
});

document.addEventListener("click", (e) => {
  if (!dropdownLi.contains(e.target)) {
    dropdownLi.classList.remove("open");
  }
});

// ----------------------------------------------------- //

// Nav Hamburger

const hamburger = document.querySelector(".hamburger");
const navItems = document.querySelector(".nav-items");

hamburger.addEventListener("click", () => {
  const isOpen = navItems.classList.toggle("active");
  hamburger.textContent = isOpen ? "✕" : "☰";
  document.body.classList.toggle("menu-open", isOpen);
});

// close when a menu link is tapped
document.querySelectorAll(".nav-list a").forEach((link) => {
  link.addEventListener("click", () => {
    navItems.classList.remove("active");
    hamburger.textContent = "☰";
    document.body.classList.remove("menu-open");
  });
});
