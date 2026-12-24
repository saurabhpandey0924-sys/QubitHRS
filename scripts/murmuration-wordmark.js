/**
 * QUBITHRS · Murmuration Wordmark Canvas Engine
 * Ported cleanly from @kedhareswer/murmuration-wordmark for zero-dependency vanilla JS.
 * Thousands of starlings driven by divergence-free curl noise converge into a bold typographic
 * wordmark, scatter organically, and tear open around the user pointer ("hawk").
 */
(function () {
  'use strict';

  const PRESETS = {
    dusk: { skyTop: '#1d2b44', skyLow: '#e89a6a', sun: '#ffd2a0', ink: '#14100f', reedInk: '#0f0c0b' },
    dawn: { skyTop: '#9fb4c9', skyLow: '#f3d6c2', sun: '#fff3df', ink: '#1f2329', reedInk: '#171a1f' },
    paper: { skyTop: '#efe9dd', skyLow: '#e6ddcc', sun: '#ffffff', ink: '#1a1714', reedInk: '#1a1714' },
    night: { skyTop: '#05070d', skyLow: '#1a2236', sun: '#4a5d86', ink: '#dfe6f5', reedInk: '#04060b' },
    obsidian: { skyTop: '#070910', skyLow: '#172136', sun: '#4f73b8', ink: '#e8eefb', reedInk: '#04060b' },
  };

  const SANS_STACK = '"Inter Tight", "Inter", "Helvetica Neue", Arial, system-ui, sans-serif';

  function mmwRandom(seed) {
    let a = (seed >>> 0) || 1;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function mmwCurl(x, y, t) {
    const a = 1.7 * x + t;
    const b = 1.3 * y - 0.6 * t;
    const c = 2.9 * y + 1.1 * x - 0.8 * t;
    const d = 4.3 * x - 3.7 * y + 1.3 * t;
    const dpdx = 1.7 * Math.cos(a) * Math.cos(b) + 0.6 * 1.1 * Math.cos(c) - 0.35 * 4.3 * Math.sin(d);
    const dpdy = -1.3 * Math.sin(a) * Math.sin(b) + 0.6 * 2.9 * Math.cos(c) + 0.35 * 3.7 * Math.sin(d);
    return [dpdy, -dpdx];
  }

  function mmwCentre(t) {
    return [0.42 * Math.sin(t * 0.21) + 0.12 * Math.sin(t * 0.53 + 1), 0.16 * Math.sin(t * 0.33 + 2) - 0.08];
  }

  function mmwEase(k) {
    const x = k < 0 ? 0 : k > 1 ? 1 : k;
    return x * x * (3 - 2 * x);
  }

  function mmwAssign(birds, points, seed) {
    const out = new Int32Array(birds);
    if (points <= 0) return out.fill(-1);
    const order = new Int32Array(points);
    for (let i = 0; i < points; i++) order[i] = i;
    const rand = mmwRandom(seed);
    for (let i = points - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = order[i];
      order[i] = order[j];
      order[j] = tmp;
    }
    for (let i = 0; i < birds; i++) out[i] = order[i % points];
    return out;
  }

  function mmwAlpha(hex, alpha) {
    const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((hex || '').trim());
    if (!m) return hex;
    const h = m[1].length === 3 ? m[1].split('').map((c) => c + c).join('') : m[1];
    return 'rgba(' + parseInt(h.slice(0, 2), 16) + ',' + parseInt(h.slice(2, 4), 16) + ',' + parseInt(h.slice(4, 6), 16) + ',' + alpha + ')';
  }

  function mountMurmuration(root) {
    if (!root || root.dataset.mmwMounted === 'true') return;
    root.dataset.mmwMounted = 'true';

    const canvas = root.querySelector('canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const word = (root.getAttribute('data-word') || 'Coming Soon').trim() || 'Coming Soon';
    const birdsOpt = Number(root.getAttribute('data-birds') || '4200');
    const presetName = root.getAttribute('data-preset') || 'obsidian';
    const flyFor = Number(root.getAttribute('data-fly-for') || '3.8');
    const holdFor = Number(root.getAttribute('data-hold-for') || '4.2');
    const initialClock = Number(root.getAttribute('data-initial-clock') || '2.1');
    const reeds = root.getAttribute('data-reeds') !== 'false';
    const interactive = root.getAttribute('data-interactive') !== 'false';
    const fontFamily = root.getAttribute('data-font-family') || SANS_STACK;

    const colors = { ...(PRESETS[presetName] || PRESETS.obsidian) };
    const skyTopAttr = root.getAttribute('data-sky-top');
    const skyLowAttr = root.getAttribute('data-sky-low');
    const sunAttr = root.getAttribute('data-sun');
    const inkAttr = root.getAttribute('data-ink');
    if (skyTopAttr) colors.skyTop = skyTopAttr;
    if (skyLowAttr) colors.skyLow = skyLowAttr;
    if (sunAttr) colors.sun = sunAttr;
    if (inkAttr) colors.ink = inkAttr;

    root.style.setProperty('--mmw-sky', colors.skyTop);

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 1;
    let h = 1;
    let dpr = 1;
    let n = 0;
    let raf = 0;
    let visible = true;
    let sky = null;

    let px = new Float32Array(0);
    let py = new Float32Array(0);
    let vx = new Float32Array(0);
    let vy = new Float32Array(0);
    let depth = new Float32Array(0);
    let phase = new Float32Array(0);
    let target = new Int32Array(0);
    let tx = new Float32Array(0);
    let ty = new Float32Array(0);

    let hx = -1e5;
    let hy = -1e5;
    let last = performance.now();
    let clock = Number.isFinite(initialClock) ? initialClock : 0;
    const rand = mmwRandom(11);

    function drawWordMask(mc) {
      const lines = (w < 640 && word.includes(' ')) ? word.split(/\s+/) : [word];
      mc.font = '900 100px ' + fontFamily;
      let maxWordW = 1;
      for (let i = 0; i < lines.length; i++) {
        maxWordW = Math.max(maxWordW, mc.measureText(lines[i] || ' ').width || 1);
      }
      const maxWidthRatio = w < 640 ? 0.82 : 0.82;
      const maxHeightCap = lines.length > 1 ? (h * 0.25) / 0.72 : (h * 0.42) / 0.72;
      const size = Math.max(36, Math.min(((w * maxWidthRatio) / maxWordW) * 100, maxHeightCap));

      mc.font = '900 ' + size + 'px ' + fontFamily;
      mc.textAlign = 'center';
      mc.textBaseline = 'middle';
      mc.fillStyle = '#000000';

      if (lines.length === 1) {
        mc.fillText(lines[0], w / 2, h * 0.43);
      } else {
        const lineHeight = size * 1.04;
        const blockStart = h * 0.41 - ((lines.length - 1) * lineHeight) / 2;
        for (let i = 0; i < lines.length; i++) {
          mc.fillText(lines[i], w / 2, blockStart + i * lineHeight);
        }
      }
    }

    function layout() {
      const rect = root.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      sky = document.createElement('canvas');
      sky.width = canvas.width;
      sky.height = canvas.height;
      const s = sky.getContext('2d');
      if (s) {
        s.setTransform(dpr, 0, 0, dpr, 0, 0);
        const g = s.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, colors.skyTop);
        g.addColorStop(0.78, colors.skyLow);
        g.addColorStop(1, colors.skyLow);
        s.fillStyle = g;
        s.fillRect(0, 0, w, h);

        const sun = s.createRadialGradient(w * 0.62, h * 0.86, 0, w * 0.62, h * 0.86, Math.max(w, h) * 0.55);
        sun.addColorStop(0, colors.sun);
        sun.addColorStop(0.25, mmwAlpha(colors.sun, 0.48));
        sun.addColorStop(1, mmwAlpha(colors.sun, 0));
        s.globalAlpha = 0.52;
        s.fillStyle = sun;
        s.fillRect(0, 0, w, h);
        s.globalAlpha = 1;

        const gr = mmwRandom(5);
        for (let i = 0; i < (w * h) / 14; i++) {
          s.fillStyle = gr() < 0.5 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.03)';
          s.fillRect(gr() * w, gr() * h, 1, 1);
        }

        if (reeds) {
          const reedFill = colors.reedInk || colors.ink;
          s.strokeStyle = reedFill;
          s.fillStyle = reedFill;
          const base = h - Math.max(6, h * 0.012);
          s.fillRect(0, base, w, h - base);
          for (let x = -10; x < w + 10; x += 2 + gr() * 9) {
            if (gr() < 0.18) x += gr() * 30;
            const tall = Math.pow(gr(), 1.6) * Math.max(34, h * 0.12) + 6;
            const lean = (gr() - 0.3) * 10;
            s.lineWidth = 0.6 + gr() * 1.2;
            s.beginPath();
            s.moveTo(x, base + 2);
            s.quadraticCurveTo(x + lean * 0.3, base - tall * 0.6, x + lean, base - tall);
            s.stroke();
            if (gr() < 0.07) {
              s.beginPath();
              s.ellipse(x + lean, base - tall - 4, 1.8, 6, lean * 0.04, 0, Math.PI * 2);
              s.fill();
            }
          }
        }
      }

      const m = document.createElement('canvas');
      m.width = w;
      m.height = h;
      const mc = m.getContext('2d', { willReadFrequently: true });
      const ptsX = [];
      const ptsY = [];
      if (mc) {
        drawWordMask(mc);
        const img = mc.getImageData(0, 0, w, h).data;
        const step = Math.max(2, Math.round(Math.sqrt((w * h) / 90000)));
        for (let y = 0; y < h; y += step) {
          for (let x = 0; x < w; x += step) {
            if (img[(y * w + x) * 4 + 3] > 128) {
              ptsX.push(x + (rand() - 0.5) * step);
              ptsY.push(y + (rand() - 0.5) * step);
            }
          }
        }
      }
      tx = new Float32Array(ptsX);
      ty = new Float32Array(ptsY);

      const want = Math.round(Math.max(600, Math.min(9000, birdsOpt)) * Math.min(1, (w * h) / (1440 * 860)));
      const prevN = n;
      if (want !== n) {
        n = Math.max(650, want);
        px = new Float32Array(n);
        py = new Float32Array(n);
        vx = new Float32Array(n);
        vy = new Float32Array(n);
        depth = new Float32Array(n);
        phase = new Float32Array(n);
        for (let i = 0; i < n; i++) {
          const a = rand() * Math.PI * 2;
          const r = Math.sqrt(rand());
          px[i] = w * 0.5 + Math.cos(a) * r * w * 0.24;
          py[i] = h * 0.41 + Math.sin(a) * r * h * 0.16;
          depth[i] = 0.55 + rand() * 0.45;
          phase[i] = rand() * Math.PI * 2;
        }
      }
      target = mmwAssign(n, tx.length, 23);

      // In reduced-motion mode, snap statically into the formed Coming Soon wordmark
      if (reducedMotion && (prevN !== n || tx.length > 0)) {
        for (let i = 0; i < n; i++) {
          const ti = target[i];
          if (ti >= 0) {
            px[i] = tx[ti];
            py[i] = ty[ti];
            vx[i] = 1;
            vy[i] = 0;
          }
        }
      }
    }

    function frame(now) {
      raf = requestAnimationFrame(frame);
      if (!visible) {
        last = now;
        return;
      }
      const dt = reducedMotion ? 0 : Math.min(0.05, (now - last) / 1000);
      last = now;
      clock += dt;

      const cycle = Math.max(1, flyFor) + 2.4 + Math.max(0.5, holdFor) + 0.6;
      const tc = clock % cycle;
      const fly = Math.max(1, flyFor);
      let pull = reducedMotion ? 1 : 0;
      if (!reducedMotion) {
        if (tc > fly && tc <= fly + 2.4) pull = mmwEase((tc - fly) / 2.4);
        else if (tc > fly + 2.4 && tc <= fly + 2.4 + holdFor) pull = 1;
        else if (tc > fly + 2.4 + holdFor) pull = 1 - mmwEase((tc - fly - 2.4 - holdFor) / 0.6);
      }

      const u = Math.min(w, h);
      const cen = mmwCentre(clock);
      const cxp = w / 2 + cen[0] * w * 0.5;
      const cyp = h * 0.42 + cen[1] * h;
      const t = clock * 0.35;
      const hawk = interactive && hx > -1e4;
      const hawkR = u * 0.16;

      if (!reducedMotion) {
        for (let i = 0; i < n; i++) {
          const x = px[i];
          const y = py[i];
          let ax = 0;
          let ay = 0;
          const fx = (x - w / 2) / u;
          const fy = (y - h / 2) / u;
          const cv = mmwCurl(fx * 2.2 + depth[i] * 0.25, fy * 2.2, t);
          const free = 1 - pull;
          ax += cv[0] * 420 * free;
          ay += cv[1] * 420 * free;

          const dxC = cxp - x;
          const dyC = (cyp - y) * 1.6;
          const dC = Math.hypot(dxC, dyC) / u;
          const hold = dC < 0.14 ? 0.15 : 0.15 + (dC - 0.14) * 6;
          ax += dxC * hold * 2.2 * free;
          ay += dyC * hold * 1.6 * free;

          const ti = target[i];
          if (pull > 0 && ti >= 0) {
            ax += (tx[ti] - x) * 14 * pull - vx[i] * 4.2 * pull;
            ay += (ty[ti] - y) * 14 * pull - vy[i] * 4.2 * pull;
          }

          if (hawk) {
            const dx = x - hx;
            const dy = y - hy;
            const d2 = dx * dx + dy * dy;
            if (d2 < hawkR * hawkR) {
              const d = Math.sqrt(d2) + 0.01;
              const f = (1 - d / hawkR) * 5200;
              ax += (dx / d) * f;
              ay += (dy / d) * f;
            }
          }

          let nvx = (vx[i] + ax * dt) * (1 - 1.1 * dt);
          let nvy = (vy[i] + ay * dt) * (1 - 1.1 * dt);
          const sp = Math.hypot(nvx, nvy);
          const cap = 520 + 380 * pull;
          if (sp > cap) {
            nvx = (nvx / sp) * cap;
            nvy = (nvy / sp) * cap;
          }
          vx[i] = nvx;
          vy[i] = nvy;
          px[i] = x + nvx * dt;
          py[i] = y + nvy * dt;
          phase[i] += dt * (9 + sp * 0.02);
        }
      }

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      if (sky) ctx.drawImage(sky, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      for (let pass = 0; pass < 2; pass++) {
        ctx.beginPath();
        for (let i = 0; i < n; i++) {
          const near = depth[i] > 0.78;
          if ((pass === 1) !== near) continue;
          const s = (1.45 + depth[i] * 1.95) * (1 - 0.42 * pull);
          const sp = Math.hypot(vx[i], vy[i]) + 0.001;
          const dx = vx[i] / sp;
          const dy = vy[i] / sp;
          const flap = 0.55 + 0.45 * Math.sin(phase[i]);
          const bx = px[i];
          const by = py[i];
          const wx = -dx * s;
          const wy = -dy * s;
          const nx = -dy * s * flap;
          const ny = dx * s * flap;
          ctx.moveTo(bx + wx + nx, by + wy + ny);
          ctx.lineTo(bx, by);
          ctx.lineTo(bx + wx - nx, by + wy - ny);
        }
        ctx.strokeStyle = colors.ink;
        ctx.globalAlpha = pass === 0 ? 0.58 : 0.94;
        ctx.lineWidth = pass === 0 ? 0.9 : 1.28;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    function onMove(e) {
      const b = canvas.getBoundingClientRect();
      hx = e.clientX - b.left;
      hy = e.clientY - b.top;
    }

    function onLeave() {
      hx = -1e5;
      hy = -1e5;
    }

    layout();
    raf = requestAnimationFrame(frame);

    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerleave', onLeave);

    if (typeof ResizeObserver === 'function') {
      const ro = new ResizeObserver(() => layout());
      ro.observe(root);
    } else {
      window.addEventListener('resize', layout);
    }

    if (typeof IntersectionObserver === 'function') {
      const io = new IntersectionObserver((entries) => {
        visible = entries[0] ? entries[0].isIntersecting : true;
      });
      io.observe(root);
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (document.body.contains(root)) layout();
      });
    }
  }

  function initAll() {
    document.querySelectorAll('[data-murmuration-wordmark]').forEach(mountMurmuration);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }

  window.MurmurationWordmark = {
    mmwRandom,
    mmwCurl,
    mmwCentre,
    mmwEase,
    mmwAssign,
    mmwAlpha,
    mountMurmuration,
  };
})();
