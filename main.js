const hamburgerIcon = document.querySelector('.icon-hamburger');
const closeIcon = document.querySelector('.icon-close');
const navToggle = document.querySelector('.mobile-nav-toggle');
const primaryNav = document.querySelector('.primary-navigation');

navToggle.addEventListener('click', () => {
  primaryNav.classList.toggle('aria-expanded');
  hamburgerIcon.classList.toggle('icon-hide');
  closeIcon.classList.toggle('icon-show');
});

document.addEventListener('DOMContentLoaded', function () {
  let swiper = new Swiper('.mySwiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    breakpoints: {
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
    },
  });
});

// error message

const btnSubmit = document.getElementById('submit');
const inputText = document.getElementById('input');
const messageError = document.getElementById('message-error');

btnSubmit.addEventListener('click', (e) => {
  if (!inputText.value) {
    console.log(inputText.value);
    messageError.classList.add('error');
    return;
  }

  let emailReg =
    /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;

  if (!emailReg.test(inputText.value)) {
    messageError.classList.add('error');
  } else {
    messageError.classList.remove('error');
  }
});
