/* =========================================================
    Scroll UI Module
    Handles:
    - Header blur effect on scroll
    - Scroll-up button visibility
    - Active navigation link highlighting
============================================================ */
export function initScrollUI() {
    const header = document.getElementById('header');
    const scrollUpButton = document.getElementById('scroll-up');
    const sections = document.querySelectorAll('section[id]');
    const scrollUp = document.getElementById('scroll-up');

    /* =========================================================
    * Map section IDs to their corresponding navigation links.
    * This avoids querying the DOM on every scroll event
    * and gives us O(1) access when determining the active link.
    ============================================================ */
    const navLinks = document.querySelectorAll('.nav__link');
    const navLinkMap = {};

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        // Only process internal anchor links (e.g. #about, #services)
        // Optional chaining prevents runtime errors if href is null
        if (href?.startsWith('#')) {
            navLinkMap[href.replace('#', '')] = link;
        }
    });

    const handleScroll = () => {
        // Cache header height once per scroll execution
        const scrollY = window.scrollY;
        // Used to offset active section detection
        const headerHeight = header?.offsetHeight || 0;

        /* 1. Header blur effect when scrolling down */
        if (header) header.classList.toggle('blur-header', scrollY >= 50);

        /* 2. Show scroll-up button after certain scroll position */
        if (scrollUpButton) scrollUpButton.classList.toggle('show-scroll', scrollY >= 350);

        /* 3. Highlight active navigation link based on current section */
        sections.forEach((section) => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - headerHeight;
            const sectionId = section.id;
            const navLink = navLinkMap[sectionId];

            // Skip if section has no corresponding nav link
            if (!navLink) return;

            const isActive =
                scrollY > sectionTop &&
                scrollY <= sectionTop + sectionHeight;

            navLink.classList.toggle('active-link', isActive);
        });
    };

    /* Attach a single scroll listener for performance */
    window.addEventListener('scroll', handleScroll, { passive: true });
}