/**
 * QUBITHRS · Glassmorphism Folder Cards Engine
 * Faithful vanilla JS + 2D Canvas port of @kedhareswer/glass-folder-cards.
 * Three physical layers: generative liquid-art back panel, interactive fanning sheets,
 * and a hinged frosted-glass front panel with cursor-tracking tilt, +/more actions,
 * and keyboard accessibility.
 */
(function () {
  'use strict';

  const ART_PRESETS = {
    aurora: {
      style: 'streak',
      colors: ['#f4efe9', '#e9c2b8', '#c2433f', '#2a1e2a', '#22395e', '#6f97c2', '#e5edf4'],
      scale: 0.7,
      warp: 1.4,
      angle: -0.62,
      gloss: 0.18,
      veins: 0,
    },
    ember: {
      style: 'marble',
      colors: ['#07090c', '#16252c', '#3d5f68', '#1a1416', '#a3201a', '#ef4a2b', '#ff8a5c'],
      scale: 0.62,
      warp: 3.2,
      angle: -0.5,
      gloss: 0.55,
      veins: 0.6,
    },
    dusk: {
      style: 'marble',
      colors: ['#120c18', '#3e2850', '#8f6c9c', '#2b1a24', '#b3502f', '#eab08a', '#fbe7d2'],
      scale: 0.75,
      warp: 3.6,
      angle: 0.8,
      gloss: 0.5,
      veins: 0.5,
    },
    glacier: {
      style: 'streak',
      colors: ['#f7f8fa', '#d9e2ea', '#9fb4c7', '#e8edf2', '#bccbd8', '#ffffff'],
      scale: 0.7,
      warp: 1.6,
      angle: 0.35,
      gloss: 0.25,
      veins: 0,
    },
    verdant: {
      style: 'marble',
      colors: ['#070b08', '#173024', '#4f7a5a', '#141812', '#a7843a', '#e9cf87', '#fbf3d6'],
      scale: 0.7,
      warp: 3.4,
      angle: 2.1,
      gloss: 0.5,
      veins: 0.5,
    },
  };

  function hexToRgb(hex) {
    let h = String(hex || '').trim().replace(/^#/, '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    const n = /^[0-9a-f]{6}$/i.test(h) ? parseInt(h, 16) : 0x808080;
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashString(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
    return h >>> 0;
  }

  function makeFbm(seed) {
    const r = rng(seed);
    const perm = new Uint8Array(512);
    const grad = new Float32Array(512);
    const p = [];
    for (let i = 0; i < 256; i++) p.push(i);
    for (let i = 255; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      const t = p[i];
      p[i] = p[j];
      p[j] = t;
    }
    for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
    for (let i = 0; i < 256; i++) {
      const a = r() * Math.PI * 2;
      grad[i * 2] = Math.cos(a);
      grad[i * 2 + 1] = Math.sin(a);
    }

    function noise(x, y) {
      const xi = Math.floor(x);
      const yi = Math.floor(y);
      const xf = x - xi;
      const yf = y - yi;
      const X = xi & 255;
      const Y = yi & 255;
      const h00 = perm[X + perm[Y]] * 2;
      const h10 = perm[X + 1 + perm[Y]] * 2;
      const h01 = perm[X + perm[Y + 1]] * 2;
      const h11 = perm[X + 1 + perm[Y + 1]] * 2;
      const d00 = grad[h00] * xf + grad[h00 + 1] * yf;
      const d10 = grad[h10] * (xf - 1) + grad[h10 + 1] * yf;
      const d01 = grad[h01] * xf + grad[h01 + 1] * (yf - 1);
      const d11 = grad[h11] * (xf - 1) + grad[h11 + 1] * (yf - 1);
      const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10);
      const v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);
      return d00 + u * (d10 - d00) + v * (d01 - d00 + u * (d11 - d01 - d10 + d00));
    }

    return function (x, y, octaves) {
      let sum = 0;
      let amp = 0.5;
      for (let i = 0; i < octaves; i++) {
        sum += amp * noise(x, y);
        const nx = 1.6 * x + 1.2 * y + 7.1;
        y = -1.2 * x + 1.6 * y + 3.3;
        x = nx;
        amp *= 0.5;
      }
      return sum;
    };
  }

  function createArtJob(width, height, recipe, seed) {
    const w = Math.max(1, Math.round(width));
    const h = Math.max(1, Math.round(height));
    const colors = recipe.colors && recipe.colors.length >= 2 ? recipe.colors : ['#111111', '#eeeeee'];
    const stops = colors.map((c, i) => ({ t: i / (colors.length - 1), c: hexToRgb(c) }));
    const scale = recipe.scale != null ? recipe.scale : 0.7;
    const warp = recipe.warp != null ? recipe.warp : 3;
    const gloss = recipe.gloss != null ? recipe.gloss : 0.4;
    const veins = recipe.veins != null ? recipe.veins : 0;
    const streak = recipe.style === 'streak';
    const fbm = makeFbm(seed * 977 + 13);
    const r = rng(seed + 1);
    const ox = r() * 50;
    const oy = r() * 50;
    const angle = (recipe.angle != null ? recipe.angle : 0) + (r() - 0.5) * 0.5;
    const ca = Math.cos(angle);
    const sa = Math.sin(angle);
    const m = Math.min(w, h);
    const gw = Math.ceil(w / 2) + 3;
    const gh = Math.ceil(h / 2) + 3;
    const G = new Float32Array(gw * gh);
    const GQ = new Float32Array(gw * gh);
    const F = new Float32Array(w * h);
    const Q = new Float32Array(w * h);
    const pixels = new Uint8ClampedArray(w * h * 4);
    let row = 0;

    function field(gy) {
      for (let gx = 0; gx < gw; gx++) {
        const u = ((gx - 1) * 2 - w / 2) / m;
        const v = ((gy - 1) * 2 - h / 2) / m;
        let px = (u * ca - v * sa) * scale;
        let py = (u * sa + v * ca) * scale;
        if (streak) {
          px *= 0.14;
          py *= 2.2;
        }
        px += ox;
        py += oy;
        const qx = fbm(px, py, 3);
        const qy = fbm(px + 5.2, py + 1.3, 3);
        const rx = fbm(px + warp * qx + 1.7, py + warp * qy + 9.2, 3);
        const ry = fbm(px + warp * qx + 8.3, py + warp * qy + 2.8, 3);
        G[gy * gw + gx] = fbm(px + warp * rx, py + warp * ry, 4);
        GQ[gy * gw + gx] = Math.sqrt(qx * qx + qy * qy);
      }
    }

    function upsample() {
      const cr = (a, b, c, d) => (-a + 9 * b + 9 * c - d) / 16;
      const T = new Float32Array(w * gh);
      for (let gy = 0; gy < gh; gy++) {
        const rOff = gy * gw;
        for (let x = 0; x < w; x++) {
          const c = (x >> 1) + 1;
          T[gy * w + x] = x & 1 ? cr(G[rOff + c - 1], G[rOff + c], G[rOff + c + 1], G[rOff + c + 2]) : G[rOff + c];
        }
      }
      for (let y = 0; y < h; y++) {
        const c = (y >> 1) + 1;
        for (let x = 0; x < w; x++) {
          F[y * w + x] =
            y & 1 ? cr(T[(c - 1) * w + x], T[c * w + x], T[(c + 1) * w + x], T[(c + 2) * w + x]) : T[c * w + x];
          const gx = (x >> 1) + 1;
          const q0 = GQ[c * gw + gx];
          const qx = x & 1 ? (q0 + GQ[c * gw + gx + 1]) / 2 : q0;
          const q1 = y & 1 ? (x & 1 ? (GQ[(c + 1) * gw + gx] + GQ[(c + 1) * gw + gx + 1]) / 2 : GQ[(c + 1) * gw + gx]) : qx;
          Q[y * w + x] = (qx + q1) / 2;
        }
      }
    }

    function colorize() {
      const sample = [];
      const stride = Math.max(1, Math.floor(F.length / 4096));
      for (let i = 0; i < F.length; i += stride) sample.push(F[i]);
      sample.sort((a, b) => a - b);
      const lo = sample[Math.floor(sample.length * 0.02)];
      const hi = sample[Math.floor(sample.length * 0.98)];
      const k = 1 / (hi - lo || 1);
      const lx = -0.55;
      const ly = -0.65;
      const lz = 0.52;
      const slope = k * m * 0.012;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = y * w + x;
          let t = (F[i] - lo) * k;
          t = t < 0 ? 0 : t > 1 ? 1 : t;
          let j = 1;
          while (j < stops.length - 1 && stops[j].t < t) j++;
          const a = stops[j - 1];
          const b = stops[j];
          let f = (t - a.t) / (b.t - a.t || 1);
          f = f < 0 ? 0 : f > 1 ? 1 : f;
          f = f * f * (3 - 2 * f);
          const gx = (F[x < w - 1 ? i + 1 : i] - F[x > 0 ? i - 1 : i]) * slope;
          const gy = (F[y < h - 1 ? i + w : i] - F[y > 0 ? i - w : i]) * slope;
          const nd = (-gx * lx - gy * ly + lz) / Math.sqrt(gx * gx + gy * gy + 1);
          const spec = Math.pow(nd > 0 ? nd : 0, 24) * gloss * 255;
          const silk = 1 + 0.035 * Math.sin(t * 150 + Q[i] * 24);
          const vein = veins * Math.max(0, 1 - Math.abs(Q[i] - 0.42) * 14) * 0.6;
          const lit = (0.82 + 0.28 * nd) * silk * (1 - vein);
          pixels[i * 4] = (a.c[0] + (b.c[0] - a.c[0]) * f) * lit + spec;
          pixels[i * 4 + 1] = (a.c[1] + (b.c[1] - a.c[1]) * f) * lit + spec;
          pixels[i * 4 + 2] = (a.c[2] + (b.c[2] - a.c[2]) * f) * lit + spec;
          pixels[i * 4 + 3] = 255;
        }
      }
    }

    return {
      width: w,
      height: h,
      pixels,
      step(rows) {
        if (row >= gh) return true;
        const end = Math.min(gh, row + Math.max(1, rows));
        while (row < end) field(row++);
        if (row < gh) return false;
        upsample();
        colorize();
        return true;
      },
    };
  }

  function fanSlot(index, count) {
    return count <= 1 ? 0 : (index / (count - 1)) * 2 - 1;
  }

  const recipeOf = (art) => (typeof art === 'string' ? (ART_PRESETS[art] || ART_PRESETS.aurora) : art);

  const artCache = new Map();
  const queue = [];
  let pumping = false;

  function pump() {
    if (pumping) return;
    pumping = true;
    function tick() {
      const until = performance.now() + 7;
      while (queue.length && performance.now() < until) {
        const head = queue[0];
        if (head.job.step(4)) {
          queue.shift();
          const c = document.createElement('canvas');
          c.width = head.job.width;
          c.height = head.job.height;
          const g = c.getContext('2d');
          if (g) g.putImageData(new ImageData(head.job.pixels, c.width, c.height), 0, 0);
          head.done(c);
        }
      }
      if (queue.length) requestAnimationFrame(tick);
      else pumping = false;
    }
    requestAnimationFrame(tick);
  }

  function paint(recipe, seed, w, h, priority) {
    const key = JSON.stringify([recipe, seed, w, h]);
    let p = artCache.get(key);
    if (!p) {
      p = new Promise((done) => {
        let at = queue.length;
        while (at > 1 && queue[at - 1].priority > priority) at--;
        queue.splice(at, 0, { job: createArtJob(w, h, recipe, seed), priority, done });
        pump();
      });
      artCache.set(key, p);
    }
    return p;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const W = 340;
  const H = 272;
  const HEADROOM = 54;
  const FRONT_TOP = 74;
  const FRONT_H = H - FRONT_TOP;
  const SHEET_W = 272;
  const SHEET_H = 184;
  const MAX_VISIBLE = 4;

  const BACK_PATH =
    'M0 56A22 22 0 0 1 22 34L146 34C170 34 172 0 198 0L318 0A22 22 0 0 1 340 22L340 250A22 22 0 0 1 318 272L22 272A22 22 0 0 1 0 250Z';
  const FRONT_PATH =
    'M0 22A22 22 0 0 1 22 0L118 0C144 0 146 32 172 32L318 32A22 22 0 0 1 340 54L340 ' +
    (FRONT_H - 22) +
    'A22 22 0 0 1 318 ' +
    FRONT_H +
    'L22 ' +
    FRONT_H +
    'A22 22 0 0 1 0 ' +
    (FRONT_H - 22) +
    'Z';

  let uidCounter = 0;

  function renderArtIntoCanvas(canvas, art, seed, w, h, density, priority) {
    if (!canvas) return;
    const pw = Math.max(1, Math.round(w * density));
    const ph = Math.max(1, Math.round(h * density));
    paint(recipeOf(art), seed, pw, ph, priority).then((src) => {
      if (!document.body.contains(canvas)) return;
      canvas.width = src.width;
      canvas.height = src.height;
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.drawImage(src, 0, 0);
      canvas.setAttribute('data-ready', 'true');
    });
  }

  function createGlassFolder(container, config) {
    if (!container) return null;

    const uid = 'gf' + ++uidCounter;
    const label = config.label || 'Folder';
    const tone = config.tone || 'dark';
    const art = config.art || 'aurora';
    const seed = config.seed != null ? config.seed : 3;
    const action = config.action || 'more';
    const labelPlacement = config.labelPlacement || 'bottom-left';
    const appear = config.appear !== false;
    const appearDelay = Number(config.appearDelay || 0);
    const desiredWidth = Number(config.width || 332);

    const files = (config.files || []).slice();
    const menuLinks = (config.menu || []).slice();
    let isOpen = Boolean(config.defaultOpen);
    let isMenuOpen = false;
    let currentWidth = desiredWidth;

    const root = document.createElement('div');
    root.className = 'gf-root';
    root.setAttribute('data-tone', tone);
    root.setAttribute('data-place', labelPlacement);
    if (!appear) root.setAttribute('data-entered', 'true');

    function calcResponsiveWidth() {
      const parentW = container.clientWidth || window.innerWidth;
      const maxFit = Math.max(248, parentW - 24);
      return Math.min(desiredWidth, maxFit);
    }

    currentWidth = calcResponsiveWidth();
    let k = currentWidth / W;
    let density = Math.min(1.5, Math.max(1, window.devicePixelRatio || 1)) * k;

    root.style.width = currentWidth + 'px';
    root.style.height = Math.round((H + HEADROOM) * k) + 'px';

    const metaText = config.meta || (files.length + (files.length === 1 ? ' item' : ' items'));

    const menuItems = [
      { label: isOpen ? 'Close folder' : 'Open folder', type: 'toggle' },
      ...menuLinks,
    ];

    root.innerHTML = `
      <div class="gf-stage" style="transform: translateY(${HEADROOM * k}px) scale(${k});">
        <div class="gf-tilt">
          <div class="gf-shadow" aria-hidden="true"></div>
          <div class="gf-back" style="clip-path: path('${BACK_PATH}');" aria-hidden="true">
            ${art !== 'none' ? `<canvas class="gf-art gf-back-art" aria-hidden="true" style="width:${W + 24}px;height:${H + 24}px;max-width:none;"></canvas>` : ''}
            <div class="gf-back-sheen"></div>
          </div>
          <svg class="gf-rim gf-back-rim" viewBox="0 0 ${W} ${H}" aria-hidden="true">
            <path d="${BACK_PATH}" />
          </svg>
          <div class="gf-front" style="clip-path: path('${FRONT_PATH}');">
            <div class="gf-tint" aria-hidden="true"></div>
            <div class="gf-spec" aria-hidden="true"></div>
            <svg class="gf-rim gf-front-rim" viewBox="0 0 ${W} ${FRONT_H}" aria-hidden="true">
              <defs>
                <linearGradient id="gf-rim-${uid}" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stop-color="#fff" stop-opacity="0.95" />
                  <stop offset="0.35" stop-color="#fff" stop-opacity="0.35" />
                  <stop offset="1" stop-color="#fff" stop-opacity="0.12" />
                </linearGradient>
              </defs>
              <path d="${FRONT_PATH}" stroke="url(#gf-rim-${uid})" />
            </svg>
            <button type="button" class="gf-hit" aria-expanded="${isOpen ? 'true' : 'false'}" aria-label="Open ${escapeHtml(label)}, ${files.length} items"></button>
            <div class="gf-label">
              <span class="gf-title">${escapeHtml(label)}</span>
              <span class="gf-meta">${escapeHtml(metaText)}</span>
            </div>
          </div>
          <div class="gf-files" role="list" aria-label="${escapeHtml(label)} contents"></div>
          ${action !== 'none' ? `
            <button type="button" class="gf-key gf-key--${action}"
              aria-label="${action === 'add' ? 'Add a file to ' + escapeHtml(label) : 'More options for ' + escapeHtml(label)}"
              ${action === 'more' ? `aria-haspopup="menu" aria-expanded="false" aria-controls="gf-menu-${uid}"` : ''}>
              ${action === 'add'
                ? '<svg class="gf-glyph gf-glyph--plus" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.5v15M4.5 12h15" /></svg>'
                : '<svg class="gf-glyph gf-glyph--more" viewBox="0 0 30 12" aria-hidden="true"><rect x="1" y="1.5" width="8" height="9" rx="3.4" /><rect x="11" y="1.5" width="8" height="9" rx="3.4" /><rect x="21" y="1.5" width="8" height="9" rx="3.4" /></svg>'
              }
            </button>
          ` : ''}
          ${action === 'more' ? `<div id="gf-menu-${uid}" role="menu" aria-label="${escapeHtml(label)} options" class="gf-menu"></div>` : ''}
        </div>
      </div>
    `;

    container.appendChild(root);

    const stageEl = root.querySelector('.gf-stage');
    const hitEl = root.querySelector('.gf-hit');
    const filesEl = root.querySelector('.gf-files');
    const keyEl = root.querySelector('.gf-key');
    const menuEl = root.querySelector('.gf-menu');
    const backArtCanvas = root.querySelector('.gf-back-art');

    if (backArtCanvas && art !== 'none') {
      renderArtIntoCanvas(backArtCanvas, art, seed, W + 24, H + 24, density, 0);
    }

    function renderSheets() {
      const start = Math.max(0, files.length - MAX_VISIBLE);
      const visible = files.slice(start);
      filesEl.innerHTML = visible.map((file, v) => {
        const slot = fanSlot(v, visible.length);
        const depth = visible.length - 1 - v;
        const j = rng(hashString(file.name) + v);
        const jx = ((j() - 0.5) * 10).toFixed(2) + 'px';
        const jr = ((j() - 0.5) * 3.2).toFixed(2) + 'deg';
        const isPicture = Boolean(file.art || file.image);
        const tag = file.href ? 'a' : 'button';
        const attrs = file.href ? `href="${escapeHtml(file.href)}"` : 'type="button"';
        const artMarkup = isPicture
          ? (file.image
              ? `<img class="gf-sheet-art" src="${escapeHtml(file.image)}" alt="" width="${SHEET_W}" height="${SHEET_H}" draggable="false" />`
              : `<canvas class="gf-sheet-art" data-sheet-art="${v}" aria-hidden="true" style="width:${SHEET_W}px;height:${SHEET_H}px;max-width:none;"></canvas>`)
          : `<span class="gf-lines" aria-hidden="true"><i style="width:86%"></i><i style="width:92%"></i><i style="width:64%"></i><i style="width:88%"></i><i style="width:42%"></i></span>`;

        return `
          <div role="listitem" class="gf-sheet-slot">
            <${tag} ${attrs} class="gf-sheet${isPicture ? ' gf-sheet--art' : ''}" data-sheet-idx="${start + v}"
              style="--gf-slot:${slot};--gf-depth:${depth};--gf-jx:${jx};--gf-jr:${jr};z-index:${v + 1};">
              ${artMarkup}
              <span class="gf-sheet-head">
                <span class="gf-sheet-name">${escapeHtml(file.name)}</span>
                ${file.meta ? `<span class="gf-sheet-meta">${escapeHtml(file.meta)}</span>` : ''}
              </span>
            </${tag}>
          </div>
        `;
      }).join('');

      visible.forEach((file, v) => {
        if (file.art && !file.image) {
          const canvas = filesEl.querySelector(`canvas[data-sheet-art="${v}"]`);
          if (canvas) {
            renderArtIntoCanvas(canvas, file.art, hashString(file.name) % 997, SHEET_W, SHEET_H, Math.min(density, 1.25), 1);
          }
        }
      });

      filesEl.querySelectorAll('.gf-sheet').forEach((sheetBtn) => {
        sheetBtn.addEventListener('click', (e) => {
          const idx = Number(sheetBtn.getAttribute('data-sheet-idx'));
          const file = files[idx];
          if (typeof config.onFileSelect === 'function' && file) {
            config.onFileSelect(file, idx, e, root);
          }
        });
      });

      filesEl.toggleAttribute('inert', !isOpen);
    }

    function renderMenu() {
      if (!menuEl) return;
      const items = [{ label: isOpen ? 'Close folder' : 'Open folder', type: 'toggle' }, ...menuLinks];
      menuEl.innerHTML = items.map((item, idx) => `
        <button type="button" role="menuitem" data-menu-idx="${idx}"
          ${!isMenuOpen ? 'disabled tabindex="-1"' : ''}
          class="gf-menu-item${item.danger ? ' gf-menu-item--danger' : ''}">
          ${escapeHtml(item.label)}
        </button>
      `).join('');

      menuEl.querySelectorAll('[role="menuitem"]').forEach((btn, idx) => {
        btn.addEventListener('click', () => {
          const item = items[idx];
          setMenuOpen(false);
          if (keyEl) keyEl.focus();
          if (item.type === 'toggle') {
            setOpen(!isOpen);
          } else if (item.href) {
            window.location.href = item.href;
          } else if (typeof item.onSelect === 'function') {
            item.onSelect();
          }
        });
      });
    }

    function setOpen(next) {
      isOpen = Boolean(next);
      if (isOpen) root.setAttribute('data-open', 'true');
      else root.removeAttribute('data-open');
      hitEl.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      hitEl.setAttribute('aria-label', `${isOpen ? 'Close' : 'Open'} ${label}, ${files.length} items`);
      filesEl.toggleAttribute('inert', !isOpen);
      renderMenu();
    }

    function setMenuOpen(next) {
      if (!menuEl) return;
      isMenuOpen = Boolean(next);
      if (isMenuOpen) menuEl.setAttribute('data-open', 'true');
      else menuEl.removeAttribute('data-open');
      if (keyEl) keyEl.setAttribute('aria-expanded', isMenuOpen ? 'true' : 'false');
      renderMenu();
      if (isMenuOpen) {
        const first = menuEl.querySelector('[role="menuitem"]');
        if (first) first.focus();
      }
    }

    renderSheets();
    renderMenu();
    if (isOpen) setOpen(true);

    hitEl.addEventListener('click', () => {
      setMenuOpen(false);
      setOpen(!isOpen);
    });

    if (keyEl && action === 'more') {
      keyEl.addEventListener('click', (e) => {
        e.stopPropagation();
        setMenuOpen(!isMenuOpen);
      });
    }

    if (menuEl) {
      menuEl.addEventListener('keydown', (e) => {
        const items = Array.from(menuEl.querySelectorAll('[role="menuitem"]'));
        const at = items.indexOf(document.activeElement);
        const go = (i) => {
          e.preventDefault();
          const target = items[(i + items.length) % items.length];
          if (target) target.focus();
        };
        if (e.key === 'ArrowDown') go(at + 1);
        else if (e.key === 'ArrowUp') go(at - 1);
        else if (e.key === 'Home') go(0);
        else if (e.key === 'End') go(items.length - 1);
        else if (e.key === 'Tab') setMenuOpen(false);
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (isMenuOpen) {
        setMenuOpen(false);
        if (keyEl) keyEl.focus();
      } else if (isOpen) {
        setOpen(false);
        hitEl.focus();
      }
    });

    document.addEventListener('pointerdown', (e) => {
      const t = e.target;
      if (isMenuOpen && menuEl && !menuEl.contains(t) && keyEl && !keyEl.contains(t)) {
        setMenuOpen(false);
      }
      if (isOpen && !isMenuOpen && !root.contains(t)) {
        setOpen(false);
      }
    });

    // Cursor light & subtle tilt
    let raf = 0;
    let px = 0;
    let py = 0;
    function writePointer() {
      raf = 0;
      root.style.setProperty('--gf-px', px.toFixed(3));
      root.style.setProperty('--gf-py', py.toFixed(3));
    }
    root.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const r = root.getBoundingClientRect();
      px = ((e.clientX - r.left) / r.width) * 2 - 1;
      py = ((e.clientY - r.top) / r.height) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(writePointer);
    });
    root.addEventListener('pointerleave', () => {
      px = 0;
      py = 0;
      if (!raf) raf = requestAnimationFrame(writePointer);
    });

    // Entrance reveal on scroll
    if (appear) {
      if (typeof IntersectionObserver === 'function') {
        const io = new IntersectionObserver((entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          io.disconnect();
          setTimeout(() => root.setAttribute('data-entered', 'true'), appearDelay);
        }, { threshold: 0.18 });
        io.observe(root);
      } else {
        root.setAttribute('data-entered', 'true');
      }
    }

    // Responsive rescale on resize
    function handleResize() {
      const nextW = calcResponsiveWidth();
      if (Math.abs(nextW - currentWidth) < 2) return;
      currentWidth = nextW;
      k = currentWidth / W;
      root.style.width = currentWidth + 'px';
      root.style.height = Math.round((H + HEADROOM) * k) + 'px';
      stageEl.style.transform = `translateY(${HEADROOM * k}px) scale(${k})`;
    }
    if (typeof ResizeObserver === 'function') {
      const ro = new ResizeObserver(handleResize);
      ro.observe(container);
    } else {
      window.addEventListener('resize', handleResize);
    }

    return { root, setOpen };
  }

  function showFolderDetailNote(noteEl, title, desc) {
    if (!noteEl) return;
    noteEl.innerHTML = `<span class="qh-folder-note-title">${escapeHtml(title)}</span> <span class="qh-folder-note-sep">&mdash;</span> <span class="qh-folder-note-desc">${escapeHtml(desc)}</span>`;
    noteEl.classList.add('is-active');
  }

  function mountAboutFolders() {
    const host = document.getElementById('about-mission-vision-folders');
    if (!host || host.dataset.gfMounted === 'true') return;
    host.dataset.gfMounted = 'true';

    const noteEl = document.getElementById('about-folder-detail-note');
    const items = [
      {
        label: 'Our Mission',
        meta: 'Replace Friction · Scale Cleanly',
        caption: 'Replace brittle spreadsheets and manual workflows with reliable, documented cloud software.',
        art: 'aurora',
        seed: 3,
        delay: 0,
        files: [
          {
            name: 'Replace Manual Ops',
            meta: 'Workflows',
            art: 'glacier',
            detail: 'We eliminate brittle spreadsheets, slow internal portals, and fragmented manual handoffs.',
          },
          {
            name: 'Cloud Reliability',
            meta: 'Architecture',
            art: 'dusk',
            detail: 'Documented cloud infrastructure and resilient web systems built to scale without friction.',
          },
          {
            name: 'Start Inquiry',
            meta: 'Contact Studio',
            href: 'contact.html',
          },
        ],
        menu: [
          { label: 'Scope a Project', href: 'scope.html' },
          { label: 'Talk to Engineers', href: 'contact.html' },
        ],
      },
      {
        label: 'Our Vision',
        meta: 'Direct Teams · Clean Ownership',
        caption: 'Direct collaboration and clean codebases that internal teams operate cleanly after launch.',
        art: 'ember',
        seed: 11,
        delay: 130,
        files: [
          {
            name: 'Direct Collaboration',
            meta: 'Senior-Led',
            art: 'verdant',
            detail: 'Work directly with the engineers writing your software through clear sprint demos.',
          },
          {
            name: 'Legible Codebases',
            meta: 'Maintainable',
            art: 'aurora',
            detail: 'Structured modular codebases your internal team can understand and extend effortlessly.',
          },
          {
            name: '100% IP Ownership',
            meta: 'Zero Lock-In',
            href: 'scope.html',
          },
        ],
        menu: [
          { label: 'Explore Services', href: 'index.html#division-01' },
          { label: 'Scope a Project', href: 'scope.html' },
        ],
      },
    ];

    items.forEach((item) => {
      const col = document.createElement('div');
      col.className = 'qh-folder-card-col';
      const slot = document.createElement('div');
      slot.className = 'qh-folder-slot';
      const caption = document.createElement('p');
      caption.className = 'qh-folder-caption';
      caption.textContent = item.caption;
      col.appendChild(slot);
      col.appendChild(caption);
      host.appendChild(col);

      createGlassFolder(slot, {
        label: item.label,
        meta: item.meta,
        tone: 'dark',
        art: item.art,
        seed: item.seed,
        action: 'more',
        labelPlacement: 'bottom-left',
        width: 340,
        appear: true,
        appearDelay: item.delay,
        files: item.files,
        menu: item.menu,
        onFileSelect(file) {
          if (!file.href && file.detail) {
            showFolderDetailNote(noteEl, file.name, file.detail);
          }
        },
      });
    });
  }

  function mountIndustryPillarFolders() {
    const host = document.getElementById('industries-advantage-folders');
    if (!host || host.dataset.gfMounted === 'true') return;
    host.dataset.gfMounted = 'true';

    const noteEl = document.getElementById('industries-folder-detail-note');
    const items = [
      {
        label: 'Collaboration',
        meta: '01 · Direct Developer Access',
        caption: 'Work directly with engineers through regular updates and structured milestone reviews.',
        art: 'aurora',
        seed: 5,
        delay: 0,
        files: [
          {
            name: 'Direct Engineers',
            meta: 'Zero Middlemen',
            art: 'glacier',
            detail: 'Communicate directly with the developers building your software across dedicated channels.',
          },
          {
            name: 'Sprint Reviews',
            meta: 'Weekly Demos',
            art: 'dusk',
            detail: 'Predictable checkpoint reviews keep architecture, progress, and business goals aligned.',
          },
          {
            name: 'Start Consultation',
            meta: 'Schedule Call',
            href: 'contact.html',
          },
        ],
        menu: [{ label: 'Book Architecture Call', href: 'contact.html' }],
      },
      {
        label: 'Clean Code',
        meta: '02 · Modern Web Standards',
        caption: 'Modern, production-tested conventions optimized for fast loads and cross-device UX.',
        art: 'glacier',
        seed: 9,
        delay: 100,
        files: [
          {
            name: 'Modern Stack',
            meta: 'Production Tested',
            art: 'aurora',
            detail: 'Built with clean coding standards, typed contracts, and modular components.',
          },
          {
            name: 'Speed & Mobile',
            meta: 'Responsive UX',
            art: 'verdant',
            detail: 'Engineered for crisp Core Web Vitals and consistent responsiveness across all viewports.',
          },
          {
            name: 'Inspect Specs',
            meta: 'Service Standards',
            href: 'software-web.html',
          },
        ],
        menu: [{ label: 'View Engineering Stack', href: 'software-web.html' }],
      },
      {
        label: 'Full Ownership',
        meta: '03 · Zero Lock-In',
        caption: 'All repositories, deployed infrastructure, design assets, and docs transferred to you.',
        art: 'verdant',
        seed: 14,
        delay: 200,
        files: [
          {
            name: 'Source Repositories',
            meta: '100% Transfer',
            art: 'dusk',
            detail: 'Complete GitHub repositories and source code ownership transfer directly to your organization.',
          },
          {
            name: 'Infra & Assets',
            meta: 'Full Control',
            art: 'glacier',
            detail: 'Cloud environments, credentials, and architecture documentation remain under your control.',
          },
          {
            name: 'Scope Deliverables',
            meta: 'Configure Build',
            href: 'scope.html',
          },
        ],
        menu: [{ label: 'Configure Scope', href: 'scope.html' }],
      },
      {
        label: 'Launch Support',
        meta: '04 · 30-Day Post-Launch',
        caption: 'Clearly defined milestone agreements backed by 30-day complimentary launch support.',
        art: 'ember',
        seed: 21,
        delay: 300,
        files: [
          {
            name: 'Milestone Scopes',
            meta: 'Clear Agreements',
            art: 'aurora',
            detail: 'Structured milestone plans and agreed timelines eliminate ambiguity from kickoff to deploy.',
          },
          {
            name: '30-Day Support',
            meta: 'Post-Launch',
            art: 'verdant',
            detail: 'Complimentary 30-day post-launch support keeps operations smooth and resolves issues fast.',
          },
          {
            name: 'Start a Project',
            meta: '24h Response',
            href: 'contact.html',
          },
        ],
        menu: [{ label: 'Request Proposal', href: 'contact.html' }],
      },
    ];

    items.forEach((item) => {
      const col = document.createElement('div');
      col.className = 'qh-folder-card-col';
      const slot = document.createElement('div');
      slot.className = 'qh-folder-slot';
      const caption = document.createElement('p');
      caption.className = 'qh-folder-caption';
      caption.textContent = item.caption;
      col.appendChild(slot);
      col.appendChild(caption);
      host.appendChild(col);

      createGlassFolder(slot, {
        label: item.label,
        meta: item.meta,
        tone: 'dark',
        art: item.art,
        seed: item.seed,
        action: 'more',
        labelPlacement: 'bottom-left',
        width: 320,
        appear: true,
        appearDelay: item.delay,
        files: item.files,
        menu: item.menu,
        onFileSelect(file) {
          if (!file.href && file.detail) {
            showFolderDetailNote(noteEl, file.name, file.detail);
          }
        },
      });
    });
  }

  function boot() {
    mountAboutFolders();
    mountIndustryPillarFolders();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.QubithrsGlassFolder = {
    ART_PRESETS,
    hexToRgb,
    rng,
    hashString,
    createArtJob,
    fanSlot,
    createGlassFolder,
    mountAboutFolders,
    mountIndustryPillarFolders,
  };
})();
