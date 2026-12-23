/**
 * QUBITHRS · Liquid Glass Accordion ("Spillway")
 * Ported from Nimbus UI (https://21st.dev/@gughigug/components/liquid-glass-accordion)
 * by guglielmogiannattasio.it · MIT License
 *
 * WebGL Waterline physics engine (paused off-screen) with automatic CSS pool
 * fallback and full reduced-motion + keyboard accessibility support.
 */
(function () {
  'use strict';

  const PAD = 14; // canvas bleed around the card for shadows and ripples
  const R = 20;   // pool corner radius

  const VERT_SRC = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const FRAG_SRC = `precision highp float;
uniform vec2 uRes;uniform float uDpr;uniform float uTime;uniform vec4 uCard;
uniform vec4 uBox[2];uniform float uBoxR[2];uniform vec4 uSat[4];uniform vec4 uRip[6];uniform vec3 uMouse;uniform vec3 uFront;
uniform float uDark;uniform float uAmb;
float sdRB(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float dropD(vec2 p){float d=1e4;
 for(int i=0;i<2;i++){vec4 B=uBox[i];if(B.z>.5){vec2 q=p;
  if(i==int(uFront.z)){float f=exp(-pow(q.y-uFront.x,2.)/260.);q.y+=f*uFront.y*(sin(q.x*.075+uTime*6.)+.5*sin(q.x*.19-uTime*4.3));}
  d=smin(d,sdRB(q-B.xy,B.zw,uBoxR[i]),13.);}}
 for(int i=0;i<4;i++){vec4 S=uSat[i];if(S.z>.5){d=smin(d,length(p-S.xy)-S.z,13.);}}
 return d;}
float cardD(vec2 p){vec2 h=uCard.zw*.5;return sdRB(p-uCard.xy-h,h,28.);}
float lens(float d,float w){float t=clamp(-d/w,0.,1.);return sqrt(1.-(1.-t)*(1.-t));}
float waves(vec2 p){float w=0.;
 for(int i=0;i<6;i++){vec4 R=uRip[i];if(R.w>0.){float x=length(p-R.xy)-R.z*240.;w+=R.w*exp(-R.z*1.7)*sin(x*.3)*exp(-x*x/700.);}}
 vec2 m=p-uMouse.xy;w+=uMouse.z*3.6*exp(-dot(m,m)/1400.);
 w+=uAmb*(sin(p.x*.04+p.y*.02+uTime*1.1)*.45+sin(p.x*.11-uTime*.8+p.y*.13)*.25);return w;}
float H(vec2 p){float dc=cardD(p);return lens(dc,18.)*2.4+lens(dropD(p),11.)*7.5+waves(p)*smoothstep(0.,9.,-dc);}
float caus(vec2 p,float t){vec2 q=p;float c=0.;for(int i=0;i<3;i++){q+=vec2(sin(q.y*1.1+t),cos(q.x*1.3-t*.7))*.6;c+=1./(1.+16.*abs(sin(q.x)*sin(q.y)));}return c/3.;}
void main(){
 vec2 p=vec2(gl_FragCoord.x,uRes.y*uDpr-gl_FragCoord.y)/uDpr;
 float dp=cardD(p);if(dp>16.){gl_FragColor=vec4(0.);return;}
 float dd=dropD(p);
 float h0=H(p);vec3 n=normalize(vec3(h0-H(p+vec2(1.,0.)),h0-H(p+vec2(0.,1.)),1.));
 vec3 V=vec3(0.,0.,1.);
 float spec=pow(max(dot(reflect(-normalize(vec3(-.45,-.8,.85)),n),V),0.),70.);
 float spec2=pow(max(dot(reflect(-normalize(vec3(.6,.75,.7)),n),V),0.),22.)*.3;
 float fres=clamp((1.-n.z)*4.,0.,1.);
 vec3 irid=.5+.5*cos(6.2831*(vec3(0.,.33,.67)+fres*.85+p.x*.0028+p.y*.0015+uTime*.035));
 float pm=smoothstep(1.,-1.,dp);float dm=smoothstep(1.,-1.,dd)*smoothstep(1.,-2.,dp);
 float sh=smoothstep(9.,-9.,dropD(p-vec2(0.,5.)))*(1.-dm)*pm*(.11+.07*uDark);
 vec3 c=vec3(0.,.14,.36)*sh;float a=sh;
 float pa=clamp(pm*(fres*.5+spec*.9+spec2),0.,1.);
 c=mix(vec3(1.),irid,.5*fres)*pa+c*(1.-pa);a=pa+a*(1.-pa);
 float th=lens(dd,11.);
 float cs=caus((p+n.xy*th*18.)*.085,uTime*.9);
 vec3 tint=mix(vec3(.80,.95,1.),vec3(.55,.82,1.),uDark);
 float rim=dm*(1.-smoothstep(0.,8.,-dd));
 float cres=dm*smoothstep(.12,.55,dot(n.xy,normalize(vec2(.55,.85))))*smoothstep(0.,3.,-dd);
 float body=.5+.5*clamp(-n.y*3.,-1.,1.);
 float da=dm*(.26+.14*body)*(1.-.35*uDark);vec3 dc=mix(tint,vec3(1.),body*.6);
 float la=rim*.22;vec3 lc=mix(vec3(0.,.42,.78),vec3(.1,.55,.95),uDark);dc=lc*la+dc*da*(1.-la);da=la+da*(1.-la);
 la=clamp(cres*.7+smoothstep(.6,1.,cs)*.28*th*dm,0.,1.);dc=vec3(1.)*la+dc*(1.-la);da=la+da*(1.-la);
 la=clamp(dm*(spec*1.2+spec2*.5),0.,1.);dc=vec3(1.)*la+dc*(1.-la);da=la+da*(1.-la);
 la=dm*smoothstep(-2.,0.,dd)*.4;dc=mix(vec3(1.),irid,.35)*la+dc*(1.-la);da=la+da*(1.-la);
 c=dc+c*(1.-da);a=da+a*(1.-da);
 gl_FragColor=vec4(c,a);
}`;

  let nextUid = 0;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function makeBox() {
    return { x: 0, y: 0, w: 0, h: 0, vx: 0, vy: 0, vw: 0, vh: 0 };
  }

  function initGL(canvas) {
    let gl = null;
    try {
      gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
    } catch (_) {
      return null;
    }
    if (!gl) return null;

    function compile(type, src) {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    }

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    const program = gl.createProgram();
    if (!vs || !fs || !program) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      if (program) gl.deleteProgram(program);
      return null;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return null;
    }

    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

    const loc = gl.getAttribLocation(program, 'a');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = {};
    ['uRes', 'uDpr', 'uTime', 'uCard', 'uBox', 'uBoxR', 'uSat', 'uRip', 'uMouse', 'uFront', 'uDark', 'uAmb'].forEach((name) => {
      u[name] = gl.getUniformLocation(program, name);
    });

    return { gl, u, program, buffer, vs, fs };
  }

  /**
   * Mount a Nimbus UI Liquid Glass Accordion inside `host`.
   * Returns a cleanup function for teardown/navigation.
   */
  function mountLiquidAccordion(host, options) {
    if (!host) return null;

    if (typeof host._nimbusCleanup === 'function') {
      host._nimbusCleanup();
      host._nimbusCleanup = null;
    }

    const opts = options || {};
    const items = Array.isArray(opts.items) ? opts.items : [];
    if (!items.length) {
      host.innerHTML = '';
      return null;
    }

    const defaultOpen = opts.defaultOpen !== undefined ? opts.defaultOpen : 0;
    const collapsible = opts.collapsible !== undefined ? Boolean(opts.collapsible) : true;
    const tone = opts.tone === 'light' ? 'light' : 'dark';
    const sound = Boolean(opts.sound);
    const headingLevel = [2, 3, 4, 5, 6].includes(Number(opts.headingLevel)) ? Number(opts.headingLevel) : 3;
    const H = `h${headingLevel}`;
    const uid = `nf-${++nextUid}`;

    const initialOpen =
      typeof defaultOpen === 'number' && defaultOpen >= 0 && defaultOpen < items.length ? defaultOpen : null;

    host.innerHTML = `
      <div class="nimbus-faq ${opts.className ? escapeHtml(opts.className) : ''}" data-tone="${tone}" data-gl="on">
        <span class="nf-glass" aria-hidden="true"></span>
        <canvas class="nf-water" aria-hidden="true"></canvas>
        <span class="nf-pool" aria-hidden="true"></span>
        ${items
          .map((it, i) => {
            const isOpen = initialOpen === i;
            const base = `${uid}-${i}`;
            const qText = it.question != null ? it.question : it.q || '';
            const aText = it.answer != null ? it.answer : it.a || '';
            return `
              <div class="nf-item" data-open="${isOpen ? 'true' : 'false'}" data-nf-item="${i}">
                <${H} class="nf-h">
                  <button
                    type="button"
                    id="${base}-q"
                    class="nf-q"
                    aria-expanded="${isOpen ? 'true' : 'false'}"
                    aria-controls="${base}-a"
                    ${isOpen && !collapsible ? 'aria-disabled="true"' : ''}
                  >
                    <span class="nf-qt">${escapeHtml(qText)}</span>
                    <span class="nf-ico" aria-hidden="true"></span>
                  </button>
                </${H}>
                <div class="nf-panel" id="${base}-a" role="region" aria-labelledby="${base}-q">
                  <div class="nf-inner">
                    <div class="nf-a"><p>${escapeHtml(aText)}</p></div>
                  </div>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;

    const root = host.querySelector('.nimbus-faq');
    const cv = root.querySelector('.nf-water');
    const poolEl = root.querySelector('.nf-pool');
    const itemEls = Array.from(root.querySelectorAll('.nf-item'));
    const btnEls = itemEls.map((el) => el.querySelector('.nf-q'));
    const iconEls = itemEls.map((el) => el.querySelector('.nf-ico'));

    const s = {
      a: makeBox(),
      b: makeBox(),
      lead: 0,
      lagUntil: 0,
      sats: [],
      rips: [],
      mouse: { x: 0, y: 0, s: 0, on: false },
      open: initialOpen,
      lastIdx: initialOpen !== null ? initialOpen : 0,
      moving: false,
      split: false,
      ready: false,
      w: 0,
      h: 0,
      ch: 0,
      visible: true,
      reduce: Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches),
      raf: 0,
      last: 0,
      time: 0,
      glc: null,
      audio: null,
    };

    const darkVal = tone === 'dark' ? 1 : 0;

    function target() {
      if (!root) return null;
      if (s.open !== null) {
        const el = itemEls[s.open];
        if (!el) return null;
        return {
          x: PAD + s.w / 2,
          y: PAD + el.offsetTop + el.offsetHeight / 2,
          w: Math.max(0, s.w / 2 - 8),
          h: Math.max(4, el.offsetHeight / 2 - 1),
        };
      }
      const ic = iconEls[s.lastIdx];
      if (!ic) return null;
      const r = root.getBoundingClientRect();
      const b = ic.getBoundingClientRect();
      return {
        x: PAD + b.left - r.left + b.width / 2,
        y: PAD + b.top - r.top + b.height / 2,
        w: 0,
        h: 0,
      };
    }

    function draw() {
      const head = s.lead === 0 ? s.a : s.b;
      const tail = s.lead === 0 ? s.b : s.a;
      const gap = Math.abs(head.y - tail.y) - (head.h + tail.h);
      const thin = Math.max(0, Math.min(1, (gap + 80) / 70));

      function shape(B, k) {
        const w = B.w * (1 - k * thin);
        const h = B.h;
        const r = Math.max(0, Math.min(R + (Math.min(w, h) - R) * thin, w, h));
        return { w, h, r };
      }

      const hs = shape(head, 0.22);
      const ts = shape(tail, 0.5);

      if (s.glc) {
        const { gl: c, u } = s.glc;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
        c.viewport(0, 0, c.drawingBufferWidth, c.drawingBufferHeight);
        c.uniform2f(u.uRes, s.w + PAD * 2, s.ch);
        c.uniform1f(u.uDpr, dpr);
        c.uniform1f(u.uTime, s.time);
        c.uniform4f(u.uCard, PAD, PAD, s.w, s.h);
        const on = (B) => B.w > 1 && B.h > 1;
        c.uniform4fv(
          u.uBox,
          new Float32Array([
            head.x,
            head.y,
            on(hs) ? hs.w : 0,
            hs.h,
            tail.x,
            tail.y,
            on(ts) ? ts.w : 0,
            ts.h,
          ])
        );
        c.uniform1fv(u.uBoxR, new Float32Array([hs.r, ts.r]));

        const sats = new Float32Array(16);
        s.sats.slice(0, 4).forEach((d, i) => sats.set([d.x, d.y, d.r, 0], i * 4));
        c.uniform4fv(u.uSat, sats);

        const rips = new Float32Array(24);
        s.rips.slice(-6).forEach((p, i) => rips.set([p.x, p.y, p.age, p.amp], i * 4));
        c.uniform4fv(u.uRip, rips);

        c.uniform3f(u.uMouse, s.mouse.x, s.mouse.y, s.mouse.s);
        c.uniform3f(u.uFront, head.y + head.h, s.reduce ? 0 : Math.min(Math.abs(head.vh) * 0.012, 4.5), 0);
        c.uniform1f(u.uDark, darkVal);
        c.uniform1f(u.uAmb, s.reduce ? 0 : 1);
        c.clearColor(0, 0, 0, 0);
        c.clear(c.COLOR_BUFFER_BIT);
        c.drawArrays(c.TRIANGLES, 0, 3);
      } else if (poolEl) {
        const T = target();
        if (s.open !== null && T) {
          poolEl.style.opacity = '1';
          poolEl.style.height = `${T.h * 2}px`;
          poolEl.style.transform = `translateY(${T.y - T.h - PAD}px)`;
        } else {
          poolEl.style.opacity = '0';
        }
      }
    }

    function step(dt, now) {
      s.time += dt;
      const T = target();
      let still = true;

      if (T) {
        const bodies = [s.a, s.b];
        if (s.reduce) {
          for (let i = 0; i < bodies.length; i++) {
            Object.assign(bodies[i], T, { vx: 0, vy: 0, vw: 0, vh: 0 });
          }
          s.sats = [];
        } else {
          for (let i = 0; i < bodies.length; i++) {
            const B = bodies[i];
            const lead = i === s.lead;
            const k = lead ? 210 : 60;
            const c = lead ? 25 : 13;
            const f = !lead && now < s.lagUntil ? 0.04 : 1;
            const kh = lead ? 260 : 90;
            B.vx += (k * (T.x - B.x) - c * B.vx) * dt * f;
            B.vy += (k * (T.y - B.y) - c * B.vy) * dt * f;
            B.vw += (k * (T.w - B.w) - c * B.vw) * dt * f;
            B.vh += (kh * (T.h - B.h) - (lead ? 22 : 14) * B.vh) * dt * f;
            B.x += B.vx * dt;
            B.y += B.vy * dt;
            B.w += B.vw * dt;
            B.h += B.vh * dt;
            B.w = Math.max(0, B.w);
            B.h = Math.max(0, B.h);
            if (
              Math.abs(T.y - B.y) > 0.3 ||
              Math.abs(T.h - B.h) > 0.3 ||
              Math.abs(T.w - B.w) > 0.3 ||
              Math.abs(B.vy) + Math.abs(B.vh) > 3
            ) {
              still = false;
            }
          }

          const head = bodies[s.lead];
          const tail = bodies[1 - s.lead];
          const gap = Math.abs(head.y - tail.y) - (head.h + tail.h);
          if (!s.split && s.moving && gap > 4 && s.open !== null) {
            s.split = true;
            const top = Math.min(head.y, tail.y) + (head.y < tail.y ? head.h : tail.h);
            [0.25, 0.55, 0.85].forEach((t, j) => {
              s.sats.push({
                x: head.x + (Math.random() - 0.5) * s.w * 0.35,
                y: top + gap * t,
                vx: (Math.random() - 0.5) * 80,
                vy: (head.vy + tail.vy) * 0.4,
                r: 9 - j * 1.5 + Math.random() * 2,
                k: 60 + Math.random() * 80,
              });
            });
          }

          s.sats = s.sats.filter((d) => {
            d.vx += (25 * (head.x - d.x) - 6 * d.vx) * dt;
            d.vy += (d.k * (head.y - d.y) - 9 * d.vy) * dt;
            d.x += d.vx * dt;
            d.y += d.vy * dt;
            if (Math.abs(head.y - d.y) < head.h * 0.85 || head.h < 6) {
              d.r -= dt * 30;
            }
            return d.r > 0.6;
          });
          if (s.sats.length) still = false;
        }

        if (s.moving && still) {
          s.moving = false;
          if (!s.reduce && s.open !== null) {
            s.rips.push({ x: T.x, y: T.y - T.h + 22, age: 0, amp: s.split ? 1.1 : 0.6 });
          }
        }
      }

      for (let i = 0; i < s.rips.length; i++) s.rips[i].age += dt;
      s.rips = s.rips.filter((p) => p.age < 2.4);
      s.mouse.s += ((s.mouse.on ? 1 : 0) - s.mouse.s) * Math.min(1, dt * 7);
    }

    function loop() {
      if (s.raf) return;
      s.last = performance.now();
      function tick(now) {
        const dt = Math.min((now - s.last) / 1000, 1 / 30);
        s.last = now;
        step(dt, now);
        draw();
        const busy = s.moving || s.rips.length || s.sats.length || s.mouse.s > 0.01;
        if (s.visible && (!s.reduce || busy)) {
          s.raf = window.requestAnimationFrame(tick);
        } else {
          s.raf = 0;
        }
      }
      s.raf = window.requestAnimationFrame(tick);
    }

    function resize() {
      if (!root) return;
      s.w = root.offsetWidth;
      s.h = root.offsetHeight;
      if (cv && s.w > 0) {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
        const W = s.w + PAD * 2;
        const Hc = Math.ceil((s.h + PAD * 2) / 96) * 96;
        if (Hc !== s.ch || cv.width !== Math.round(W * dpr)) {
          s.ch = Hc;
          cv.width = Math.round(W * dpr);
          cv.height = Math.round(Hc * dpr);
          cv.style.width = `${W}px`;
          cv.style.height = `${Hc}px`;
        }
      }
      if (!s.ready) {
        const T = target();
        if (T && s.w > 0) {
          Object.assign(s.a, T);
          Object.assign(s.b, T);
          s.ready = true;
        }
      }
      loop();
    }

    function plip() {
      if (!sound) return;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        const ctx = (s.audio = s.audio || new AC());
        const t = ctx.currentTime;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(420 + Math.random() * 80, t);
        o.frequency.exponentialRampToValueAtTime(1500, t + 0.07);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.15, t + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
        o.connect(g).connect(ctx.destination);
        o.start(t);
        o.stop(t + 0.18);
      } catch (_) {
        /* optional web audio feedback */
      }
    }

    function toggle(i) {
      const next = s.open === i ? (collapsible ? null : i) : i;
      if (next === s.open) return;

      const from = s.open;
      s.open = next;

      itemEls.forEach((el, idx) => {
        const openNow = idx === next;
        el.setAttribute('data-open', openNow ? 'true' : 'false');
        const btn = btnEls[idx];
        if (btn) {
          btn.setAttribute('aria-expanded', openNow ? 'true' : 'false');
          if (openNow && !collapsible) btn.setAttribute('aria-disabled', 'true');
          else btn.removeAttribute('aria-disabled');
        }
      });

      iconEls.forEach((ic) => ic && ic.removeAttribute('data-fx'));
      if (next !== null) {
        plip();
        s.lastIdx = next;
        if (!s.reduce && iconEls[next]) {
          void iconEls[next].offsetWidth;
          iconEls[next].setAttribute('data-fx', 'drip');
        }
        if (from === null && iconEls[next]) {
          const r = root.getBoundingClientRect();
          const b = iconEls[next].getBoundingClientRect();
          const x = PAD + b.left - r.left + b.width / 2;
          const y = PAD + b.top - r.top + b.height / 2;
          Object.assign(s.a, { x, y, w: 0, h: 0, vx: 0, vy: 0, vw: 0, vh: 0 });
          Object.assign(s.b, { x, y, w: 0, h: 0, vx: 0, vy: 0, vw: 0, vh: 0 });
        }
      }

      const T = target();
      if (T) {
        s.lead = Math.abs(T.y - s.a.y) <= Math.abs(T.y - s.b.y) ? 0 : 1;
      }
      s.lagUntil = performance.now() + (from === null || next === null ? 0 : 120);
      s.moving = true;
      s.split = false;

      if (typeof opts.onOpenChange === 'function') {
        opts.onOpenChange(next);
      }
      resize();
      loop();
    }

    function localCoord(clientX, clientY) {
      const r = root.getBoundingClientRect();
      return { x: clientX - r.left + PAD, y: clientY - r.top + PAD };
    }

    // Initialize WebGL shader or cleanly fall back to CSS pool
    s.glc = cv ? initGL(cv) : null;
    if (!s.glc) {
      root.setAttribute('data-gl', 'off');
    }

    function onContextLost(e) {
      e.preventDefault();
      s.glc = null;
      root.setAttribute('data-gl', 'off');
    }
    if (cv) cv.addEventListener('webglcontextlost', onContextLost);

    const io = new IntersectionObserver((entries) => {
      const e = entries[0];
      if (!e) return;
      s.visible = e.isIntersecting;
      if (s.visible) loop();
    });
    io.observe(root);

    function onVisibilityChange() {
      s.visible = document.visibilityState === 'visible';
      if (s.visible) loop();
    }
    document.addEventListener('visibilitychange', onVisibilityChange);

    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => resize());
      ro.observe(root);
    }

    function onPointerMove(e) {
      if (e.pointerType !== 'mouse') return;
      const p = localCoord(e.clientX, e.clientY);
      s.mouse.x = p.x;
      s.mouse.y = p.y;
      s.mouse.on = true;
      loop();
    }

    function onPointerLeave() {
      s.mouse.on = false;
      loop();
    }

    function onPointerDown(e) {
      if (s.reduce) return;
      const p = localCoord(e.clientX, e.clientY);
      s.rips.push({ x: p.x, y: p.y, age: 0, amp: 0.7 });
      loop();
    }

    root.addEventListener('pointermove', onPointerMove, { passive: true });
    root.addEventListener('pointerleave', onPointerLeave, { passive: true });
    root.addEventListener('pointerdown', onPointerDown, { passive: true });

    const btnBindings = btnEls.map((btn, i) => {
      const onClick = () => toggle(i);
      const onKeyDown = (e) => {
        const count = items.length;
        let nextIdx = -1;
        if (e.key === 'ArrowDown') nextIdx = (i + 1) % count;
        else if (e.key === 'ArrowUp') nextIdx = (i - 1 + count) % count;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = count - 1;
        if (nextIdx < 0) return;
        e.preventDefault();
        if (btnEls[nextIdx]) btnEls[nextIdx].focus();
      };
      btn.addEventListener('click', onClick);
      btn.addEventListener('keydown', onKeyDown);
      return [btn, onClick, onKeyDown];
    });

    resize();

    const cleanup = () => {
      if (s.raf) {
        window.cancelAnimationFrame(s.raf);
        s.raf = 0;
      }
      io.disconnect();
      if (ro) ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      root.removeEventListener('pointermove', onPointerMove);
      root.removeEventListener('pointerleave', onPointerLeave);
      root.removeEventListener('pointerdown', onPointerDown);
      btnBindings.forEach(([btn, onClick, onKeyDown]) => {
        btn.removeEventListener('click', onClick);
        btn.removeEventListener('keydown', onKeyDown);
      });
      if (cv) cv.removeEventListener('webglcontextlost', onContextLost);
      if (s.glc) {
        const { gl, program, buffer, vs, fs } = s.glc;
        try {
          gl.deleteBuffer(buffer);
          gl.deleteProgram(program);
          gl.deleteShader(vs);
          gl.deleteShader(fs);
          const loseExt = gl.getExtension('WEBGL_lose_context');
          if (loseExt) loseExt.loseContext();
        } catch (_) {
          /* ignore GL cleanup error */
        }
        s.glc = null;
      }
      if (s.audio && typeof s.audio.close === 'function') {
        s.audio.close().catch(() => {});
        s.audio = null;
      }
    };

    host._nimbusCleanup = cleanup;
    return cleanup;
  }

  window.mountLiquidAccordion = mountLiquidAccordion;
})();
