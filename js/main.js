/* ==========================================================================
   Bugatti Tourbillon · Core Cinema Preloader, Navigation & Scroll Motion (V2)
   ========================================================================== */
(function () {
  'use strict';

  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Preloader */
  var preloader = document.getElementById('preloader');
  var preSweep = document.getElementById('preloaderSweep');
  if (preloader) {
    if (prefersReduced) {
      preloader.classList.add('is-done');
    } else {
      requestAnimationFrame(function () {
        if (preSweep) preSweep.style.strokeDashoffset = '0';
      });
      var closePre = function () { preloader.classList.add('is-done'); };
      setTimeout(closePre, 620);
      preloader.addEventListener('click', closePre);
    }
  }

  /* 2. Minimal Top Header Scroll State */
  var header = document.getElementById('siteHeader');
  function syncHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', (window.scrollY || window.pageYOffset) > 40);
  }
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  /* 3. Scroll-Illuminated Manifesto Lines */
  var lines = Array.prototype.slice.call(document.querySelectorAll('.manifesto__line'));
  function syncManifesto() {
    if (!lines.length) return;
    var triggerY = window.innerHeight * 0.78;
    lines.forEach(function (line) {
      var r = line.getBoundingClientRect();
      line.classList.toggle('is-lit', r.top < triggerY);
    });
  }
  window.addEventListener('scroll', syncManifesto, { passive: true });
  syncManifesto();

  /* 4. Fullscreen Menu Overlay */
  var menuBtn = document.getElementById('menuBtn');
  var overlay = document.getElementById('indexOverlay');
  var closeBtn = document.getElementById('closeMenuBtn');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.index-link'));

  function setMenu(open) {
    if (!overlay || !menuBtn) return;
    overlay.classList.toggle('is-open', open);
    if (open) overlay.removeAttribute('hidden');
    else overlay.setAttribute('hidden', '');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (menuBtn) menuBtn.addEventListener('click', function () { setMenu(!(overlay && overlay.classList.contains('is-open'))); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setMenu(false); });
  navLinks.forEach(function (l) { l.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay && overlay.classList.contains('is-open')) setMenu(false);
  });

  /* 5. Smooth Reveals (Fade & Curtain) with Scroll Fallback */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal-fade, .reveal-curtain'));
  function revealVisible() {
    var vh = window.innerHeight || 900;
    reveals.forEach(function (el) {
      if (el.classList.contains('is-in')) return;
      if (el.getBoundingClientRect().top <= vh * 1.05) el.classList.add('is-in');
    });
  }
  if (!prefersReduced && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -4% 0px', threshold: 0.02 });
    reveals.forEach(function (el) { io.observe(el); });
    window.addEventListener('scroll', revealVisible, { passive: true });
    revealVisible();
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* 6. Viewport-Aware Video Autoplay / Pause */
  var videos = Array.prototype.slice.call(document.querySelectorAll('video'));
  if ('IntersectionObserver' in window && videos.length) {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var v = entry.target;
        var parentLayer = v.closest('.cinema-stage__layer');
        var layerActive = !parentLayer || parentLayer.classList.contains('is-active');
        if (entry.isIntersecting && layerActive) {
          var p = v.play();
          if (p && p.catch) p.catch(function () {});
        } else {
          v.pause();
        }
      });
    }, { threshold: 0.1 });
    videos.forEach(function (v) { vio.observe(v); });
  }

  /* 7. Restrained Scroll Parallax on Full-Bleed Cinema Visuals */
  var parallaxEls = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
  if (!prefersReduced && parallaxEls.length) {
    var pxPending = false;
    var updateParallax = function () {
      pxPending = false;
      var vh = window.innerHeight || 900;
      parallaxEls.forEach(function (el) {
        var host = el.closest('section, .cinema-stage, .fullbleed-photo, .atelier-spread') || el.parentElement;
        if (!host) return;
        var rect = host.getBoundingClientRect();
        if (rect.bottom < -60 || rect.top > vh + 60) return;
        var progress = (rect.top + rect.height * 0.5 - vh * 0.5) / (vh + rect.height);
        var shift = Math.max(-14, Math.min(14, progress * 24));
        el.style.setProperty('--px-y', shift.toFixed(1) + 'px');
      });
    };
    window.addEventListener('scroll', function () {
      if (!pxPending) {
        pxPending = true;
        requestAnimationFrame(updateParallax);
      }
    }, { passive: true });
    updateParallax();
  }

  /* 8. One-Shot Numeric Roll-Up on Key Statistics */
  var countEls = Array.prototype.slice.call(document.querySelectorAll('[data-count]'));
  if (!prefersReduced && countEls.length && 'IntersectionObserver' in window) {
    var animateCount = function (el) {
      var target = parseFloat(el.getAttribute('data-count'));
      if (isNaN(target)) return;
      var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      var prefix = el.getAttribute('data-prefix') || '';
      var suffixHtml = el.getAttribute('data-suffix') || '';
      var useComma = el.getAttribute('data-comma') === 'true';
      var start = performance.now();
      var dur = 850;
      var frame = function (now) {
        var t = Math.min(1, (now - start) / dur);
        var eased = 1 - Math.pow(1 - t, 3);
        var val = target * eased;
        var str = decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
        if (useComma && decimals === 0) str = Number(str).toLocaleString('en-US');
        el.innerHTML = prefix + str + suffixHtml;
        if (t < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    };
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });
    countEls.forEach(function (el) { cio.observe(el); });
  }
})();
