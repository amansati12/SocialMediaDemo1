/* ============================================================
   slider.js — Swiper Carousel Initialization
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Reels Swiper ---- */
  if (document.querySelector('.reels-swiper')) {
    new Swiper('.reels-swiper', {
      slidesPerView: 1,
      spaceBetween: 20,
      centeredSlides: true,
      loop: true,
      grabCursor: true,
      effect: 'coverflow',
      coverflowEffect: {
        rotate: 8,
        stretch: 0,
        depth: 120,
        modifier: 1.5,
        slideShadows: false,
      },
      pagination: {
        el: '.reels-swiper .swiper-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.reels-next',
        prevEl: '.reels-prev',
      },
      breakpoints: {
        640: { slidesPerView: 2, spaceBetween: 24 },
        992: { slidesPerView: 3, spaceBetween: 30 },
      },
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
    });
  }

});
