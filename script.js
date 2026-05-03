/* ============================================================
   DALÍ'S LANDSCAPE & CONSTRUCTION — SCRIPT
   ============================================================ */

(function () {
  'use strict';

  /* ── NAV SCROLL ───────────────────────────────────────────── */
  const nav = document.getElementById('nav');

  function handleNavScroll() {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  /* ── MOBILE BURGER ────────────────────────────────────────── */
  const burger     = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');

  burger.addEventListener('click', function () {
    const isOpen = mobileMenu.classList.toggle('open');
    burger.setAttribute('aria-expanded', isOpen);
  });

  // Close on link click
  mobileMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      mobileMenu.classList.remove('open');
    });
  });

  /* ── SCROLL REVEAL ────────────────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal, .reveal-up');

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach(function (el) {
    revealObserver.observe(el);
  });

  /* ── STAT COUNTER ANIMATION ────────────────────────────────── */
  function animateCount(el, end, suffix, duration) {
    var start     = 0;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var val      = Math.floor(progress * end);
      el.textContent = val + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = end + suffix;
    }

    requestAnimationFrame(step);
  }

  var statNums = document.querySelectorAll('.stat__num');
  var statsAnimated = false;

  var statsObserver = new IntersectionObserver(
    function (entries) {
      if (entries[0].isIntersecting && !statsAnimated) {
        statsAnimated = true;
        statNums.forEach(function (el) {
          var raw    = el.textContent.trim();
          var num    = parseInt(raw.replace(/\D/g, ''), 10);
          var suffix = raw.replace(/[0-9]/g, '');
          animateCount(el, num, suffix, 1800);
        });
      }
    },
    { threshold: 0.5 }
  );

  if (statNums.length) {
    statsObserver.observe(statNums[0].closest('.hero__stats') || statNums[0]);
  }

  /* ── FORM SUBMIT ──────────────────────────────────────────── */
  var quoteForm = document.getElementById('quoteForm');

  if (quoteForm) {
    quoteForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var btn  = quoteForm.querySelector('button[type="submit"]');
      var orig = btn.textContent;

      btn.textContent    = 'Sending…';
      btn.style.opacity  = '0.7';
      btn.disabled       = true;

      // Simulate send (replace with real endpoint)
      setTimeout(function () {
        btn.textContent   = '✓ Message Received!';
        btn.style.opacity = '1';
        btn.style.background = '#3a7d44';
        btn.style.borderColor = '#3a7d44';

        quoteForm.querySelectorAll('input, select, textarea').forEach(function (f) {
          f.value = '';
        });

        setTimeout(function () {
          btn.textContent   = orig;
          btn.style.opacity = '1';
          btn.style.background = '';
          btn.style.borderColor = '';
          btn.disabled      = false;
        }, 4000);
      }, 1500);
    });
  }

  /* ── SMOOTH ANCHOR OFFSET (for fixed nav) ──────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      var offset = nav.offsetHeight + 16;
      var top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* ── PHONE LINK FORMAT ─────────────────────────────────────── */
  // Make sure phone links work on tap / click
  document.querySelectorAll('a[href^="tel"]').forEach(function (el) {
    el.style.cursor = 'pointer';
  });

})();