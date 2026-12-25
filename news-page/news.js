const menuBtn = document.querySelector(".three-lines");
const navMenu = document.querySelector(".nav-options");

menuBtn.addEventListener("click", (e) => {
    e.stopPropagation(); // Prevent document click
    e.stopPropagation();
    navMenu.classList.toggle("show");
});

navMenu.addEventListener("click", (e) => {
    e.stopPropagation(); // Keep menu open when clicking inside it
    e.stopPropagation();
});

document.addEventListener("click", () => {
    navMenu.classList.remove("show");
});
let url = "https://api-dev.eduhubpak.com/wp-json/wp/v2/university?per_page=100"