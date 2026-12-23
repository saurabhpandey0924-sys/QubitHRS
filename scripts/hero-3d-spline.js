/**
 * QUBITHRS · Interactive 3D Robot Hero Stage (Three.js + Self-Hosted GLB)
 * Strictly self-hosted (`assets/3d/three.module.min.js`, `GLTFLoader.js`, `hero-robot.glb`)
 * for 100% CSP (`script-src 'self'`, `connect-src 'self'`) & offline reliability.
 * Frames the character strictly as a head-to-chest studio bust portrait.
 */
(function () {
  'use strict';

  const MODEL_URL = 'assets/3d/hero-robot.glb';
  let threeDepsPromise = null;

  function loadThreeDeps() {
    if (!threeDepsPromise) {
      const threeUrl = new URL('assets/3d/three.module.min.js', window.location.href).href;
      const loaderUrl = new URL('assets/3d/GLTFLoader.js', window.location.href).href;
      threeDepsPromise = Promise.all([import(threeUrl), import(loaderUrl)]).then(([THREE, gltfMod]) => ({
        THREE,
        GLTFLoader: gltfMod.GLTFLoader,
      }));
    }
    return threeDepsPromise;
  }

  /**
   * Mount interactive head-to-chest 3D GLB robot viewer + Studio Spotlight inside `.clean-hero-card.has-3d-stage`.
   * Returns a cleanup function for division switches and unmount.
   */
  function mountHero3DStage(heroCard) {
    if (!heroCard) return null;

    if (typeof heroCard._hero3dCleanup === 'function') {
      heroCard._hero3dCleanup();
      heroCard._hero3dCleanup = null;
    }

    const stage = heroCard.querySelector('[data-hero-3d-stage]');
    const canvas = heroCard.querySelector('[data-hero-3d-canvas]');
    if (!stage || !canvas) return null;

    const reduce = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    let destroyed = false;
    let raf = 0;
    let visible = true;
    let renderer = null;
    let scene = null;
    let camera = null;
    let pivot = null;
    let keyLight = null;
    let modelRoot = null;
    let io = null;
    let ro = null;

    const startTime = performance.now();
    let lastTime = startTime;

    const state = {
      targetYaw: 0,
      targetPitch: 0,
      yaw: 0,
      pitch: 0,
      spotX: 0.25,
      spotY: 0.35,
      hovering: false,
      dragging: false,
      dragStartX: 0,
      dragStartY: 0,
      dragYaw: 0,
      dragPitch: 0,
    };

    function disposeSceneAssets() {
      if (modelRoot) {
        modelRoot.traverse((obj) => {
          if (obj.geometry && typeof obj.geometry.dispose === 'function') {
            obj.geometry.dispose();
          }
          if (obj.material) {
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            mats.forEach((m) => {
              if (!m) return;
              for (const k of Object.keys(m)) {
                const v = m[k];
                if (v && v.isTexture && typeof v.dispose === 'function') {
                  v.dispose();
                }
              }
              if (typeof m.dispose === 'function') m.dispose();
            });
          }
        });
        modelRoot = null;
      }
      if (renderer) {
        renderer.dispose();
        renderer = null;
      }
    }

    function updateRendererSize() {
      if (!renderer || !camera) return;
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(w, h, false);
      const aspect = w / h;
      camera.aspect = aspect;
      // Keep shoulders + head cleanly inside frame even on narrower mobile cards
      camera.position.z = aspect < 1 ? 3.35 / Math.max(aspect, 0.76) : 3.35;
      camera.updateProjectionMatrix();
    }

    function renderFrame(now) {
      if (destroyed || !renderer || !scene || !camera) {
        raf = 0;
        return;
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const elapsed = (now - startTime) / 1000;

      const idleYaw = reduce ? 0 : Math.sin(elapsed * 0.65) * 0.14;
      const idlePitch = reduce ? 0 : Math.cos(elapsed * 0.5) * 0.05;

      const goalYaw = state.hovering || state.dragging ? state.targetYaw + state.dragYaw : idleYaw;
      const goalPitch = state.hovering || state.dragging ? state.targetPitch + state.dragPitch : idlePitch;

      const damp = reduce ? 1 : 1 - Math.exp(-dt * 7.5);
      state.yaw += (goalYaw - state.yaw) * damp;
      state.pitch += (goalPitch - state.pitch) * damp;

      if (pivot) {
        pivot.rotation.y = state.yaw;
        pivot.rotation.x = state.pitch;
        pivot.position.y = reduce ? 0 : Math.sin(elapsed * 1.45) * 0.025;
      }

      if (keyLight) {
        keyLight.position.set(1.2 + state.spotX * 2.2, 1.9 + state.spotY * 1.1, 3.2);
      }

      renderer.render(scene, camera);

      if (visible && !reduce) {
        raf = window.requestAnimationFrame(renderFrame);
      } else {
        raf = 0;
      }
    }

    function startLoop() {
      if (!raf && visible && renderer && !destroyed) {
        lastTime = performance.now();
        raf = window.requestAnimationFrame(renderFrame);
      }
    }

    function onHeroPointerMove(e) {
      if (e.pointerType !== 'mouse' && !state.dragging) return;
      const r = heroCard.getBoundingClientRect();
      if (!r.width || !r.height) return;

      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = -(((e.clientY - r.top) / r.height) * 2 - 1);

      state.targetYaw = Math.max(-0.42, Math.min(0.42, nx * 0.36));
      state.targetPitch = Math.max(-0.18, Math.min(0.18, -ny * 0.16));
      state.spotX = nx;
      state.spotY = ny;
      state.hovering = true;

      heroCard.style.setProperty('--hx', `${(e.clientX - r.left).toFixed(1)}px`);
      heroCard.style.setProperty('--hy', `${(e.clientY - r.top).toFixed(1)}px`);

      if (state.dragging) {
        state.dragYaw = Math.max(-1.25, Math.min(1.25, (e.clientX - state.dragStartX) * 0.008));
        state.dragPitch = Math.max(-0.35, Math.min(0.35, (e.clientY - state.dragStartY) * 0.005));
      }

      if (reduce) renderFrame(performance.now());
      else startLoop();
    }

    function onHeroPointerLeave() {
      state.hovering = false;
      if (!state.dragging) {
        state.dragYaw = 0;
        state.dragPitch = 0;
      }
    }

    function onStagePointerDown(e) {
      state.dragging = true;
      state.dragStartX = e.clientX;
      state.dragStartY = e.clientY;
      stage.classList.add('is-grabbing');
    }

    function onWindowPointerUp() {
      if (!state.dragging) return;
      state.dragging = false;
      state.dragYaw = 0;
      state.dragPitch = 0;
      stage.classList.remove('is-grabbing');
    }

    function onContextLost(e) {
      e.preventDefault();
      stage.setAttribute('data-gl', 'off');
      stage.classList.remove('is-ready');
    }

    heroCard.addEventListener('pointermove', onHeroPointerMove, { passive: true });
    heroCard.addEventListener('pointerleave', onHeroPointerLeave, { passive: true });
    stage.addEventListener('pointerdown', onStagePointerDown, { passive: true });
    window.addEventListener('pointerup', onWindowPointerUp, { passive: true });
    window.addEventListener('pointercancel', onWindowPointerUp, { passive: true });
    canvas.addEventListener('webglcontextlost', onContextLost);

    (async () => {
      try {
        const { THREE, GLTFLoader } = await loadThreeDeps();
        if (destroyed) return;

        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        });
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.24;
        renderer.localClippingEnabled = true;

        // Global horizontal chest-cut plane so torso below chest never enters frame
        const chestCutPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.78);
        renderer.clippingPlanes = [chestCutPlane];

        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
        camera.position.set(0, 0.14, 3.35);
        camera.lookAt(0, 0.05, 0);

        // Studio three-point lighting rig matching Ink Dark + Cobalt palette
        const hemi = new THREE.HemisphereLight(0xe2e8f0, 0x0b0d14, 1.05);
        scene.add(hemi);

        keyLight = new THREE.DirectionalLight(0xf8fafc, 2.75);
        keyLight.position.set(1.5, 2.2, 3.2);
        scene.add(keyLight);

        const rimLight = new THREE.PointLight(0x3b82f6, 7.5, 11, 1.4);
        rimLight.position.set(-2.3, 0.85, -1.5);
        scene.add(rimLight);

        const fillLight = new THREE.PointLight(0x93c5fd, 3.4, 10, 1.5);
        fillLight.position.set(2.2, -0.1, 1.4);
        scene.add(fillLight);

        pivot = new THREE.Group();
        scene.add(pivot);

        const loader = new GLTFLoader();
        const glbHref = new URL(MODEL_URL, window.location.href).href;
        const gltf = await loader.loadAsync(glbHref);
        if (destroyed) {
          modelRoot = gltf.scene;
          disposeSceneAssets();
          return;
        }

        const model = gltf.scene;
        modelRoot = model;

        // Measure anatomical bounding box and frame strictly from Head down to Chest
        const fullBox = new THREE.Box3().setFromObject(model);
        const fullSize = new THREE.Vector3();
        fullBox.getSize(fullSize);

        const centerX = (fullBox.min.x + fullBox.max.x) * 0.5;
        const centerZ = (fullBox.min.z + fullBox.max.z) * 0.5;
        const chestCutY = fullBox.min.y + fullSize.y * 0.54; // cuts right below chest plate
        const bustHeight = Math.max(0.25, fullBox.max.y - chestCutY);
        const bustCenterY = (fullBox.max.y + chestCutY) * 0.5;

        const targetBustHeight = 1.64;
        const scale = targetBustHeight / bustHeight;

        model.scale.setScalar(scale);
        model.position.set(-centerX * scale, -bustCenterY * scale, -centerZ * scale);

        pivot.add(model);

        updateRendererSize();

        io = new IntersectionObserver((entries) => {
          const e = entries[0];
          if (!e) return;
          visible = e.isIntersecting;
          if (visible) {
            updateRendererSize();
            if (reduce) renderFrame(performance.now());
            else startLoop();
          } else if (raf) {
            window.cancelAnimationFrame(raf);
            raf = 0;
          }
        });
        io.observe(heroCard);

        if (typeof ResizeObserver !== 'undefined') {
          ro = new ResizeObserver(() => {
            updateRendererSize();
            if (reduce) renderFrame(performance.now());
          });
          ro.observe(stage);
        }

        canvas.classList.add('is-ready');
        stage.classList.add('is-ready');

        if (reduce) renderFrame(performance.now());
        else startLoop();
      } catch (err) {
        if (!destroyed) {
          console.warn('3D GLB hero fallback active:', err && err.message ? err.message : err);
          stage.setAttribute('data-gl', 'off');
          stage.classList.remove('is-ready');
        }
      }
    })();

    const cleanup = () => {
      destroyed = true;
      visible = false;
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
      if (io) io.disconnect();
      if (ro) ro.disconnect();
      heroCard.removeEventListener('pointermove', onHeroPointerMove);
      heroCard.removeEventListener('pointerleave', onHeroPointerLeave);
      stage.removeEventListener('pointerdown', onStagePointerDown);
      window.removeEventListener('pointerup', onWindowPointerUp);
      window.removeEventListener('pointercancel', onWindowPointerUp);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      disposeSceneAssets();
    };

    heroCard._hero3dCleanup = cleanup;
    return cleanup;
  }

  window.mountHero3DStage = mountHero3DStage;
})();
