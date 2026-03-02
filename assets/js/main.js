/* =========================================================
    Entry point
    Initializes all modules: navigation, scroll UI, modals
============================================================ */

import { initNavigation } from "./navigation.js";
import { initScrollUI } from "./scrollUI.js";
import { initModal } from "./modal.js";
import { initSwiperHome, initSwiperFeatured, initSwiperNewBooks, initSwiperTestimonials } from "./swiper.js";
import { initThemeToggle } from "./theme.js";
import { initScrollReveal } from './scrollreveal.js';


// Initialize navigation
initNavigation();

// Initialize scroll-related UI
initScrollUI();

// Initialize modals
initModal({
    modalId: "search-content",
    openButtonId: "search-button",
    closeButtonId: "search-close",
    activeClass: "search--active",
});

// Login modal: focus on second element (ej. password input)
initModal({
    modalId: "login-content",
    openButtonId: "login-button",
    closeButtonId: "login-close",
    activeClass: "login--active",
});


/* =========================================================
    Handle Dynamic Year
============================================================ */
// const copyYear = document.getElementById('year');
// if (copyYear) copyYear.textContent = new Date().getFullYear();

// Initialize Swiper for Home carrusel
initSwiperHome();

// Initialize theme toggle
initThemeToggle();

// Initialize Swiper for Featured carrusel
initSwiperFeatured();

// Initialize Swiper for new books carrusel
initSwiperNewBooks();

// Initialize testimonials slider
initSwiperTestimonials();


/* =========================================================
    Handle Dynamic Year
============================================================ */
const copyYear = document.getElementById('year');
if (copyYear) copyYear.textContent = new Date().getFullYear();


/* =========================================================
    Initializes ScrollReveal animations
============================================================ */
initScrollReveal();