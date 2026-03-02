// Initialize global ScrollReveal animations
export function initScrollReveal() {
    const sr = ScrollReveal({
        origin: 'top',
        distance: '60px',
        duration: 2500,
        delay: 400,
        reset: true
    });

    /* Main sections reveal */
    sr.reveal(
        '.home__data, .home__swiper, .featured__container, .new-books__container, .join__content, .testimonials__container, .footer__container'
    );

    /* Services cards staggered animation */
    sr.reveal('.services__card', {
        interval: 100
    });

    /* Discount section split animation */
    sr.reveal('.discount__content', { origin: 'left' });
    sr.reveal('.discount__media', { origin: 'right' });
}