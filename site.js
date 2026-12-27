/* Shakra — small progressive enhancements. No dependencies. */
(function () {
  'use strict';

  /* ---------- mobile menu ---------- */
  var btn = document.querySelector('.menu-btn');
  var panel = document.getElementById('mobile-nav');
  if (btn && panel) {
    btn.addEventListener('click', function () {
      var open = panel.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    panel.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        panel.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- reveal on scroll ---------- */
  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (items.length) {
    if (!('IntersectionObserver' in window) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach(function (el) { el.classList.add('in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            io.unobserve(en.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      items.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- copy the order email ---------- */
  var copyBtns = document.querySelectorAll('[data-copy]');
  Array.prototype.forEach.call(copyBtns, function (b) {
    b.addEventListener('click', function () {
      var text = b.getAttribute('data-copy');
      var done = function () {
        var old = b.textContent;
        b.textContent = 'تم النسخ';
        b.classList.add('done');
        setTimeout(function () {
          b.textContent = old;
          b.classList.remove('done');
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  });

  /* ---------- year ---------- */
  var y = document.getElementById('year');
  if (y) { y.textContent = String(new Date().getFullYear()); }

  /* ---------- visit counter: no cookies, no personal data ---------- */
  try {
    if (navigator.doNotTrack !== '1' && window.doNotTrack !== '1') {
      var NS = 'shakra-company';
      var pad = function (n) { return (n < 10 ? '0' : '') + n; };
      var bump = function (key) {
        fetch('https://abacus.jasoncameron.dev/hit/' + NS + '/' + key,
          { cache: 'no-store', credentials: 'omit', keepalive: true }).catch(function () {});
      };
      var d = new Date();
      bump('visits');
      setTimeout(function () {
        bump('d-' + d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()));
      }, 1500);
    }
  } catch (e) {}
})();
