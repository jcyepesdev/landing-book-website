// swiperHome.js
// =========================================================
// Home Swiper Module
// Initializes Swiper carousel for home section
// =========================================================

export function initSwiperHome() {
  const swiperHome = new Swiper(".home__swiper", {
    loop: true,
    spaceBetween: -24,
    grabCursor: true,
    slidesPerView: "auto",
    centeredSlides: "auto",

    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },

    breakpoints: {
      1220: {
        spaceBetween: -32,
      },
    },
  });

  return swiperHome;
}

export function initSwiperFeatured() {
  const swiperHome = new Swiper(".featured__swiper", {
    loop: true,
    spaceBetween: 16,
    grabCursor: false,

    // Default: show 1 slide on very small screens
    slidesPerView: 1,
    centeredSlides: false,

    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },

    // Responsive breakpoints
    breakpoints: {
      // ≥ 576px → show 2 slides
      576: {
        slidesPerView: 2,
        centeredSlides: false,
      },
      // ≥ 1000px → show 3 slides
      980: {
        slidesPerView: 3,
        centeredSlides: false,
      },
      // ≥ 1150px → show max 4 slides
      1150: {
        slidesPerView: 4,
        centeredSlides: false,
      },
    },
  });

  return swiperHome;
}


// Initialize Swiper for new books section
export function initSwiperNewBooks() {
  const swiperNewBooks = new Swiper('.new-books__slider', {
    loop: true,
    slidesPerView: 'auto',
    spaceBetween: 16,
    // grabCursor: false,

    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },

    breakpoints: {
      1150: {
        slidesPerView: 3,
        spaceBetween: 24,
      },
      630: {
        slidesPerView: 2,
        spaceBetween: 24,
      },
      // 1024: {
      //   slidesPerView: 4,
      //   spaceBetween: 32,
      // }
    }
  });

  return swiperNewBooks;
}

// Initialize testimonials slider
export function initSwiperTestimonials() {
  const swiperTestimonials = new Swiper('.testimonials__slider', {
    slidesPerView: 'auto',
    spaceBetween: 16,
    loop: true,

    breakpoints: {
      768: {
        slidesPerView: 2,
        spaceBetween: 24,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 32,
      }
    },

    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
  });

  return swiperTestimonials;
};