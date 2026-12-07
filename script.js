// Part 1: mobile menu toggle (runs on every page)
const menuButton = document.getElementById("menu-button");
const navLinks = document.getElementById("nav-links");

menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("open");
});

// Part 2: menu page filter buttons
const filterButtons = document.querySelectorAll(".filter-button");

// Show only the chosen category (or all of them)
function showCategory(choice) {
    const sections = document.querySelectorAll(".menu-section");
    for (const section of sections) {
        if (choice === "all" || section.getAttribute("id") === choice) {
            section.classList.remove("hidden");
        } else {
            section.classList.add("hidden");
        }
    }
}

for (const button of filterButtons) {
    button.addEventListener("click", function (e) {
        for (const other of filterButtons) {
            other.classList.remove("active");
        }
        e.currentTarget.classList.add("active");
        showCategory(e.currentTarget.getAttribute("value"));
    });
}
