/**
 * QUBITHRS · OriginButton Engine
 * Ported cleanly from @lyanchouss/daliagents (origin-button.tsx) for vanilla HTML/CSS/JS.
 * Cursor-origin radial ink fill (0.5s cubic-bezier(0.16, 1, 0.3, 1)), keyboard focus-visible center
 * origin, pressed tactile feedback (scale 0.985), and dynamic MutationObserver hydration.
 */
(function () {
  'use strict';

  const BUTTON_SELECTOR = [
    '.btn',
    '.qh-btn',
    '.btn-clean-primary',
    '.btn-clean-ghost',
    '.clean-cta-email-btn',
    '.clean-pager-btn',
    '.btn-back-services',
    '.btn-back-to-services',
    '.slide-pager-btn',
    '.drawer-cta-btn',
    '.luxury-cta',
    '.qh-contact-submit',
    '#contact-submit-btn',
    '.qh-mmw-btn-primary',
    '.qh-mmw-btn-secondary',
    '.scope-option-btn',
    '.scope-chip-btn',
    '.footer-connect-btn',
    '.footer-email-pill',
    '.service-card-cta',
    '.nav-cta-btn',
    '.btn-hero-primary',
    '.floating-chat-btn',
    '[data-origin-button]'
  ].join(', ');

  const SOLID_SELECTOR = [
    '.btn-primary',
    '.qh-btn-solid',
    '.btn-clean-primary',
    '.qh-contact-submit',
    '#contact-submit-btn',
    '.drawer-cta-btn',
    '.luxury-cta',
    '.qh-mmw-btn-primary',
    '.btn-hero-primary'
  ].join(', ');

  const EXCLUDE_SELECTOR = [
    '#menu-toggle-btn',
    '.qh-hamburger-btn',
    '.nav-modal-close',
    '.modal-close-btn',
    '.drawer-accordion-toggle',
    '.faq-question-btn',
    '.nf-q',
    '.carousel-dot',
    '.clean-3d-dot',
    '.ps-dot',
    '[data-origin-ignore]'
  ].join(', ');

  function getCoverDiameter(width, height, x, y) {
    return Math.ceil(
      2 * Math.max(
        Math.hypot(x, y),
        Math.hypot(width - x, y),
        Math.hypot(x, height - y),
        Math.hypot(width - x, height - y)
      )
    );
  }

  function isElementDisabled(el) {
    return Boolean(
      el.disabled ||
      el.getAttribute('aria-disabled') === 'true' ||
      el.getAttribute('aria-busy') === 'true'
    );
  }

  function ensureFillLayer(el) {
    const needsClipWrapper = el.classList.contains('floating-chat-btn') || el.getAttribute('data-origin-overflow') === 'visible';
    let host = el;

    if (needsClipWrapper) {
      let clip = null;
      for (let i = 0; i < el.children.length; i++) {
        if (el.children[i].classList && el.children[i].classList.contains('qh-origin-clip')) {
          clip = el.children[i];
          break;
        }
      }
      if (!clip) {
        clip = document.createElement('span');
        clip.className = 'qh-origin-clip';
        clip.setAttribute('aria-hidden', 'true');
        el.insertBefore(clip, el.firstChild);
      }
      host = clip;
    }

    let fill = null;
    for (let i = 0; i < host.children.length; i++) {
      if (host.children[i].classList && host.children[i].classList.contains('qh-origin-fill')) {
        fill = host.children[i];
        break;
      }
    }
    if (!fill) {
      fill = document.createElement('span');
      fill.className = 'qh-origin-fill';
      fill.setAttribute('aria-hidden', 'true');
      host.insertBefore(fill, host.firstChild);
    }
    return fill;
  }

  function syncVariantClass(el) {
    if (el.matches(SOLID_SELECTOR)) {
      el.classList.add('qh-origin-btn--solid');
    } else {
      el.classList.remove('qh-origin-btn--solid');
    }
  }

  function attach(el) {
    if (!el || el.nodeType !== 1 || el.matches(EXCLUDE_SELECTOR)) return;

    el.classList.add('qh-origin-btn');
    syncVariantClass(el);
    ensureFillLayer(el);

    if (el.dataset.originBound === 'true') return;
    el.dataset.originBound = 'true';

    let originX = 0;
    let originY = 0;

    function updateOrigin(x, y) {
      const rect = el.getBoundingClientRect();
      if (!rect.width && !rect.height) return;
      originX = x;
      originY = y;
      const size = getCoverDiameter(rect.width, rect.height, x, y);
      el.style.setProperty('--qh-ob-x', x + 'px');
      el.style.setProperty('--qh-ob-y', y + 'px');
      el.style.setProperty('--qh-ob-size', size + 'px');
    }

    function updateOriginFromPointer(e) {
      const rect = el.getBoundingClientRect();
      updateOrigin(e.clientX - rect.left, e.clientY - rect.top);
    }

    function updateOriginFromCenter() {
      const rect = el.getBoundingClientRect();
      originX = rect.width / 2;
      originY = rect.height / 2;
      updateOrigin(originX, originY);
    }

    function showFill() {
      if (isElementDisabled(el)) return;
      ensureFillLayer(el);
      el.classList.add('is-origin-fill');
    }

    function hideFill() {
      el.classList.remove('is-origin-fill');
      el.classList.remove('is-origin-pressed');
      el.setAttribute('data-pressed', 'false');
    }

    function setPressed(pressed) {
      if (pressed && isElementDisabled(el)) return;
      el.classList.toggle('is-origin-pressed', pressed);
      el.setAttribute('data-pressed', pressed ? 'true' : 'false');
    }

    el.addEventListener('pointerenter', function (e) {
      if (isElementDisabled(el)) return;
      updateOriginFromPointer(e);
      showFill();
    });

    el.addEventListener('pointerdown', function (e) {
      if (isElementDisabled(el)) return;
      if (typeof e.button === 'number' && e.button !== 0 && e.pointerType === 'mouse') return;
      updateOriginFromPointer(e);
      setPressed(true);
      showFill();
    });

    el.addEventListener('pointerup', function () {
      setPressed(false);
    });

    el.addEventListener('pointercancel', function () {
      setPressed(false);
      if (!el.matches(':hover')) {
        hideFill();
      }
    });

    el.addEventListener('pointerleave', function () {
      hideFill();
    });

    el.addEventListener('focus', function () {
      if (isElementDisabled(el)) return;
      try {
        if (el.matches(':focus-visible')) {
          updateOriginFromCenter();
          showFill();
        }
      } catch {}
    });

    el.addEventListener('blur', function () {
      hideFill();
    });

    el.addEventListener('keydown', function (e) {
      if (isElementDisabled(el) || e.repeat) return;
      if (e.key !== ' ' && e.key !== 'Enter') return;
      updateOriginFromCenter();
      setPressed(true);
      showFill();
    });

    el.addEventListener('keyup', function (e) {
      if (e.key !== ' ' && e.key !== 'Enter') return;
      setPressed(false);
      try {
        if (!el.matches(':focus-visible') && !el.matches(':hover')) {
          el.classList.remove('is-origin-fill');
        }
      } catch {}
    });

    if (typeof ResizeObserver === 'function') {
      const ro = new ResizeObserver(function () {
        if (el.classList.contains('is-origin-fill')) {
          const rect = el.getBoundingClientRect();
          const size = getCoverDiameter(rect.width, rect.height, originX, originY);
          el.style.setProperty('--qh-ob-size', size + 'px');
        }
      });
      ro.observe(el);
    }

    if (typeof MutationObserver === 'function') {
      const childObserver = new MutationObserver(function () {
        ensureFillLayer(el);
        syncVariantClass(el);
      });
      childObserver.observe(el, { childList: true });
    }
  }

  function attachAll(root) {
    const scope = root && root.querySelectorAll ? root : document;
    scope.querySelectorAll(BUTTON_SELECTOR).forEach(attach);
  }

  function boot() {
    attachAll(document);

    if (typeof MutationObserver === 'function' && document.body) {
      const bodyObserver = new MutationObserver(function (mutations) {
        for (let i = 0; i < mutations.length; i++) {
          const added = mutations[i].addedNodes;
          for (let j = 0; j < added.length; j++) {
            const node = added[j];
            if (!node || node.nodeType !== 1) continue;
            if (node.matches && node.matches(BUTTON_SELECTOR)) attach(node);
            if (node.querySelectorAll) attachAll(node);
          }
        }
      });
      bodyObserver.observe(document.body, { childList: true, subtree: true });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        attachAll(document);
      }).catch(function () {});
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.QubithrsOriginButton = {
    attach,
    attachAll,
    getCoverDiameter
  };
})();
