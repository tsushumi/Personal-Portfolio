'use strict';

/* MOBILE NAV TOGGLE */
const navToggle = document.querySelector('[data-nav-toggle]');
const navRight = document.querySelector('[data-nav-right]');

navToggle.addEventListener('click', () => {
  const isOpen = navRight.classList.toggle('open');
  navToggle.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

document.querySelectorAll('[data-nav-right] .nav-list a').forEach(link => {
  link.addEventListener('click', () => {
    navRight.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
  });
});

/* DARK / LIGHT THEME TOGGLE */
const themeToggle = document.querySelector('[data-theme-toggle]');

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  themeToggle.textContent = document.body.classList.contains('light') ? '☀️' : '🌙';
});

/* BACK TO TOP BUTTON */
const backToTop = document.querySelector('[data-back-to-top]');

window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 500);
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* CONTACT FORM (visual only — no data is actually sent anywhere) */
const contactForm = document.querySelector('[data-form]');
const formInputs = document.querySelectorAll('[data-form-input]');
const formBtn = document.querySelector('[data-form-btn]');
const formStatus = document.querySelector('[data-form-status]');

// enable submit button only once every field is valid
formInputs.forEach(input => {
  input.addEventListener('input', () => {
    formBtn.disabled = !contactForm.checkValidity();
  });
});

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  formStatus.textContent = 'Thanks — this is a demo form, no message was actually sent.';
  contactForm.reset();
  formBtn.disabled = true;
});
