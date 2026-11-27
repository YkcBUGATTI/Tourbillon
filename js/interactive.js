/* ==========================================================================
   Bugatti Tourbillon · Full-Bleed Stage Switchers, Carousel & Spec Ledger (V2)
   ========================================================================== */
(function () {
  'use strict';

  /* ========================================================================
     1. REUSABLE 100VW FULL-BLEED CINEMA STAGE SWITCHER
        Used in Design, Powertrain Hardware, and Aero Regimes
     ======================================================================== */
  var stages = Array.prototype.slice.call(document.querySelectorAll('[data-stage]'));
  stages.forEach(function (stage) {
    var tabs = Array.prototype.slice.call(stage.querySelectorAll('.stage-tab'));
    var layers = Array.prototype.slice.call(stage.querySelectorAll('.cinema-stage__layer'));
    var titleEl = stage.querySelector('[data-stage-title]');
    var copyEl = stage.querySelector('[data-stage-copy]');
    if (titleEl) titleEl.classList.add('stage-swap-text');
    if (copyEl) copyEl.classList.add('stage-swap-text');
    var swapTimer = null;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var key = tab.getAttribute('data-target');
        tabs.forEach(function (t) { t.classList.toggle('is-active', t === tab); });

        layers.forEach(function (layer) {
          var active = layer.getAttribute('data-layer') === key;
          layer.classList.toggle('is-active', active);
          var vid = layer.querySelector('video');
          if (vid) {
            if (active) {
              var p = vid.play();
              if (p && p.catch) p.catch(function () {});
            } else {
              vid.pause();
            }
          }
        });

        var nextTitle = tab.getAttribute('data-title');
        var nextCopy = tab.getAttribute('data-copy');
        if (swapTimer) clearTimeout(swapTimer);
        if (titleEl) titleEl.classList.add('is-swapping');
        if (copyEl) copyEl.classList.add('is-swapping');
        swapTimer = setTimeout(function () {
          if (titleEl && nextTitle) {
            titleEl.textContent = nextTitle;
            titleEl.classList.remove('is-swapping');
          }
          if (copyEl && nextCopy) {
            copyEl.textContent = nextCopy;
            copyEl.classList.remove('is-swapping');
          }
        }, 140);
      });
    });
  });

  /* ========================================================================
     2. HERITAGE 3-COLUMN EVOLUTION SELECTOR
     ======================================================================== */
  var evoCols = Array.prototype.slice.call(document.querySelectorAll('.evo-col'));
  evoCols.forEach(function (col) {
    col.addEventListener('click', function () {
      evoCols.forEach(function (c) { c.classList.toggle('is-active', c === col); });
    });
  });

  /* ========================================================================
     3. SEAMLESS BLACK DESIGNER SKETCH PROJECTION SWITCHER
     ======================================================================== */
  var sketchBtns = Array.prototype.slice.call(document.querySelectorAll('.sketch-tab-btn'));
  var sketchWrap = document.getElementById('sketchCanvasWrap');
  var sketchImg = document.getElementById('sketchImg');
  var sketchTitle = document.getElementById('sketchTitle');
  var sketchDesc = document.getElementById('sketchDesc');

  if (sketchBtns.length && sketchImg && sketchWrap) {
    sketchBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        sketchBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        sketchImg.src = btn.getAttribute('data-src');
        sketchImg.alt = btn.getAttribute('data-title') || '';
        sketchWrap.classList.toggle('is-letterbox', btn.getAttribute('data-crop') === 'letterbox');
        if (sketchTitle) sketchTitle.textContent = btn.getAttribute('data-title') || '';
        if (sketchDesc) sketchDesc.textContent = btn.getAttribute('data-desc') || '';
      });
    });
  }

  /* ========================================================================
     4. POWERTRAIN SLEEK RPM OUTPUT SCRUBBER BAR
     ======================================================================== */
  var ptSlider = document.getElementById('ptRpmSlider');
  var ptValRpm = document.getElementById('ptValRpm');
  var ptValV16 = document.getElementById('ptValV16');
  var ptValEv = document.getElementById('ptValEv');
  var ptValTotal = document.getElementById('ptValTotal');
  var ptBarV16 = document.getElementById('ptBarV16');
  var ptBarEv = document.getElementById('ptBarEv');

  function updatePowerBar(rpm) {
    var x = Math.max(0, Math.min(1, (rpm - 1000) / 8000));
    var v16Hp = Math.round(115 + 885 * Math.pow(x, 0.96));
    var evHp = Math.round(800 * (1 - Math.exp(-3.4 * (x + 0.14))));
    var totalHp = Math.min(1800, v16Hp + evHp);

    if (ptValRpm) ptValRpm.textContent = rpm.toLocaleString('en-US') + ' rpm';
    if (ptValV16) ptValV16.textContent = v16Hp.toLocaleString('en-US') + ' hp';
    if (ptValEv) ptValEv.textContent = evHp.toLocaleString('en-US') + ' hp';
    if (ptValTotal) ptValTotal.textContent = totalHp.toLocaleString('en-US') + ' hp';

    if (ptBarV16) ptBarV16.style.width = ((v16Hp / 1800) * 100).toFixed(1) + '%';
    if (ptBarEv) ptBarEv.style.width = ((Math.max(0, totalHp - v16Hp) / 1800) * 100).toFixed(1) + '%';
    if (ptSlider) ptSlider.style.setProperty('--pct', (x * 100).toFixed(1) + '%');
  }

  if (ptSlider) {
    ptSlider.addEventListener('input', function () {
      updatePowerBar(Number(ptSlider.value));
    });
    updatePowerBar(Number(ptSlider.value));
  }

  /* ========================================================================
     5. ATELIER BESPOKE VS EQUIPE PUR SANG TOGGLE
     ======================================================================== */
  var atelierTabs = Array.prototype.slice.call(document.querySelectorAll('[data-atelier-tab]'));
  var atelierPanels = Array.prototype.slice.call(document.querySelectorAll('[data-atelier-panel]'));
  atelierTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var target = tab.getAttribute('data-atelier-tab');
      atelierTabs.forEach(function (t) { t.classList.toggle('is-active', t === tab); });
      atelierPanels.forEach(function (p) {
        p.hidden = p.getAttribute('data-atelier-panel') !== target;
      });
    });
  });

  /* ========================================================================
     6. IMAX WORLD PREMIERE CAROUSEL & LIGHTBOX
     ======================================================================== */
  var lightbox = document.getElementById('lightbox');
  var lbImg = document.getElementById('lightboxImg');
  var lbTitle = document.getElementById('lightboxTitle');
  var lbDesc = document.getElementById('lightboxDesc');
  var lbClose = document.getElementById('lightboxClose');

  function openLightbox(src, title, desc) {
    if (!lightbox || !lbImg) return;
    lbImg.src = src;
    lbImg.alt = title || '';
    if (lbTitle) lbTitle.textContent = title || '';
    if (lbDesc) lbDesc.textContent = desc || '';
    lightbox.classList.add('is-open');
    lightbox.removeAttribute('hidden');
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('hidden', '');
  }

  if (sketchWrap && sketchImg) {
    sketchWrap.addEventListener('click', function () {
      openLightbox(sketchImg.src, sketchTitle ? sketchTitle.textContent : '', sketchDesc ? sketchDesc.textContent : '');
    });
  }

  var track = document.getElementById('imaxTrack');
  if (track) {
    var carouselWrap = track.closest('.world-carousel-wrap');
    var origSlides = Array.prototype.slice.call(track.querySelectorAll('.imax-slide'));
    var prevBtn = document.getElementById('worldPrevBtn');
    var nextBtn = document.getElementById('worldNextBtn');
    var playBtn = document.getElementById('worldPlayBtn');
    var worldCounter = document.getElementById('worldCounter');
    var progEl = document.getElementById('worldProgressBar');
    var reducedQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

    if (origSlides.length) {
      var origCount = origSlides.length;
      var reel = document.createElement('div');
      reel.className = 'imax-reel';

      origSlides.forEach(function (s) {
        reel.appendChild(s);
      });
      origSlides.forEach(function (s) {
        var clone = s.cloneNode(true);
        clone.classList.add('is-clone');
        clone.setAttribute('aria-hidden', 'true');
        clone.setAttribute('tabindex', '-1');
        var cImg = clone.querySelector('img');
        if (cImg) cImg.loading = 'eager';
        reel.appendChild(clone);
      });
      track.appendChild(reel);

      var firstClone = reel.children[origCount] || null;
      var loopWidth = 0;
      var offset = 0;
      var currentSpeed = 0;
      var nudgeDelta = 0;
      var inView = !('IntersectionObserver' in window);
      var isDragging = false;
      var userPaused = false;
      var lastTs = 0;
      var rafId = null;

      function pad2(n) {
        return n < 10 ? '0' + n : String(n);
      }

      function isReducedMotion() {
        return !!(reducedQuery && reducedQuery.matches);
      }

      function isLightboxOpen() {
        return !!(lightbox && (lightbox.classList.contains('is-open') || !lightbox.hasAttribute('hidden')));
      }

      function getBaseSpeed() {
        return window.innerWidth <= 600 ? 36 : 56;
      }

      function wrapOffset(v) {
        if (loopWidth <= 0) return 0;
        var r = v % loopWidth;
        return r < 0 ? r + loopWidth : r;
      }

      function applyVisual() {
        if (loopWidth <= 0) return;
        reel.style.transform = 'translate3d(' + (-offset).toFixed(2) + 'px, 0, 0)';
        if (progEl) {
          progEl.style.setProperty('--prog', (offset / loopWidth).toFixed(4));
        }
        if (worldCounter) {
          var stepW = loopWidth / origCount;
          if (stepW > 0) {
            var activeIdx = Math.floor(wrapOffset(offset + stepW * 0.35) / stepW) % origCount;
            worldCounter.textContent = pad2(activeIdx + 1) + ' / ' + pad2(origCount);
          }
        }
      }

      function measureLoop() {
        var prevLoop = loopWidth;
        var nextLoop = 0;
        if (firstClone && origSlides[0]) {
          nextLoop = firstClone.offsetLeft - origSlides[0].offsetLeft;
        }
        if (nextLoop > 10) {
          if (prevLoop > 10 && Math.abs(prevLoop - nextLoop) > 1) {
            offset = wrapOffset(offset * (nextLoop / prevLoop));
          }
          loopWidth = nextLoop;
          applyVisual();
        }
      }

      function shouldCruise() {
        return (
          origCount > 1 &&
          inView &&
          !document.hidden &&
          !userPaused &&
          !isDragging &&
          !isLightboxOpen() &&
          !isReducedMotion()
        );
      }

      function wakeLoop() {
        if (rafId === null) {
          lastTs = performance.now();
          rafId = requestAnimationFrame(onFrame);
        }
      }

      function onFrame(now) {
        rafId = null;
        if (loopWidth <= 0) measureLoop();
        if (!lastTs) lastTs = now;
        var dt = Math.min(0.05, Math.max(0, (now - lastTs) / 1000));
        lastTs = now;

        var targetSpeed = shouldCruise() ? getBaseSpeed() : 0;
        currentSpeed += (targetSpeed - currentSpeed) * Math.min(1, dt * 10);
        if (Math.abs(currentSpeed - targetSpeed) < 0.25) {
          currentSpeed = targetSpeed;
        }

        if (Math.abs(nudgeDelta) > 0.3) {
          var nudgeStep = nudgeDelta * Math.min(1, dt * 8);
          offset = wrapOffset(offset + nudgeStep);
          nudgeDelta -= nudgeStep;
        } else if (nudgeDelta !== 0) {
          offset = wrapOffset(offset + nudgeDelta);
          nudgeDelta = 0;
        }

        if (currentSpeed > 0) {
          offset = wrapOffset(offset + currentSpeed * dt);
        }

        applyVisual();

        if (shouldCruise() || currentSpeed > 0.25 || Math.abs(nudgeDelta) > 0.3) {
          rafId = requestAnimationFrame(onFrame);
        }
      }

      function syncState() {
        var cruising = shouldCruise();
        if (carouselWrap) {
          carouselWrap.classList.toggle('is-paused', !cruising);
        }
        if (playBtn) {
          playBtn.classList.toggle('is-paused', userPaused);
          playBtn.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
          var lbl = userPaused
            ? (playBtn.getAttribute('data-lbl-play') || 'Resume gallery autoplay')
            : (playBtn.getAttribute('data-lbl-pause') || 'Pause gallery autoplay');
          playBtn.setAttribute('aria-label', lbl);
        }
        if (cruising || currentSpeed > 0.25 || Math.abs(nudgeDelta) > 0.3) {
          wakeLoop();
        }
      }

      function nudgeBy(dir) {
        measureLoop();
        if (loopWidth <= 0) return;
        var stepW = loopWidth / origCount;
        if (isReducedMotion()) {
          offset = wrapOffset(offset + dir * stepW);
          applyVisual();
          return;
        }
        nudgeDelta += dir * stepW;
        wakeLoop();
      }

      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          nudgeBy(-1);
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          nudgeBy(1);
        });
      }

      if (playBtn) {
        playBtn.addEventListener('click', function () {
          userPaused = !userPaused;
          syncState();
        });
      }

      if (carouselWrap) {
        carouselWrap.addEventListener('keydown', function (e) {
          if (isLightboxOpen()) return;
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            nudgeBy(1);
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            nudgeBy(-1);
          }
        });
      }

      var dragLastX = 0;
      var dragMoved = 0;
      var capturedDrag = false;
      var suppressClickUntil = 0;

      track.addEventListener('dragstart', function (e) {
        e.preventDefault();
      });

      track.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        isDragging = true;
        dragLastX = e.clientX;
        dragMoved = 0;
        capturedDrag = false;
        nudgeDelta = 0;
        currentSpeed = 0;
        track.classList.add('is-dragging');
        syncState();
      });

      window.addEventListener('pointermove', function (e) {
        if (!isDragging) return;
        var dx = e.clientX - dragLastX;
        dragLastX = e.clientX;
        dragMoved += Math.abs(dx);
        if (!capturedDrag && dragMoved > 6 && track.setPointerCapture) {
          capturedDrag = true;
          try { track.setPointerCapture(e.pointerId); } catch (_) {}
        }
        offset = wrapOffset(offset - dx);
        applyVisual();
      }, { passive: true });

      function endDrag(e) {
        if (!isDragging) return;
        isDragging = false;
        track.classList.remove('is-dragging');
        if (capturedDrag && track.releasePointerCapture && e && e.pointerId !== undefined) {
          try { track.releasePointerCapture(e.pointerId); } catch (_) {}
        }
        capturedDrag = false;
        if (dragMoved > 8) {
          suppressClickUntil = performance.now() + 240;
        }
        syncState();
      }

      window.addEventListener('pointerup', endDrag, { passive: true });
      window.addEventListener('pointercancel', endDrag, { passive: true });

      track.addEventListener('click', function (e) {
        if (performance.now() < suppressClickUntil) {
          e.preventDefault();
          e.stopPropagation();
        }
      }, true);

      track.addEventListener('wheel', function (e) {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
          e.preventDefault();
          nudgeDelta = 0;
          offset = wrapOffset(offset + e.deltaX);
          applyVisual();
        }
      }, { passive: false });

      reel.addEventListener('click', function (ev) {
        if (performance.now() < suppressClickUntil) return;
        var slide = ev.target.closest('.imax-slide');
        if (!slide) return;
        var img = slide.querySelector('img');
        var h3 = slide.querySelector('h3');
        var p = slide.querySelector('p');
        if (img) openLightbox(img.src, h3 ? h3.textContent : '', p ? p.textContent : '');
      });

      if ('IntersectionObserver' in window) {
        var obsTarget = carouselWrap || track;
        var trackObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting !== inView) {
              inView = entry.isIntersecting;
              if (inView) measureLoop();
              syncState();
            }
          });
        }, { threshold: 0.1 });
        trackObserver.observe(obsTarget);
      }

      if ('ResizeObserver' in window) {
        var reelObserver = new ResizeObserver(measureLoop);
        reelObserver.observe(reel);
      }
      window.addEventListener('resize', measureLoop);

      if (lightbox && 'MutationObserver' in window) {
        var lbObserver = new MutationObserver(syncState);
        lbObserver.observe(lightbox, { attributes: true, attributeFilter: ['class', 'hidden'] });
      }

      document.addEventListener('visibilitychange', syncState);
      if (reducedQuery && reducedQuery.addEventListener) {
        reducedQuery.addEventListener('change', syncState);
      }

      measureLoop();
      syncState();
    }
  }

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
    });
  }

  /* ========================================================================
     7. DRIVING MODES & SPEC LEDGER FILTER
     ======================================================================== */
  var modeBtns = Array.prototype.slice.call(document.querySelectorAll('.mode-btn'));
  modeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      modeBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
    });
  });

  var specTabs = Array.prototype.slice.call(document.querySelectorAll('.spec-tab'));
  var specItems = Array.prototype.slice.call(document.querySelectorAll('.ledger-item'));
  specTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var cat = tab.getAttribute('data-cat');
      specTabs.forEach(function (t) { t.classList.toggle('is-active', t === tab); });
      specItems.forEach(function (item) {
        item.hidden = (cat !== 'all') && (item.getAttribute('data-cat') !== cat);
      });
    });
  });
})();
