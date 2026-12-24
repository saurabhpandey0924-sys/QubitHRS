/**
 * QUBITHRS · Interactive Wireframe Globe Engine (Contact with Globe)
 * Self-hosted Natural Earth 110m TopoJSON (`assets/data/countries-110m.json`)
 * 3D orthographic rotation, smooth drag inertia, graticule meridians, and Cobalt studio beacons.
 */
(function () {
  'use strict';

  const WORLD_DATA_URL = 'assets/geo/countries-110m.json';
  const RAD = Math.PI / 180;

  // Key QUBITHRS client delivery hubs subtle pulse highlights on front hemisphere
  const HUB_CITIES = [
    { name: 'San Francisco', lat: 37.7749, lon: -122.4194 },
    { name: 'New York', lat: 40.7128, lon: -74.006 },
    { name: 'London', lat: 51.5074, lon: -0.1278 },
    { name: 'Dubai', lat: 25.2048, lon: 55.2708 },
    { name: 'Mumbai', lat: 19.076, lon: 72.8777 },
    { name: 'Singapore', lat: 1.3521, lon: 103.8198 },
    { name: 'Tokyo', lat: 35.6762, lon: 139.6503 },
  ];

  function toSphereVec(lonDeg, latDeg) {
    const lon = lonDeg * RAD;
    const lat = latDeg * RAD;
    const cosLat = Math.cos(lat);
    return [
      cosLat * Math.sin(lon),
      Math.sin(lat),
      cosLat * Math.cos(lon),
    ];
  }

  function decodeTopoJsonCountries(topology) {
    const { scale, translate } = topology.transform;
    const decodedArcs = topology.arcs.map((arc) => {
      let x = 0;
      let y = 0;
      return arc.map((pt) => {
        x += pt[0];
        y += pt[1];
        return toSphereVec(x * scale[0] + translate[0], y * scale[1] + translate[1]);
      });
    });

    function resolveRing(arcIndexes) {
      const ring = [];
      for (const idx of arcIndexes) {
        if (idx >= 0) {
          const pts = decodedArcs[idx];
          for (let i = ring.length > 0 ? 1 : 0; i < pts.length; i++) {
            ring.push(pts[i]);
          }
        } else {
          const pts = decodedArcs[~idx];
          for (let i = pts.length - (ring.length > 0 ? 2 : 1); i >= 0; i--) {
            ring.push(pts[i]);
          }
        }
      }
      return ring;
    }

    const polygons = [];
    const geoms = (topology.objects && topology.objects.countries && topology.objects.countries.geometries) || [];
    for (const geom of geoms) {
      if (geom.type === 'Polygon' && Array.isArray(geom.arcs)) {
        for (const ringIdx of geom.arcs) {
          polygons.push(resolveRing(ringIdx));
        }
      } else if (geom.type === 'MultiPolygon' && Array.isArray(geom.arcs)) {
        for (const poly of geom.arcs) {
          for (const ringIdx of poly) {
            polygons.push(resolveRing(ringIdx));
          }
        }
      }
    }
    return polygons;
  }

  function mountContactGlobe(stage) {
    if (!stage) return null;
    if (typeof stage._globeCleanup === 'function') {
      stage._globeCleanup();
      stage._globeCleanup = null;
    }

    const canvas = stage.querySelector('[data-contact-globe-canvas]');
    if (!canvas) return null;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const reduce = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    let destroyed = false;
    let raf = 0;
    let visible = true;
    let width = 360;
    let height = 220;
    let dpr = 1;
    let polygons = [];
    let yawDeg = -28;
    let pitchDeg = 18;
    let velYaw = 0;
    let velPitch = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let lastFrameTime = performance.now();

    const hubVectors = HUB_CITIES.map((city, idx) => ({
      ...city,
      vec: toSphereVec(city.lon, city.lat),
      phase: idx * 0.9,
    }));

    function projectPoint(vx, vy, vz, cosY, sinY, cosP, sinP) {
      const x1 = vx * cosY + vz * sinY;
      const z1 = -vx * sinY + vz * cosY;
      const y2 = vy * cosP - z1 * sinP;
      const z2 = vy * sinP + z1 * cosP;
      return [x1, y2, z2];
    }

    function updateSize() {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      width = Math.max(200, Math.round(rect.width));
      height = Math.max(160, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }

    function drawSpherePath(pts, cx, cy, R, cosY, sinY, cosP, sinP, closeSubpaths) {
      let drawing = false;
      let prev = null;

      for (let i = 0; i < pts.length; i++) {
        const v = pts[i];
        const curr = projectPoint(v[0], v[1], v[2], cosY, sinY, cosP, sinP);

        if (curr[2] >= 0) {
          if (!drawing && prev && prev[2] < 0) {
            // Crossing into front hemisphere: start at clipped horizon point
            const f = prev[2] / (prev[2] - curr[2]);
            let ix = prev[0] + f * (curr[0] - prev[0]);
            let iy = prev[1] + f * (curr[1] - prev[1]);
            const len = Math.hypot(ix, iy) || 1;
            ix /= len;
            iy /= len;
            ctx.moveTo(cx + R * ix, cy - R * iy);
            ctx.lineTo(cx + R * curr[0], cy - R * curr[1]);
            drawing = true;
          } else if (!drawing) {
            ctx.moveTo(cx + R * curr[0], cy - R * curr[1]);
            drawing = true;
          } else {
            ctx.lineTo(cx + R * curr[0], cy - R * curr[1]);
          }
        } else if (drawing && prev && prev[2] >= 0) {
          // Exiting front hemisphere: clamp onto rim circle smoothly
          const f = prev[2] / (prev[2] - curr[2]);
          let ix = prev[0] + f * (curr[0] - prev[0]);
          let iy = prev[1] + f * (curr[1] - prev[1]);
          const len = Math.hypot(ix, iy) || 1;
          ix /= len;
          iy /= len;
          ctx.lineTo(cx + R * ix, cy - R * iy);
          drawing = false;
        }
        prev = curr;
      }

      if (closeSubpaths && drawing) {
        ctx.closePath();
      }
    }

    function drawFrame(now) {
      if (destroyed) {
        raf = 0;
        return;
      }

      const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
      lastFrameTime = now;

      if (!dragging) {
        if (!reduce) {
          yawDeg = (yawDeg + dt * 11) % 360;
        }
        yawDeg += velYaw;
        pitchDeg = Math.max(-68, Math.min(68, pitchDeg + velPitch));
        velYaw *= 0.92;
        velPitch *= 0.92;
      }

      const yaw = yawDeg * RAD;
      const pitch = pitchDeg * RAD;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Center large half-emerged orthographic sphere inside the stage (matching ScrollX UI aesthetic)
      const R = Math.min(width * 0.46, 208);
      const cx = width * 0.5;
      const cy = Math.max(R + 8, width * 0.46);

      // Subtle atmospheric inner radial tint
      const halo = ctx.createRadialGradient(cx - R * 0.25, cy - R * 0.35, R * 0.1, cx, cy, R);
      halo.addColorStop(0, 'rgba(59, 130, 246, 0.10)');
      halo.addColorStop(0.65, 'rgba(15, 23, 42, 0.18)');
      halo.addColorStop(1, 'rgba(7, 8, 13, 0.36)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      // Clip interior cleanly to sphere radius
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();

      // 1. Latitude & Longitude Graticule Lines (every 20 deg)
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      for (let lon = -160; lon <= 180; lon += 20) {
        const linePts = [];
        for (let lat = -85; lat <= 85; lat += 6) {
          linePts.push(toSphereVec(lon, lat));
        }
        drawSpherePath(linePts, cx, cy, R, cosY, sinY, cosP, sinP, false);
      }
      for (let lat = -60; lat <= 60; lat += 20) {
        const linePts = [];
        for (let lon = -180; lon <= 180; lon += 6) {
          linePts.push(toSphereVec(lon, lat));
        }
        drawSpherePath(linePts, cx, cy, R, cosY, sinY, cosP, sinP, false);
      }
      ctx.stroke();

      // 2. Wireframe-Solid Country Polygons
      if (polygons.length > 0) {
        ctx.fillStyle = 'rgba(148, 163, 184, 0.08)';
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.44)';
        ctx.lineWidth = 0.85;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        for (let i = 0; i < polygons.length; i++) {
          drawSpherePath(polygons[i], cx, cy, R, cosY, sinY, cosP, sinP, false);
        }
        ctx.stroke();
      }

      // 3. Subtle Cobalt Delivery Hub Beacons on Front Hemisphere
      const sec = now * 0.002;
      for (const hub of hubVectors) {
        const pt = projectPoint(hub.vec[0], hub.vec[1], hub.vec[2], cosY, sinY, cosP, sinP);
        if (pt[2] > 0.12) {
          const sx = cx + R * pt[0];
          const sy = cy - R * pt[1];
          const pulse = 0.5 + 0.5 * Math.sin(sec + hub.phase);
          ctx.fillStyle = `rgba(96, 165, 250, ${0.45 + pulse * 0.45})`;
          ctx.beginPath();
          ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = `rgba(59, 130, 246, ${0.32 * (1 - pulse)})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.arc(sx, sy, 3.5 + pulse * 5.5, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      ctx.restore(); // end sphere clip

      // 4. Outer Crisp Rim Halo
      const rimGrad = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
      rimGrad.addColorStop(0, 'rgba(147, 197, 253, 0.58)');
      rimGrad.addColorStop(0.5, 'rgba(148, 163, 184, 0.28)');
      rimGrad.addColorStop(1, 'rgba(59, 130, 246, 0.14)');
      ctx.strokeStyle = rimGrad;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      ctx.restore();

      const spinning = !reduce || dragging || Math.abs(velYaw) > 0.01 || Math.abs(velPitch) > 0.01;
      if (visible && spinning) {
        raf = window.requestAnimationFrame(drawFrame);
      } else {
        raf = 0;
      }
    }

    function startLoop() {
      if (!raf && visible && !destroyed) {
        lastFrameTime = performance.now();
        raf = window.requestAnimationFrame(drawFrame);
      }
    }

    function onPointerDown(e) {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      velYaw = 0;
      velPitch = 0;
      stage.classList.add('is-grabbing');
      startLoop();
    }

    function onPointerMove(e) {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      const dYaw = dx * 0.42;
      const dPitch = -dy * 0.36;
      yawDeg += dYaw;
      pitchDeg = Math.max(-68, Math.min(68, pitchDeg + dPitch));
      velYaw = dYaw * 0.35;
      velPitch = dPitch * 0.35;
      if (reduce) drawFrame(performance.now());
    }

    function onPointerUp() {
      if (!dragging) return;
      dragging = false;
      stage.classList.remove('is-grabbing');
    }

    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });

    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        updateSize();
        drawFrame(performance.now());
      });
      ro.observe(stage);
    }

    let io = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver((entries) => {
        const entry = entries[0];
        if (!entry) return;
        visible = entry.isIntersecting;
        if (visible) {
          updateSize();
          if (reduce) drawFrame(performance.now());
          else startLoop();
        } else if (raf) {
          window.cancelAnimationFrame(raf);
          raf = 0;
        }
      }, { threshold: 0.08 });
      io.observe(stage);
    }

    updateSize();
    drawFrame(performance.now());

    fetch(new URL(WORLD_DATA_URL, window.location.href).href)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((topology) => {
        if (destroyed) return;
        polygons = decodeTopoJsonCountries(topology);
        stage.classList.add('is-loaded');
        drawFrame(performance.now());
        if (!reduce) startLoop();
      })
      .catch((err) => {
        if (!destroyed) {
          console.warn('Contact globe world map fallback:', err && err.message ? err.message : err);
        }
      });

    const cleanup = () => {
      destroyed = true;
      visible = false;
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
      if (ro) ro.disconnect();
      if (io) io.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };

    stage._globeCleanup = cleanup;
    return cleanup;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const stage = document.getElementById('contact-globe-stage');
    if (stage) mountContactGlobe(stage);
  });

  window.mountContactGlobe = mountContactGlobe;
})();
