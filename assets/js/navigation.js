/* =========================================================
    Mobile Navigation Module
    Handles:
    - Open / Close mobile menu
    - Overlay background
    - Accessibility attributes
    - Keyboard support (Escape key)
============================================================ */
export function initNavigation() {
    const navMenu = document.getElementById("nav-menu");
    const navOpenButton = document.getElementById("nav-toggle");
    const navCloseButton = document.getElementById("nav-close");
    const navLinks = document.querySelectorAll('.nav__link');

    if (navMenu && navOpenButton && navCloseButton) {
        // Constants
        const ACTIVE_CLASS = "nav__menu--active";

        // Check if menu is currently ope
        const isMenuOpen = () => navMenu.classList.contains(ACTIVE_CLASS);

        // Open menu: add classes and accessibility attributes
        const openMenu = () => {
            if (!isMenuOpen()) {
                navMenu.classList.add(ACTIVE_CLASS);
                navOpenButton.setAttribute("aria-expanded", "true");
                navMenu.setAttribute("aria-hidden", "false");
                const firstLink = navMenu.querySelector(".nav__link");
                firstLink?.focus();
            }
        };

        // Close menu: remove classes and reset accessibility attributes
        const closeMenu = () => {
            if (isMenuOpen()) {
                navMenu.classList.remove(ACTIVE_CLASS);
                navOpenButton.setAttribute("aria-expanded", "false");
                navMenu.setAttribute("aria-hidden", "true");
                navOpenButton.focus();
            }
        };

        /* ========= Event Listeners ========= */
        // Open menu on hamburger button click
        navOpenButton.addEventListener("click", openMenu);

        // Close menu on "X" button click
        navCloseButton.addEventListener("click", closeMenu);

        // Close menu on Escape key
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && isMenuOpen()) {
                closeMenu();
            }
        });

        // Close menu when clicking any navigation link
        navLinks.forEach(link => {
            link.addEventListener('click', closeMenu);
        });
    }
}