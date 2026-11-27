/* ==========================================================================
   Bugatti Tourbillon · Interactive Swiss Mechanical Instrument Cluster (V2)
   Borderless Concepto Skeletonised Titanium Cluster on Pure #000000
   ========================================================================== */
(function () {
  'use strict';

  var mount = document.getElementById('horologyClusterMount');
  if (!mount) return;

  var isEn = (document.documentElement.lang || '').toLowerCase().startsWith('en');

  var NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs, parent) {
    var node = document.createElementNS(NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        node.setAttribute(k, attrs[k]);
      });
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function polar(cx, cy, r, deg) {
    var rad = (deg - 90) * Math.PI / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad)
    };
  }

  function arcPath(cx, cy, r, startDeg, endDeg) {
    var s = polar(cx, cy, r, startDeg);
    var e = polar(cx, cy, r, endDeg);
    var large = (endDeg - startDeg) <= 180 ? 0 : 1;
    return 'M ' + s.x.toFixed(2) + ' ' + s.y.toFixed(2) + ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + e.x.toFixed(2) + ' ' + e.y.toFixed(2);
  }

  function gearPath(cx, cy, rOuter, rInner, teeth) {
    var d = [];
    var step = (Math.PI * 2) / teeth;
    for (var i = 0; i < teeth; i++) {
      var a0 = i * step;
      var a1 = a0 + step * 0.22;
      var a2 = a0 + step * 0.34;
      var a3 = a0 + step * 0.66;
      var a4 = a0 + step * 0.78;
      var pts = [
        [cx + rInner * Math.cos(a0), cy + rInner * Math.sin(a0)],
        [cx + rInner * Math.cos(a1), cy + rInner * Math.sin(a1)],
        [cx + rOuter * Math.cos(a2), cy + rOuter * Math.sin(a2)],
        [cx + rOuter * Math.cos(a3), cy + rOuter * Math.sin(a3)],
        [cx + rInner * Math.cos(a4), cy + rInner * Math.sin(a4)]
      ];
      pts.forEach(function (pt, idx) {
        d.push((i === 0 && idx === 0 ? 'M' : 'L') + pt[0].toFixed(2) + ' ' + pt[1].toFixed(2));
      });
    }
    d.push('Z');
    return d.join(' ');
  }

  var svg = el('svg', {
    viewBox: '0 0 1200 540',
    class: 'horology-svg',
    role: 'img',
    'aria-label': isEn ? 'Bugatti Tourbillon Concepto Mechanical Instrument Cluster' : '布加迪 Tourbillon Concepto 机械仪表盘'
  }, mount);

  var defs = el('defs', null, svg);

  var bezelGrad = el('linearGradient', { id: 'tiBezel', x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#DDE2E8' }, bezelGrad);
  el('stop', { offset: '35%', 'stop-color': '#7A828E' }, bezelGrad);
  el('stop', { offset: '65%', 'stop-color': '#C5CBD3' }, bezelGrad);
  el('stop', { offset: '100%', 'stop-color': '#49505A' }, bezelGrad);

  var dialFace = el('radialGradient', { id: 'dialBg', cx: '50%', cy: '45%', r: '60%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#181E27' }, dialFace);
  el('stop', { offset: '70%', 'stop-color': '#0C1016' }, dialFace);
  el('stop', { offset: '100%', 'stop-color': '#040507' }, dialFace);

  var sapphireGlow = el('linearGradient', { id: 'sapphireShine', x1: '0%', y1: '0%', x2: '0%', y2: '100%' }, defs);
  el('stop', { offset: '0%', 'stop-color': 'rgba(255,255,255,0.16)' }, sapphireGlow);
  el('stop', { offset: '45%', 'stop-color': 'rgba(139,184,201,0.03)' }, sapphireGlow);
  el('stop', { offset: '100%', 'stop-color': 'rgba(255,255,255,0)' }, sapphireGlow);

  /* Sculpted titanium cluster frame */
  el('path', {
    d: 'M 140 180 C 210 120, 355 125, 420 96 C 500 50, 700 50, 780 96 C 845 125, 990 120, 1060 180 C 1130 240, 1130 375, 1045 430 C 975 470, 845 445, 765 462 C 670 495, 530 495, 435 462 C 355 445, 225 470, 155 430 C 70 375, 70 240, 140 180 Z',
    fill: '#07090C',
    stroke: 'url(#tiBezel)',
    'stroke-width': '5'
  }, svg);

  el('path', { d: 'M 338 148 L 412 108 L 394 176 Z', fill: '#000000', stroke: 'rgba(200,207,216,0.28)', 'stroke-width': '2' }, svg);
  el('path', { d: 'M 862 148 L 788 108 L 806 176 Z', fill: '#000000', stroke: 'rgba(200,207,216,0.28)', 'stroke-width': '2' }, svg);
  el('path', { d: 'M 366 404 L 426 446 L 414 388 Z', fill: '#000000', stroke: 'rgba(200,207,216,0.22)', 'stroke-width': '1.6' }, svg);
  el('path', { d: 'M 834 404 L 774 446 L 786 388 Z', fill: '#000000', stroke: 'rgba(200,207,216,0.22)', 'stroke-width': '1.6' }, svg);

  /* 1. Left Triple Sub-Dial */
  var L = { cx: 235, cy: 286, r: 146 };
  el('circle', { cx: L.cx, cy: L.cy, r: L.r, fill: 'url(#dialBg)', stroke: 'url(#tiBezel)', 'stroke-width': '6' }, svg);
  el('circle', { cx: L.cx, cy: L.cy, r: L.r - 12, fill: 'none', stroke: 'rgba(200,207,216,0.16)', 'stroke-width': '1' }, svg);
  el('text', { x: L.cx, y: L.cy - 114, 'text-anchor': 'middle', fill: 'rgba(255,255,255,0.58)', 'font-family': 'BUGATTI Mono, monospace', 'font-size': '10', 'letter-spacing': '2' }, svg).textContent = '1 / 250';
  el('text', { x: L.cx, y: L.cy + 124, 'text-anchor': 'middle', fill: 'rgba(255,255,255,0.45)', 'font-family': 'BUGATTI Mono, monospace', 'font-size': '9', 'letter-spacing': '2' }, svg).textContent = 'HORLOGERIE SUISSE';

  function makeMiniDial(cx, cy, r, title, labels, redFromDeg) {
    el('circle', { cx: cx, cy: cy, r: r, fill: '#06080B', stroke: 'rgba(200,207,216,0.45)', 'stroke-width': '2' }, svg);
    for (var i = 0; i <= 10; i++) {
      var a = -125 + i * 25;
      var p1 = polar(cx, cy, r - 6, a);
      var p2 = polar(cx, cy, i % 5 === 0 ? r - 15 : r - 11, a);
      el('line', {
        x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y,
        stroke: (redFromDeg !== null && a >= redFromDeg) ? '#C42034' : 'rgba(255,255,255,0.75)',
        'stroke-width': i % 5 === 0 ? '1.8' : '1'
      }, svg);
    }
    labels.forEach(function (lbl) {
      var pt = polar(cx, cy, r - 24, lbl.deg);
      var t = el('text', {
        x: pt.x, y: pt.y + 3,
        'text-anchor': 'middle',
        fill: lbl.red ? '#C42034' : 'rgba(255,255,255,0.85)',
        'font-family': 'BUGATTI Mono, monospace',
        'font-size': '9.5'
      }, svg);
      t.textContent = lbl.text;
    });
    el('text', { x: cx, y: cy + r - 12, 'text-anchor': 'middle', fill: '#8BB8C9', 'font-family': 'BUGATTI Mono, monospace', 'font-size': '7.5', 'letter-spacing': '1.2' }, svg).textContent = title;
    var handG = el('g', { transform: 'rotate(-100 ' + cx + ' ' + cy + ')' }, svg);
    el('line', { x1: cx, y1: cy + 8, x2: cx, y2: cy - (r - 12), stroke: '#FFFFFF', 'stroke-width': '2', 'stroke-linecap': 'round' }, handG);
    el('circle', { cx: cx, cy: cy, r: 4.5, fill: '#C8CFD8', stroke: '#000000', 'stroke-width': '1' }, svg);
    return handG;
  }

  var handTemp = makeMiniDial(L.cx - 56, L.cy - 22, 46, 'TEMP °C', [
    { deg: -120, text: '50' },
    { deg: 0, text: '90' },
    { deg: 115, text: '130', red: true }
  ], 60);

  var handCharge = makeMiniDial(L.cx + 56, L.cy - 22, 46, 'CHARGE', [
    { deg: -120, text: '0', red: true },
    { deg: 0, text: '1/2' },
    { deg: 115, text: '1' }
  ], null);

  var handFuel = makeMiniDial(L.cx, L.cy + 56, 46, 'CARBURANT', [
    { deg: -120, text: '0', red: true },
    { deg: 0, text: '1/2' },
    { deg: 115, text: '1' }
  ], null);

  /* 2. Center Master Dial */
  var C = { cx: 600, cy: 270, r: 212 };
  el('circle', { cx: C.cx, cy: C.cy, r: C.r, fill: 'url(#dialBg)', stroke: 'url(#tiBezel)', 'stroke-width': '7.5' }, svg);
  el('circle', { cx: C.cx, cy: C.cy, r: C.r - 12, fill: 'none', stroke: 'rgba(200,207,216,0.2)', 'stroke-width': '1' }, svg);

  var gearGroup = el('g', { opacity: '0.88' }, svg);
  var gearPrimary = el('path', { d: gearPath(C.cx, C.cy - 28, 42, 34, 24), fill: '#232A35', stroke: '#8E97A4', 'stroke-width': '1.2' }, gearGroup);
  var gearSecondary = el('path', { d: gearPath(C.cx - 48, C.cy + 24, 28, 22, 16), fill: '#1B212A', stroke: '#8BB8C9', 'stroke-width': '1.1' }, gearGroup);
  var gearEscapement = el('path', { d: gearPath(C.cx + 48, C.cy + 24, 28, 22, 16), fill: '#1B212A', stroke: '#C8CFD8', 'stroke-width': '1.1' }, gearGroup);

  var balanceWheel = el('g', { transform: 'rotate(0 ' + C.cx + ' ' + C.cy + ')' }, gearGroup);
  el('circle', { cx: C.cx, cy: C.cy, r: 98, fill: 'none', stroke: 'rgba(200,207,216,0.16)', 'stroke-width': '1.5' }, balanceWheel);
  el('circle', { cx: C.cx, cy: C.cy, r: 74, fill: 'none', stroke: 'rgba(139,184,201,0.24)', 'stroke-width': '1' }, balanceWheel);

  el('path', {
    d: 'M ' + (C.cx - 82) + ' ' + (C.cy - 68) + ' L ' + (C.cx + 82) + ' ' + (C.cy + 68) + ' M ' + (C.cx + 82) + ' ' + (C.cy - 68) + ' L ' + (C.cx - 82) + ' ' + (C.cy + 68),
    stroke: 'url(#tiBezel)',
    'stroke-width': '8',
    'stroke-linecap': 'round',
    opacity: '0.82'
  }, svg);

  [[C.cx, C.cy - 28], [C.cx - 48, C.cy + 24], [C.cx + 48, C.cy + 24], [C.cx, C.cy - 76], [C.cx, C.cy]].forEach(function (pt, idx) {
    el('circle', { cx: pt[0], cy: pt[1], r: idx === 4 ? 7 : 4.2, fill: '#C42034', stroke: '#DDE2E8', 'stroke-width': '1' }, svg);
  });

  for (var spd = 0; spd <= 550; spd += 10) {
    var deg = -135 + (spd / 550) * 270;
    var isMajor = spd % 50 === 0;
    var isMid = spd % 25 === 0;
    var pOut = polar(C.cx, C.cy, C.r - 16, deg);
    var pIn = polar(C.cx, C.cy, isMajor ? C.r - 34 : (isMid ? C.r - 27 : C.r - 22), deg);
    el('line', {
      x1: pOut.x, y1: pOut.y, x2: pIn.x, y2: pIn.y,
      stroke: isMajor ? '#FFFFFF' : 'rgba(255,255,255,0.42)',
      'stroke-width': isMajor ? '2.2' : '1'
    }, svg);
    if (isMajor) {
      var tp = polar(C.cx, C.cy, C.r - 51, deg);
      var t = el('text', {
        x: tp.x, y: tp.y + 6,
        'text-anchor': 'middle',
        fill: '#FFFFFF',
        'font-family': 'BUGATTI Mono, monospace',
        'font-size': '15.5'
      }, svg);
      t.textContent = String(spd);
    }
  }
  el('text', { x: C.cx - 102, y: C.cy + 136, 'text-anchor': 'end', fill: 'rgba(255,255,255,0.52)', 'font-family': 'BUGATTI Mono, monospace', 'font-size': '9.5', 'letter-spacing': '1.6' }, svg).textContent = 'KM/H';

  el('circle', { cx: C.cx, cy: C.cy, r: 132, fill: 'none', stroke: 'rgba(200,207,216,0.22)', 'stroke-width': '1' }, svg);
  el('path', {
    d: arcPath(C.cx, C.cy, 129, -135 + (9 / 10) * 270, 135),
    fill: 'none',
    stroke: '#C42034',
    'stroke-width': '4'
  }, svg);

  for (var rpmTick = 0; rpmTick <= 50; rpmTick++) {
    var rVal = rpmTick * 0.2;
    var rDeg = -135 + (rVal / 10) * 270;
    var rMaj = rpmTick % 5 === 0;
    var rpOut = polar(C.cx, C.cy, 132, rDeg);
    var rpIn = polar(C.cx, C.cy, rMaj ? 117 : 124, rDeg);
    el('line', {
      x1: rpOut.x, y1: rpOut.y, x2: rpIn.x, y2: rpIn.y,
      stroke: rVal >= 9 ? '#C42034' : (rMaj ? '#8BB8C9' : 'rgba(255,255,255,0.35)'),
      'stroke-width': rMaj ? '2' : '1'
    }, svg);
    if (rMaj) {
      var rtp = polar(C.cx, C.cy, 102, rDeg);
      var rt = el('text', {
        x: rtp.x, y: rtp.y + 4,
        'text-anchor': 'middle',
        fill: rVal >= 9 ? '#C42034' : '#C8CFD8',
        'font-family': 'BUGATTI Mono, monospace',
        'font-size': '11.5'
      }, svg);
      rt.textContent = String(Math.round(rVal));
    }
  }
  el('text', { x: C.cx, y: C.cy + 84, 'text-anchor': 'middle', fill: 'rgba(255,255,255,0.48)', 'font-family': 'BUGATTI Mono, monospace', 'font-size': '7.5', 'letter-spacing': '1.4' }, svg).textContent = 'TOURS MINUTE X1000';

  el('rect', { x: C.cx - 88, y: C.cy + 94, width: 176, height: 64, rx: 10, fill: '#030406', stroke: 'rgba(200,207,216,0.34)', 'stroke-width': '1.5' }, svg);
  var gearBadge = el('text', {
    x: C.cx - 60, y: C.cy + 132,
    'text-anchor': 'middle',
    fill: '#8BB8C9',
    'font-family': 'BUGATTI Mono, monospace',
    'font-size': '22'
  }, svg);
  gearBadge.textContent = 'P';
  var digiSpeed = el('text', {
    x: C.cx + 22, y: C.cy + 134,
    'text-anchor': 'middle',
    fill: '#FFFFFF',
    'font-family': 'BUGATTI Mono, monospace',
    'font-size': '34',
    'letter-spacing': '2'
  }, svg);
  digiSpeed.textContent = '000';
  el('text', { x: C.cx + 22, y: C.cy + 150, 'text-anchor': 'middle', fill: 'rgba(255,255,255,0.5)', 'font-family': 'BUGATTI Mono, monospace', 'font-size': '9.5' }, svg).textContent = 'km/h';

  var needleRpmG = el('g', { transform: 'rotate(-135 ' + C.cx + ' ' + C.cy + ')' }, svg);
  el('polygon', {
    points: (C.cx - 3.5) + ',' + (C.cy + 26) + ' ' + (C.cx + 3.5) + ',' + (C.cy + 26) + ' ' + (C.cx + 1.4) + ',' + (C.cy - 124) + ' ' + (C.cx - 1.4) + ',' + (C.cy - 124),
    fill: '#C42034'
  }, needleRpmG);

  var needleSpeedG = el('g', { transform: 'rotate(-135 ' + C.cx + ' ' + C.cy + ')' }, svg);
  el('polygon', {
    points: (C.cx - 5) + ',' + (C.cy + 34) + ' ' + (C.cx + 5) + ',' + (C.cy + 34) + ' ' + (C.cx + 1.6) + ',' + (C.cy - 184) + ' ' + (C.cx - 1.6) + ',' + (C.cy - 184),
    fill: '#FFFFFF',
    stroke: '#000000',
    'stroke-width': '0.6'
  }, needleSpeedG);
  el('circle', { cx: C.cx, cy: C.cy, r: 12, fill: 'url(#tiBezel)', stroke: '#000000', 'stroke-width': '2' }, svg);
  el('circle', { cx: C.cx, cy: C.cy, r: 4, fill: '#C42034' }, svg);

  /* 3. Right Coaxial Power Dial */
  var R = { cx: 965, cy: 286, r: 146 };
  el('circle', { cx: R.cx, cy: R.cy, r: R.r, fill: 'url(#dialBg)', stroke: 'url(#tiBezel)', 'stroke-width': '6' }, svg);
  el('circle', { cx: R.cx, cy: R.cy, r: R.r - 12, fill: 'none', stroke: 'rgba(200,207,216,0.16)', 'stroke-width': '1' }, svg);

  var gearPower = el('path', { d: gearPath(R.cx, R.cy, 44, 36, 20), fill: '#1E242E', stroke: '#8E97A4', 'stroke-width': '1.1' }, svg);
  el('circle', { cx: R.cx, cy: R.cy, r: 4.5, fill: '#C42034' }, svg);

  for (var hp = 0; hp <= 1000; hp += 50) {
    var hDeg = -135 + (hp / 1000) * 270;
    var hMaj = hp % 200 === 0;
    var hp1 = polar(R.cx, R.cy, R.r - 14, hDeg);
    var hp2 = polar(R.cx, R.cy, hMaj ? R.r - 29 : R.r - 21, hDeg);
    el('line', { x1: hp1.x, y1: hp1.y, x2: hp2.x, y2: hp2.y, stroke: hMaj ? '#FFFFFF' : 'rgba(255,255,255,0.4)', 'stroke-width': hMaj ? '2' : '1' }, svg);
    if (hMaj) {
      var htp = polar(R.cx, R.cy, R.r - 45, hDeg);
      var ht = el('text', { x: htp.x, y: htp.y + 4, 'text-anchor': 'middle', fill: '#FFFFFF', 'font-family': 'BUGATTI Mono, monospace', 'font-size': '10.5' }, svg);
      ht.textContent = hp === 1000 ? '1001' : String(hp);
    }
  }
  el('text', { x: R.cx, y: R.cy + 114, 'text-anchor': 'middle', fill: 'rgba(255,255,255,0.6)', 'font-family': 'BUGATTI Mono, monospace', 'font-size': '9', 'letter-spacing': '1.4' }, svg).textContent = 'PUISSANCE V16';

  el('path', { d: arcPath(R.cx, R.cy, 84, -135, -80), fill: 'none', stroke: '#8BB8C9', 'stroke-width': '3' }, svg);
  for (var ev = 0; ev <= 8; ev++) {
    var eDeg = -135 + (ev / 8) * 270;
    var ep1 = polar(R.cx, R.cy, 84, eDeg);
    var ep2 = polar(R.cx, R.cy, 74, eDeg);
    el('line', { x1: ep1.x, y1: ep1.y, x2: ep2.x, y2: ep2.y, stroke: '#8BB8C9', 'stroke-width': ev % 2 === 0 ? '1.6' : '0.9' }, svg);
  }
  el('text', { x: R.cx, y: R.cy + 56, 'text-anchor': 'middle', fill: '#8BB8C9', 'font-family': 'BUGATTI Mono, monospace', 'font-size': '8', 'letter-spacing': '1.2' }, svg).textContent = 'PUISSANCE EV';

  var needleEvG = el('g', { transform: 'rotate(-135 ' + R.cx + ' ' + R.cy + ')' }, svg);
  el('line', { x1: R.cx, y1: R.cy + 16, x2: R.cx, y2: R.cy - 78, stroke: '#8BB8C9', 'stroke-width': '2.4', 'stroke-linecap': 'round' }, needleEvG);

  var needleV16G = el('g', { transform: 'rotate(-135 ' + R.cx + ' ' + R.cy + ')' }, svg);
  el('polygon', {
    points: (R.cx - 4) + ',' + (R.cy + 22) + ' ' + (R.cx + 4) + ',' + (R.cy + 22) + ' ' + (R.cx + 1.4) + ',' + (R.cy - 122) + ' ' + (R.cx - 1.4) + ',' + (R.cy - 122),
    fill: '#FFFFFF'
  }, needleV16G);
  el('circle', { cx: R.cx, cy: R.cy, r: 9, fill: 'url(#tiBezel)', stroke: '#000000', 'stroke-width': '1.5' }, svg);

  el('path', { d: arcPath(C.cx, C.cy, C.r - 10, -70, 50), fill: 'none', stroke: 'url(#sapphireShine)', 'stroke-width': '16', 'stroke-linecap': 'round' }, svg);

  /* State & Floating Dock Controls */
  var state = {
    ignited: false,
    sweeping: false,
    sweepPhase: 0,
    revving: false,
    targetSpeed: 0,
    targetRpm: 0,
    speed: 0,
    rpm: 0,
    v16Hp: 0,
    evHp: 0,
    gearAngle: 0,
    balanceAngle: 0
  };

  var igniteBtn = document.getElementById('igniteBtn');
  var rpmSlider = document.getElementById('horologyRpmSlider');
  var revBtn = document.getElementById('revPedalBtn');
  var clusterMount = document.getElementById('horologyClusterMount');
  var presetBtns = Array.prototype.slice.call(document.querySelectorAll('.dock-preset'));

  function syncRpmTrack(rpmVal) {
    if (!rpmSlider) return;
    var pct = Math.max(0, Math.min(100, (rpmVal / 9000) * 100));
    rpmSlider.style.setProperty('--pct', pct.toFixed(1) + '%');
  }

  function updateIgniteBtn() {
    if (!igniteBtn) return;
    igniteBtn.classList.toggle('is-ignited', state.ignited);
    igniteBtn.setAttribute('aria-pressed', state.ignited ? 'true' : 'false');
    var labelEl = igniteBtn.querySelector('.btn-label') || igniteBtn;
    if (isEn) labelEl.textContent = state.ignited ? 'PUSH TO STOP' : 'PULL TO IGNITE';
    else labelEl.textContent = state.ignited ? '推上熄火' : '拉启点火';
  }

  function applyPreset(name) {
    state.waking = false;
    presetBtns.forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-preset') === name);
    });
    if (!state.ignited && name !== 'off') {
      state.ignited = true;
      updateIgniteBtn();
    }
    if (name === 'idle') {
      state.targetSpeed = 0;
      state.targetRpm = 950;
    } else if (name === 'sport') {
      state.targetSpeed = 220;
      state.targetRpm = 6200;
    } else if (name === 'vmax') {
      state.targetSpeed = 380;
      state.targetRpm = 8150;
    } else if (name === 'speedkey') {
      state.targetSpeed = 445;
      state.targetRpm = 9000;
    }
    if (rpmSlider) {
      rpmSlider.value = String(Math.round(state.targetRpm));
      syncRpmTrack(state.targetRpm);
    }
  }

  if (igniteBtn) {
    igniteBtn.addEventListener('click', function () {
      state.waking = false;
      state.ignited = !state.ignited;
      if (state.ignited) {
        state.sweeping = true;
        state.sweepPhase = 0;
        applyPreset('idle');
      } else {
        state.sweeping = false;
        state.targetSpeed = 0;
        state.targetRpm = 0;
        presetBtns.forEach(function (b) { b.classList.remove('is-active'); });
        if (rpmSlider) {
          rpmSlider.value = '0';
          syncRpmTrack(0);
        }
      }
      updateIgniteBtn();
    });
  }

  presetBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyPreset(btn.getAttribute('data-preset'));
    });
  });

  if (rpmSlider) {
    rpmSlider.addEventListener('input', function () {
      state.waking = false;
      var val = Number(rpmSlider.value);
      syncRpmTrack(val);
      if (!state.ignited && val > 0) {
        state.ignited = true;
        updateIgniteBtn();
      }
      state.targetRpm = val;
      state.targetSpeed = val <= 1050 ? 0 : Math.round(((val - 950) / (9000 - 950)) * 445);
      presetBtns.forEach(function (b) { b.classList.remove('is-active'); });
    });
  }

  if (revBtn) {
    var startRev = function (e) {
      e.preventDefault();
      state.waking = false;
      if (!state.ignited) {
        state.ignited = true;
        updateIgniteBtn();
      }
      state.revving = true;
      revBtn.classList.add('is-pressed');
    };
    var stopRev = function () {
      state.revving = false;
      revBtn.classList.remove('is-pressed');
    };
    revBtn.addEventListener('mousedown', startRev);
    revBtn.addEventListener('touchstart', startRev, { passive: false });
    window.addEventListener('mouseup', stopRev);
    window.addEventListener('touchend', stopRev);
  }

  /* Gentle first-entry mechanical wake flutter when cluster enters viewport */
  state.waking = false;
  state.wakePhase = 0;
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion && clusterMount && 'IntersectionObserver' in window) {
    var wakeIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          if (!state.ignited && !state.sweeping) {
            state.waking = true;
            state.wakePhase = 0;
          }
          wakeIo.unobserve(clusterMount);
        }
      });
    }, { threshold: 0.3 });
    wakeIo.observe(clusterMount);
  }

  function computeGear(spd, ignited) {
    if (!ignited) return 'P';
    if (spd < 4) return 'N';
    if (spd < 72) return '1';
    if (spd < 126) return '2';
    if (spd < 182) return '3';
    if (spd < 242) return '4';
    if (spd < 302) return '5';
    if (spd < 358) return '6';
    if (spd < 405) return '7';
    return '8';
  }

  var lastTime = performance.now();
  function tick(now) {
    var dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (state.revving) {
      state.targetRpm = Math.min(9000, state.targetRpm + 4200 * dt);
      state.targetSpeed = Math.min(445, state.targetSpeed + 165 * dt);
      if (rpmSlider) {
        rpmSlider.value = String(Math.round(state.targetRpm));
        syncRpmTrack(state.targetRpm);
      }
    }

    if (state.waking) {
      state.wakePhase += dt * 1.15;
      var wakeTri = state.wakePhase < 0.4 ? state.wakePhase / 0.4 : (1 - state.wakePhase) / 0.6;
      if (state.wakePhase >= 1) {
        state.waking = false;
        state.rpm = 0;
        state.speed = 0;
      } else {
        var easedWake = Math.max(0, Math.sin(Math.max(0, Math.min(1, wakeTri)) * Math.PI * 0.5));
        state.rpm = easedWake * 1250;
        state.speed = 0;
      }
    } else if (state.sweeping) {
      state.sweepPhase += dt * 1.45;
      var tri = state.sweepPhase < 0.5 ? state.sweepPhase * 2 : (1 - state.sweepPhase) * 2;
      if (state.sweepPhase >= 1) {
        state.sweeping = false;
      } else {
        state.rpm = tri * 9000;
        state.speed = tri * 445;
        state.v16Hp = tri * 1001;
        state.evHp = tri * 800;
      }
    } else {
      var lerp = 1 - Math.exp(-10.5 * dt);
      state.rpm += (state.targetRpm - state.rpm) * lerp;
      state.speed += (state.targetSpeed - state.speed) * lerp;
      if (Math.abs(state.targetSpeed - state.speed) < 0.35) state.speed = state.targetSpeed;
      if (Math.abs(state.targetRpm - state.rpm) < 4) state.rpm = state.targetRpm;

      var normRpm = Math.max(0, Math.min(1, (state.rpm - 950) / 8050));
      var targetV16 = state.ignited ? Math.round(Math.pow(normRpm, 0.92) * 1001) : 0;
      var targetEv = state.ignited ? Math.round(Math.min(800, normRpm * 920 + (state.speed > 5 ? 180 : 0))) : 0;
      state.v16Hp += (targetV16 - state.v16Hp) * lerp;
      state.evHp += (targetEv - state.evHp) * lerp;
    }

    var spdAngle = -135 + (Math.max(0, Math.min(550, state.speed)) / 550) * 270;
    var rpmAngle = -135 + (Math.max(0, Math.min(10000, state.rpm)) / 10000) * 270;
    var v16Angle = -135 + (Math.max(0, Math.min(1001, state.v16Hp)) / 1001) * 270;
    var evAngle = -135 + (Math.max(0, Math.min(800, state.evHp)) / 800) * 270;

    needleSpeedG.setAttribute('transform', 'rotate(' + spdAngle.toFixed(2) + ' ' + C.cx + ' ' + C.cy + ')');
    needleRpmG.setAttribute('transform', 'rotate(' + rpmAngle.toFixed(2) + ' ' + C.cx + ' ' + C.cy + ')');
    needleV16G.setAttribute('transform', 'rotate(' + v16Angle.toFixed(2) + ' ' + R.cx + ' ' + R.cy + ')');
    needleEvG.setAttribute('transform', 'rotate(' + evAngle.toFixed(2) + ' ' + R.cx + ' ' + R.cy + ')');

    var tempDeg = state.ignited ? 5 : -90;
    var chargeDeg = state.ignited ? (95 - (state.evHp / 800) * 35) : 70;
    var fuelDeg = state.ignited ? (90 - (state.speed / 445) * 14) : 90;
    handTemp.setAttribute('transform', 'rotate(' + tempDeg.toFixed(1) + ' ' + (L.cx - 56) + ' ' + (L.cy - 22) + ')');
    handCharge.setAttribute('transform', 'rotate(' + chargeDeg.toFixed(1) + ' ' + (L.cx + 56) + ' ' + (L.cy - 22) + ')');
    handFuel.setAttribute('transform', 'rotate(' + fuelDeg.toFixed(1) + ' ' + L.cx + ' ' + (L.cy + 56) + ')');

    var spinRate = state.ignited ? (24 + (state.rpm / 9000) * 260) : 6;
    state.gearAngle = (state.gearAngle + spinRate * dt) % 360;
    state.balanceAngle = Math.sin(now * (state.ignited ? 0.016 : 0.008)) * 22;

    gearPrimary.setAttribute('transform', 'rotate(' + state.gearAngle.toFixed(2) + ' ' + C.cx + ' ' + (C.cy - 28) + ')');
    gearSecondary.setAttribute('transform', 'rotate(' + (-state.gearAngle * 1.5).toFixed(2) + ' ' + (C.cx - 48) + ' ' + (C.cy + 24) + ')');
    gearEscapement.setAttribute('transform', 'rotate(' + (state.gearAngle * 1.5).toFixed(2) + ' ' + (C.cx + 48) + ' ' + (C.cy + 24) + ')');
    gearPower.setAttribute('transform', 'rotate(' + (state.gearAngle * 0.85).toFixed(2) + ' ' + R.cx + ' ' + R.cy + ')');
    balanceWheel.setAttribute('transform', 'rotate(' + state.balanceAngle.toFixed(2) + ' ' + C.cx + ' ' + C.cy + ')');

    gearBadge.textContent = computeGear(state.speed, state.ignited);
    digiSpeed.textContent = String(Math.round(state.speed)).padStart(3, '0');

    requestAnimationFrame(tick);
  }

  updateIgniteBtn();
  syncRpmTrack(0);
  requestAnimationFrame(tick);
})();
