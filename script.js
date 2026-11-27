
// =====================================
// 1. MOBILE NAVIGATION MENU
// =====================================

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    // Change menu icon
    const icon = menuBtn.querySelector("i");

    if (navLinks.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }

});


// =====================================
// 2. CLOSE MENU AFTER CLICKING A LINK
// =====================================

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


// =====================================
// 3. SCROLL ANIMATION
// =====================================

const animatedSections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});

animatedSections.forEach(function (section) {

    observer.observe(section);

});


// =====================================
// 4. CURRENT YEAR IN FOOTER
// =====================================

const footerText = document.querySelector("footer p");

if (footerText) {

    footerText.innerHTML =
        `© ${new Date().getFullYear()} Nairit Naik. All Rights Reserved.`;

}


// =====================================
// 5. CONSOLE MESSAGE
// =====================================

console.log("Welcome to Nairit's Portfolio!");
console.log("Website loaded successfully.");