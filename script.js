/*
 * Quanum LLC — minimal site JavaScript.
 * Two small, self-contained behaviors:
 *   1. Mobile menu open/close (keyboard accessible).
 *   2. Footer copyright year kept current automatically.
 * No analytics, tracking, or third-party code.
 */
(function () {
  'use strict';

  /* ---- Mobile menu ---- */
  var toggle = document.getElementById('menuToggle');
  var mobileNav = document.getElementById('mobileNav');

  if (toggle && mobileNav) {
    var closeMenu = function () {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
      mobileNav.hidden = true;
    };

    var openMenu = function () {
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close menu');
      mobileNav.hidden = false;
      var firstLink = mobileNav.querySelector('a');
      if (firstLink) {
        firstLink.focus();
      }
    };

    toggle.addEventListener('click', function () {
      var isOpen = toggle.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close on Escape, and return focus to the toggle button.
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        toggle.focus();
      }
    });

    // Close after choosing a link, and if the window is resized past the
    // mobile breakpoint while the menu is open.
    mobileNav.addEventListener('click', function (event) {
      if (event.target.tagName === 'A') {
        closeMenu();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 720 && toggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
      }
    });
  }

  /* ---- Footer year ---- */
  /* Footer reads "© 2021–<current year>". 2021 is fixed in the HTML;
     this only keeps the end year current. */
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
