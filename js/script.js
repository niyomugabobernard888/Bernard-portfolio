// ======================================
// BERNARD NIYOMUGABO PROFESSIONAL PORTFOLIO
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    // 1. AUTOMATIC COPYRIGHT YEAR
    const footer = document.querySelector("footer p");

    if (footer) {
        footer.innerHTML = footer.innerHTML.replace(
            /\d{4}/,
            new Date().getFullYear()
        );
    }

    // 2. ACTIVE NAVIGATION LINK
    const currentPage = window.location.pathname.split("/").pop();
    const navigationLinks = document.querySelectorAll("nav ul li a");

    navigationLinks.forEach(function (link) {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }
    });

    // 3. CONTACT FORM VALIDATION
    const contactForm = document.getElementById("contact-form");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const subject = document.getElementById("subject").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !subject || !message) {
                event.preventDefault();
                alert("Please complete all fields before submitting.");
            }

        });
    }

    // 4. MOBILE NAVIGATION MENU
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("show-menu");

            const isOpen = navLinks.classList.contains("show-menu");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

            menuToggle.textContent = isOpen ? "✕" : "☰";

        });

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("show-menu");
                menuToggle.textContent = "☰";
                menuToggle.setAttribute("aria-expanded", "false");

            });

        });

    }

});