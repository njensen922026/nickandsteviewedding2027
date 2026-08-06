(function () {
  'use strict';

  // ----- Mobile nav toggle -----
  var navToggle = document.getElementById('nav-toggle');
  var mainNav = document.getElementById('main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ----- Countdown -----
  var weddingDate = new Date('2027-04-29T00:00:00');
  var daysEl = document.getElementById('cd-days');
  var hoursEl = document.getElementById('cd-hours');
  var minsEl = document.getElementById('cd-mins');
  var secsEl = document.getElementById('cd-secs');

  function updateCountdown() {
    var now = new Date();
    var diff = weddingDate - now;

    if (diff <= 0) {
      daysEl.textContent = hoursEl.textContent = minsEl.textContent = secsEl.textContent = '0';
      return;
    }

    var days = Math.floor(diff / (1000 * 60 * 60 * 24));
    var hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    var mins = Math.floor((diff / (1000 * 60)) % 60);
    var secs = Math.floor((diff / 1000) % 60);

    daysEl.textContent = days;
    hoursEl.textContent = hours;
    minsEl.textContent = mins;
    secsEl.textContent = secs;
  }

  if (daysEl) {
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  // ----- Gallery lightbox -----
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxClose = document.getElementById('lightbox-close');

  document.querySelectorAll('.gallery-item').forEach(function (item) {
    item.addEventListener('click', function () {
      var src = item.getAttribute('data-src');
      lightboxImg.src = src;
      lightboxImg.alt = item.querySelector('img').alt;
      lightbox.classList.add('open');
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightboxImg.src = '';
  }

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });

  // ----- RSVP form (submits to a Google Apps Script Web App, which appends to a Sheet) -----
  // Deploy google-apps-script/Code.gs as a Web App and paste the resulting URL below.
  var SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxDkQ-UXj4lyDg6t3J4MVQFzs8KCoMVEeYWY2f67qZkakIy0Ls3_JcbS8Pru3tovmo/exec';

  var rsvpForm = document.getElementById('rsvp-form');
  var rsvpNote = document.getElementById('rsvp-note');

  if (rsvpForm) {
    rsvpForm.addEventListener('submit', function (e) {
      e.preventDefault();

      if (SCRIPT_URL.indexOf('YOUR_APPS_SCRIPT_WEB_APP_URL') !== -1) {
        rsvpNote.textContent = 'This form is not connected yet — deploy the Apps Script and set SCRIPT_URL in js/script.js.';
        rsvpNote.style.color = '#e6a6a6';
        return;
      }

      var data = new FormData(rsvpForm);

      // Apps Script Web Apps don't return CORS headers, so the response is opaque
      // (mode: 'no-cors'). We can't inspect it — a resolved fetch is our best signal
      // of success; a network-level failure still lands in .catch().
      fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: data
      }).then(function () {
        rsvpForm.reset();
        rsvpForm.innerHTML = '<p class="form-note">Thank you! Your RSVP has been received.</p>';
      }).catch(function () {
        rsvpNote.textContent = 'Something went wrong. Please try again or reach out directly.';
        rsvpNote.style.color = '#e6a6a6';
      });
    });
  }
})();
