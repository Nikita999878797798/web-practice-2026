import Swiper from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';

const reasonsSliderEl = document.querySelector('.reasons__slider');

if (reasonsSliderEl) {
  new Swiper(reasonsSliderEl, {
    modules: [Navigation, Pagination],
    slidesPerView: 1,
    spaceBetween: 20,
    pagination: {
      el: '.reasons__pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.reasons__arrow--next',
      prevEl: '.reasons__arrow--prev',
    },
    breakpoints: {
      577: {
        slidesPerView: 2,
        spaceBetween: 24,
      },
      1025: {
        slidesPerView: 3,
        spaceBetween: 32,
      },
    },
  });
}
