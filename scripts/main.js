
/* --------------------------------------------------------------------------
   REUSABLE MOBILE HORIZONTAL SIDE-SCROLL CAROUSEL DOTS HELPER
   Transforms grids into interactive swipeable carousels with active dots on mobile <= 768px
-------------------------------------------------------------------------- */
function attachMobileCarouselDots(containerId, dotsId, cardSelector) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let dotsContainer = document.getElementById(dotsId);
  if (!dotsContainer && container.parentNode) {
    dotsContainer = document.createElement('div');
    dotsContainer.id = dotsId;
    dotsContainer.className = 'services-carousel-dots carousel-dots-mobile';
    container.parentNode.insertBefore(dotsContainer, container.nextSibling);
  }

  if (!dotsContainer) return;

  const cards = container.querySelectorAll(cardSelector);
  const isHorizontallyScrollable = cards.length > 1 && container.scrollWidth > container.clientWidth + 8;

  if (!isHorizontallyScrollable) {
    dotsContainer.innerHTML = '';
    dotsContainer.style.display = 'none';
    return;
  }

  dotsContainer.style.display = '';
  dotsContainer.innerHTML = Array.from(cards).map((_, idx) => `
    <button class="carousel-dot ${idx === 0 ? 'active' : ''}" data-index="${idx}" aria-label="Go to slide ${idx + 1}"></button>
  `).join('');

  if (!container._hasCarouselResizeListener) {
    container._hasCarouselResizeListener = true;
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        attachMobileCarouselDots(containerId, dotsId, cardSelector);
      }, 150);
    }, { passive: true });
  }

  const dots = dotsContainer.querySelectorAll('.carousel-dot');

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const currentCards = container.querySelectorAll(cardSelector);
      if (currentCards[idx]) {
        currentCards[idx].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        dots.forEach((d, i) => d.classList.toggle('active', i === idx));
      }
    });
  });

  if (!container._hasMobileCarouselListener) {
    container._hasMobileCarouselListener = true;
    let scrollDebounce = null;
    container.addEventListener('scroll', () => {
      if (scrollDebounce) cancelAnimationFrame(scrollDebounce);
      scrollDebounce = requestAnimationFrame(() => {
        const currentCards = container.querySelectorAll(cardSelector);
        const currentDots = dotsContainer ? dotsContainer.querySelectorAll('.carousel-dot') : [];
        if (!currentCards.length || !currentDots.length) return;

        const containerRect = container.getBoundingClientRect();
        const center = containerRect.left + containerRect.width / 2;
        let closestIdx = 0;
        let minDiff = Infinity;

        currentCards.forEach((card, idx) => {
          const cardRect = card.getBoundingClientRect();
          const cardCenter = cardRect.left + cardRect.width / 2;
          const diff = Math.abs(center - cardCenter);
          if (diff < minDiff) {
            minDiff = diff;
            closestIdx = idx;
          }
        });

        currentDots.forEach((d, i) => d.classList.toggle('active', i === closestIdx));
      });
    }, { passive: true });
  }
}
/**
 * QUBITHRS TECHNOLOGY SOLUTIONS Platform - Main Logic & Rendering Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  // Clean up any legacy preview video storage keys
  try {
    localStorage.removeItem('qh_hero_video');
  } catch (e) { }

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  // 1. Navigation & Mobile Menu (Priority #1: Defensively initialized first so menu NEVER fails)

  // Floating Chat Smooth Scroll on Contact Page
  const floatingChat = document.getElementById('floating-chat');
  if (floatingChat) {
    if (window.location.pathname.includes('contact.html') || window.location.pathname.endsWith('contact')) {
      floatingChat.addEventListener('click', (e) => {
        e.preventDefault();
        const targetForm = document.getElementById('contact-form') || document.querySelector('form');
        if (targetForm) {
          targetForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
          const firstInput = targetForm.querySelector('input:not([type="hidden"]), textarea');
          if (firstInput) setTimeout(() => firstInput.focus(), 450);
        }
      });
    }
  }

  try {
    initNavigation();
  } catch (err) {
    console.error('Failed to initialize navigation:', err);
  }

  // 2. Render Technologies We Power (Sphere & Marquee)
  try {
    if (data.technologies) {
      renderTechnologies(data.technologies);
    }
  } catch (err) {
    console.error('Failed to render technologies:', err);
  }

  // 3. Render Services
  try {
    if (data.services) {
      renderServices(data.services);
    }
  } catch (err) {
    console.error('Failed to render services:', err);
  }

  // 4. Render Industries
  try {
    if (data.industries) {
      renderIndustries(data.industries);
    }
  } catch (err) {
    console.error('Failed to render industries:', err);
  }

  // 5. Render Projects & Filter Logic
  try {
    if (data.projects) {
      renderProjects(data.projects);
      initProjectFilters(data.projects);
    }
  } catch (err) {
    console.error('Failed to render projects:', err);
  }

  // 6. Render Work Process
  try {
    if (data.process) {
      renderProcess(data.process);
    }
  } catch (err) {
    console.error('Failed to render process:', err);
  }

  // 7. Render About & Working Philosophy
  try {
    if (data.about) {
      renderAbout(data.about);
    }
  } catch (err) {
    console.error('Failed to render about:', err);
  }

  // 8. Render Testimonials
  try {
    if (data.testimonials) {
      renderTestimonials(data.testimonials);
    }
  } catch (err) {
    console.error('Failed to render testimonials:', err);
  }

  // 9. Render FAQs
  try {
    if (data.faqs) {
      renderFAQs(data.faqs);
    }
  } catch (err) {
    console.error('Failed to render FAQs:', err);
  }

  // 10. Dedicated Service Detail Page (if on service-detail.html)
  try {
    initServiceDetailPage();
  } catch (err) {
    console.error('Failed to init service detail page:', err);
  }

  // 11. Navigation Scroll Observers & Animations
  try {
    initScrollAnimations();
  } catch (err) {
    console.error('Failed to init scroll animations:', err);
  }

  // 12. Welcome Popup
  try {
    initWelcomePopup();
  } catch (err) {
    console.error('Failed to init welcome popup:', err);
  }

  // 14. Cinematic Full-Screen Slide Navigation (Exact Top Alignment, No Gaps)
  try {
    initCinematicSlideNav();
  } catch (err) {
    console.error('Failed to init slide nav:', err);
  }

  // 15. Hero 3D Showcase Deck (Auto-Rotating Divisions Card Stack)
  try {
    initHeroShowcaseDeck();
  } catch (err) {
    console.error('Failed to init hero showcase deck:', err);
  }
});

/* --------------------------------------------------------------------------
   RENDER FUNCTIONS
-------------------------------------------------------------------------- */

/* 1. TECHNOLOGIES WE POWER (3D Interactive Tech Sphere) */
function renderTechnologies(technologies) {
  const scene = document.getElementById('sphere-scene');
  const stage = document.getElementById('sphere-stage');
  if (!scene || !stage || !technologies || !technologies.length) return;

  scene.innerHTML = '';

  const getResponsiveRadius = () => {
    const sw = stage.clientWidth || window.innerWidth;
    if (sw < 380) return Math.min(115, Math.floor(sw * 0.32));
    if (sw < 480) return Math.min(130, Math.floor(sw * 0.35));
    if (sw <= 768) return Math.min(155, Math.floor(sw * 0.38));
    return 240;
  };
  let radius = getResponsiveRadius();

  const items = technologies.map((t, idx) => {
    const phi = Math.acos(-1 + (2 * idx) / technologies.length);
    const theta = Math.sqrt(technologies.length * Math.PI) * phi;
    const x = radius * Math.cos(theta) * Math.sin(phi);
    const y = radius * Math.sin(theta) * Math.sin(phi);
    const z = radius * Math.cos(phi);

    const el = document.createElement('a');
    el.href = t.url || '#';
    el.target = '_blank';
    el.rel = 'noopener noreferrer';
    el.className = 'sphere-item';
    el.title = `${t.name} — ${t.tag || 'Official Website'}`;
    el.setAttribute('aria-label', `${t.name} (Opens official website in new tab)`);
    el.innerHTML = `
      <div class="sphere-item-icon">${t.icon}</div>
      <div class="sphere-item-label">${t.name}</div>
    `;
    scene.appendChild(el);

    return { el, x, y, z };
  });

  let rotX = 0, rotY = 0;
  let targetRotX = 0, targetRotY = 0;
  let isDragging = false;
  let lastMouseX = 0, lastMouseY = 0;
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  stage.addEventListener('mousedown', (e) => {
    isDragging = true;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
  });

  window.addEventListener('mouseup', () => { isDragging = false; });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - lastMouseX;
    const dy = e.clientY - lastMouseY;
    targetRotY += dx * 0.4;
    targetRotX -= dy * 0.4;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
  });

  // Touch drag support for mobile devices
  stage.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      isDragging = true;
      lastMouseX = e.touches[0].clientX;
      lastMouseY = e.touches[0].clientY;
    }
  }, { passive: true });

  window.addEventListener('touchend', () => { isDragging = false; });

  window.addEventListener('touchmove', (e) => {
    if (!isDragging || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - lastMouseX;
    const dy = e.touches[0].clientY - lastMouseY;
    targetRotY += dx * 0.4;
    targetRotX -= dy * 0.4;
    lastMouseX = e.touches[0].clientX;
    lastMouseY = e.touches[0].clientY;
  }, { passive: true });

  window.addEventListener('resize', () => {
    const newRadius = getResponsiveRadius();
    if (newRadius !== radius) {
      radius = newRadius;
      items.forEach((item, idx) => {
        const phi = Math.acos(-1 + (2 * idx) / technologies.length);
        const theta = Math.sqrt(technologies.length * Math.PI) * phi;
        item.x = radius * Math.cos(theta) * Math.sin(phi);
        item.y = radius * Math.sin(theta) * Math.sin(phi);
        item.z = radius * Math.cos(phi);
      });
    }
  }, { passive: true });

  function animate() {
    if (!isDragging && !prefersReducedMotion) {
      targetRotY += 0.35; // gentle rotation unless user prefers reduced motion
    }

    // Smooth damping
    rotX += (targetRotX - rotX) * 0.08;
    rotY += (targetRotY - rotY) * 0.08;

    const radX = (rotX * Math.PI) / 180;
    const radY = (rotY * Math.PI) / 180;

    items.forEach(item => {
      // Rotate around Y
      const cosY = Math.cos(radY);
      const sinY = Math.sin(radY);
      const x1 = item.x * cosY - item.z * sinY;
      const z1 = item.z * cosY + item.x * sinY;

      // Rotate around X
      const cosX = Math.cos(radX);
      const sinX = Math.sin(radX);
      const y2 = item.y * cosX - z1 * sinX;
      const z2 = z1 * cosX + item.y * sinX;

      // Scale and opacity by depth (z2)
      const scale = 0.72 + (z2 + radius) / (2 * radius) * 0.52;
      const opacity = 0.32 + (z2 + radius) / (2 * radius) * 0.68;
      const zIndex = Math.round(z2 + radius);

      item.el.style.transform = `translate3d(${x1}px, ${y2}px, ${z2}px) scale(${scale})`;
      item.el.style.opacity = opacity;
      item.el.style.zIndex = zIndex;
    });

    requestAnimationFrame(animate);
  }
  animate();
}

/* 2. INDUSTRIES SECTION */
function renderIndustries(industries) {
  const container = document.getElementById('industries-container');
  if (!container) return;

  const validIndustries = (industries || []).filter(ind => ind && ind.title);
  if (!validIndustries.length) return;

  container.innerHTML = `
    <div class="luxury-accordion-stage" id="luxury-accordion">
      ${validIndustries.map((ind, idx) => `
        <div class="luxury-panel ${idx === 0 ? 'active' : ''}" data-industry="${ind.category || ind.id || 'all'}" style="--l-accent: ${ind.accentColor || '#FFFFFF'};">
          ${ind.image ? `<div class="luxury-panel-bg" style="background-image: url('${ind.image}');"></div>` : ''}
          <div class="luxury-collapsed-title">${ind.num || '0' + (idx + 1)} / ${ind.badge ? ind.badge.split('&')[0].trim().toUpperCase() : 'INDUSTRY'}</div>
          <div class="luxury-content">
            <span class="luxury-badge">${ind.badge || 'Enterprise'}</span>
            <h2 class="luxury-title">${ind.title || ''}</h2>
            <p class="luxury-desc">${ind.desc || ''}</p>
            <a href="contact.html?industry=${ind.id || ''}" class="luxury-cta">
              <span>Discuss workflow</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </a>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  // 1. Accordion Auto-Loop & Hover/Click Interaction
  const stage = container.querySelector('.luxury-accordion-stage');
  const panels = container.querySelectorAll('.luxury-panel');
  if (!panels.length) return;

  let currentActiveIndex = 0;
  let autoLoopTimer = null;
  let isUserPausing = false;
  let resumeTimer = null;

  function advanceLoop() {
    if (isUserPausing) return;
    currentActiveIndex = (currentActiveIndex + 1) % panels.length;
    panels.forEach((p, idx) => {
      p.classList.toggle('active', idx === currentActiveIndex);
    });
  }

  function startAutoLoop() {
    stopAutoLoop();
    autoLoopTimer = setInterval(advanceLoop, 3200); // Smooth 3.2s interval
  }

  function stopAutoLoop() {
    if (autoLoopTimer) {
      clearInterval(autoLoopTimer);
      autoLoopTimer = null;
    }
  }

  // Hover or Click on a panel activates it and pauses auto-loop
  panels.forEach((panel, idx) => {
    panel.addEventListener('mouseenter', () => {
      isUserPausing = true;
      stopAutoLoop();
      if (resumeTimer) clearTimeout(resumeTimer);
      currentActiveIndex = idx;
      panels.forEach(p => p.classList.remove('active'));
      panel.classList.add('active');
    });

    panel.addEventListener('click', () => {
      isUserPausing = true;
      stopAutoLoop();
      if (resumeTimer) clearTimeout(resumeTimer);
      currentActiveIndex = idx;
      panels.forEach(p => p.classList.remove('active'));
      panel.classList.add('active');
    });
  });

  // When mouse leaves the accordion stage, resume loop after 4 seconds of idle time
  if (stage) {
    stage.addEventListener('mouseleave', () => {
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        isUserPausing = false;
        startAutoLoop();
      }, 4000);
    });
  }

  // Mobile Swipe Carousel Dots (Only on Mobile <= 768px)
  attachMobileCarouselDots('luxury-accordion', 'industries-carousel-dots', '.luxury-panel');

  // Start initial auto-loop
  startAutoLoop();
}

let currentOpenServiceId = null;

function renderServices(services) {
  const container = document.getElementById('services-container');
  if (!container) return;

  container.innerHTML = services.map(s => `
    <div class="glass-card service-card reveal" data-service-href="${s.id}.html" tabindex="0" role="button" aria-label="Explore ${s.title}">
      <div class="service-top">
        <div class="service-icon-wrap">
          ${s.icon}
        </div>
        <span class="service-badge ${s.badge === 'Popular' ? 'badge-tangerine' : (s.badge === 'Trending' ? 'badge-lime' : 'badge-plum')}">${s.badge}</span>
      </div>
      <h3 class="service-title">${s.title}</h3>
      <p class="service-desc">${s.description}</p>
      <div class="service-tags">
        ${s.tags.slice(0, 3).map(t => `<span class="service-tag">${t}</span>`).join('')}
      </div>
      <a href="${s.id}.html" target="_blank" rel="noopener noreferrer" class="service-card-action">
        <span>Learn more</span>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="5" y1="12" x2="19" y2="12"></line>
          <polyline points="12 5 19 12 12 19"></polyline>
        </svg>
      </a>
    </div>
  `).join('');

  if (!container.dataset.serviceNavBound) {
    container.dataset.serviceNavBound = 'true';
    container.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      const card = e.target.closest('.service-card[data-service-href]');
      if (card) {
        window.open(card.getAttribute('data-service-href'), '_blank', 'noopener,noreferrer');
      }
    });
    container.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      if (e.target.closest('a')) return;
      const card = e.target.closest('.service-card[data-service-href]');
      if (card) {
        e.preventDefault();
        window.open(card.getAttribute('data-service-href'), '_blank', 'noopener,noreferrer');
      }
    });
  }

  // Mobile Swipe Carousel Dots (Only on Mobile <= 768px)
  let dotsContainer = document.getElementById('services-carousel-dots');
  if (!dotsContainer && container.parentNode) {
    dotsContainer = document.createElement('div');
    dotsContainer.id = 'services-carousel-dots';
    dotsContainer.className = 'services-carousel-dots';
    container.parentNode.insertBefore(dotsContainer, container.nextSibling);
  }

  if (dotsContainer) {
    dotsContainer.innerHTML = services.map((_, idx) => `
      <button class="carousel-dot ${idx === 0 ? 'active' : ''}" data-index="${idx}" aria-label="Go to service slide ${idx + 1}"></button>
    `).join('');

    const dots = dotsContainer.querySelectorAll('.carousel-dot');
    const cards = container.querySelectorAll('.service-card');

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        if (cards[idx]) {
          cards[idx].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
          dots.forEach((d, i) => d.classList.toggle('active', i === idx));
        }
      });
    });

    // Track active slide on swipe
    let scrollDebounce = null;
    container.addEventListener('scroll', () => {
      if (scrollDebounce) cancelAnimationFrame(scrollDebounce);
      scrollDebounce = requestAnimationFrame(() => {
        const containerRect = container.getBoundingClientRect();
        const center = containerRect.left + containerRect.width / 2;
        let closestIdx = 0;
        let minDiff = Infinity;

        cards.forEach((card, idx) => {
          const cardRect = card.getBoundingClientRect();
          const cardCenter = cardRect.left + cardRect.width / 2;
          const diff = Math.abs(center - cardCenter);
          if (diff < minDiff) {
            minDiff = diff;
            closestIdx = idx;
          }
        });

        dots.forEach((d, i) => d.classList.toggle('active', i === closestIdx));
      });
    }, { passive: true });
  }

  // Check URL hash on init
  checkServiceSlideHash();
}

window.openServiceSlide = function (serviceId) {
  const data = window.PORTFOLIO_DATA;
  if (!data || !data.services) return;

  const services = data.services;
  const currIdx = services.findIndex(s => s.id === serviceId);
  if (currIdx === -1) return;

  const service = services[currIdx];
  currentOpenServiceId = serviceId;

  const prevIdx = (currIdx - 1 + services.length) % services.length;
  const nextIdx = (currIdx + 1) % services.length;
  const prevService = services[prevIdx];
  const nextService = services[nextIdx];

  const gridContainer = document.getElementById('services-container');
  const slideWrapper = document.getElementById('service-slide-wrapper');
  if (!slideWrapper) return;

  slideWrapper.innerHTML = `
    <!-- Top Action Nav -->
    <div class="slide-top-nav">
      <button type="button" class="btn-back-to-services" data-action="close-slide" aria-label="Back to all services">
        <span>&larr;</span>
        <span>Back to services</span>
      </button>

      <div class="slide-pager-nav">
        <span class="slide-pager-counter">Service ${currIdx + 1} of ${services.length}</span>
        <button type="button" class="slide-pager-btn" data-open-slide="${prevService.id}" title="Previous: ${prevService.title}" aria-label="Previous service">
          &larr; Prev
        </button>
        <button type="button" class="slide-pager-btn" data-open-slide="${nextService.id}" title="Next: ${nextService.title}" aria-label="Next service">
          Next &rarr;
        </button>
      </div>
    </div>

    <!-- Main Slide Card (Matching User Attachment) -->
    <div class="service-slide-card">
      <!-- Dark Hero Banner -->
      <div class="slide-header-banner">
        <h1 class="slide-header-title">${service.title}</h1>
        <p class="slide-header-subtitle">${service.subtitle || service.description}</p>
      </div>

      <!-- Theme-Matching Card Body -->
      <div class="slide-body-content">
        <!-- Overview Section -->
        <div class="slide-section-block">
          <h2 class="slide-section-title">Overview</h2>
          <p class="slide-overview-text">${service.overview}</p>
        </div>

        <!-- Key Capabilities Grid (Consolidating the 6 Core Offerings with Custom Icons) -->
        <div class="slide-section-block">
          <h3 class="slide-section-title" style="font-size: 1.25rem;">Key Capabilities & Solutions</h3>
          <div class="slide-solutions-grid">
            ${(service.capabilities || []).map(cap => `
              <div class="slide-solution-card">
                <div class="slide-solution-icon">
                  ${cap.icon}
                </div>
                <h4 class="slide-solution-title">${cap.title}</h4>
                <p class="slide-solution-desc">${cap.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- 2-Column Split: Deliverables & Specifications -->
        <div class="slide-columns-split">
          <!-- Left: Deliverables -->
          <div class="slide-deliverables-box">
            <h3 class="slide-box-heading">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--accent-primary);"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              <span>What You Receive (Deliverables)</span>
            </h3>
            <ul class="slide-items-list">
              ${service.deliverables.map(d => `
                <li class="slide-item-row">
                  <span class="slide-item-bullet">&bull;</span>
                  <span>${d}</span>
                </li>
              `).join('')}
            </ul>
          </div>

          <!-- Right: Blueprint & Guarantees -->
          <div class="slide-spec-panel">
            <div>
              <div class="slide-spec-row">
                <span class="slide-spec-key">Typical Delivery:</span>
                <span class="slide-spec-val" style="color: var(--accent-secondary); font-family: var(--font-mono);">${service.timeline}</span>
              </div>
              <div class="slide-spec-row">
                <span class="slide-spec-key">Execution Team:</span>
                <span class="slide-spec-val">QUBITHRS Squad (Lead Architect + Senior Devs)</span>
              </div>
              <div class="slide-spec-row" style="border-bottom: none; padding-bottom: 0;">
                <span class="slide-spec-key">Core Technologies:</span>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:6px; margin: 8px 0 16px 0;">
                ${service.tags.map(t => `<span class="service-tag">${t}</span>`).join('')}
              </div>
            </div>

            <div>
              <span class="slide-spec-key" style="display:block; margin-bottom:8px;">Included Guarantees:</span>
              <ul class="slide-guarantees-sublist">
                ${service.includedGuarantees.map(g => `
                  <li class="slide-guarantee-row">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--accent-success)" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                    <span>${g}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          </div>
        </div>

        <!-- Action Buttons Footer -->
        <div class="slide-action-footer">
          <a href="contact.html?service=${service.id}" class="btn btn-primary btn-lg">
            <span>Inquire About This Service</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </a>
          <a href="contact.html" class="btn btn-secondary btn-lg">
            <span>Start a Project &rarr;</span>
          </a>
        </div>
      </div>
    </div>
  `;

  if (gridContainer) gridContainer.style.display = 'none';
  slideWrapper.style.display = 'block';

  const closeSlideBtn = slideWrapper.querySelector('[data-action="close-slide"]');
  if (closeSlideBtn) {
    closeSlideBtn.addEventListener('click', () => window.closeServiceSlide());
  }
  slideWrapper.querySelectorAll('[data-open-slide]').forEach(btn => {
    btn.addEventListener('click', () => window.openServiceSlide(btn.getAttribute('data-open-slide')));
  });

  // Smooth scroll to services section
  const servicesSec = document.getElementById('services');
  if (servicesSec) {
    const yOffset = -80;
    const y = servicesSec.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }

  // Update hash
  if (history.pushState) {
    history.pushState(null, null, `#service-${serviceId}`);
  } else {
    location.hash = `#service-${serviceId}`;
  }
};

window.closeServiceSlide = function () {
  const gridContainer = document.getElementById('services-container');
  const slideWrapper = document.getElementById('service-slide-wrapper');
  currentOpenServiceId = null;

  if (slideWrapper) slideWrapper.style.display = 'none';
  if (gridContainer) gridContainer.style.display = 'grid';

  // Restore hash
  if (history.pushState) {
    history.pushState(null, null, '#services');
  } else {
    location.hash = '#services';
  }

  const servicesSec = document.getElementById('services');
  if (servicesSec) {
    const yOffset = -80;
    const y = servicesSec.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
};

function checkServiceSlideHash() {
  const hash = window.location.hash;
  if (hash && hash.startsWith('#service-')) {
    const serviceId = hash.replace('#service-', '');
    setTimeout(() => {
      window.openServiceSlide(serviceId);
    }, 100);
  }
}

window.addEventListener('hashchange', checkServiceSlideHash);

// Dedicated Service Detail Page Engine
function initServiceDetailPage() {
  // If Clean Specification Engine is present, delegate directly to it
  if (typeof window.initCleanSpecification === 'function') {
    window.initCleanSpecification();
    return;
  }
  if (typeof window.initServiceDetailMotion === 'function') {
    window.initServiceDetailMotion();
    return;
  }

  const detailContainer = document.getElementById('service-detail-container');
  if (!detailContainer) return;

  const data = window.PORTFOLIO_DATA;
  if (!data || !data.services) return;

  const urlParams = new URLSearchParams(window.location.search);
  let serviceId = urlParams.get('id') || 'software-web';

  const services = data.services;
  let currIdx = services.findIndex(s => s.id === serviceId);
  if (currIdx === -1) {
    currIdx = 0;
    serviceId = services[0].id;
  }

  const service = services[currIdx];
  const prevIdx = (currIdx - 1 + services.length) % services.length;
  const nextIdx = (currIdx + 1) % services.length;
  const prevService = services[prevIdx];
  const nextService = services[nextIdx];

  document.title = `${service.title} | QUBITHRS Technology Solutions`;

  detailContainer.innerHTML = `
    <!-- Top Action Nav -->
    <div class="slide-top-nav">
      <a href="index.html" class="btn-back-to-services" aria-label="Back to home">
        <span>&larr;</span>
        <span>Back to home</span>
      </a>

      <div class="slide-pager-nav">
        <span class="slide-pager-counter">Service ${currIdx + 1} of ${services.length}</span>
        <a href="${prevService.id}.html" target="_blank" rel="noopener noreferrer" class="slide-pager-btn" title="Previous: ${prevService.title}" aria-label="Previous service">
          &larr; Prev
        </a>
        <a href="${nextService.id}.html" target="_blank" rel="noopener noreferrer" class="slide-pager-btn" title="Next: ${nextService.title}" aria-label="Next service">
          Next &rarr;
        </a>
      </div>
    </div>

    <!-- Main Slide Card (Matching User Attachment with Cyber/Obsidian Theme) -->
    <div class="service-slide-card">
      <!-- Dark Hero Banner -->
      <div class="slide-header-banner">
        <span class="slide-header-badge ${service.badge === 'Popular' ? 'badge-tangerine' : (service.badge === 'Trending' ? 'badge-lime' : 'badge-plum')}">${service.badge}</span>
        <h1 class="slide-header-title">${service.title}</h1>
        <p class="slide-header-subtitle">${service.subtitle || service.description}</p>
      </div>

      <!-- Theme-Matching Card Body -->
      <div class="slide-body-content">
        <!-- Overview Section -->
        <div class="slide-section-block">
          <h2 class="slide-section-title">Overview</h2>
          <p class="slide-overview-text">${service.overview}</p>
        </div>

        <!-- Key Capabilities Grid (Consolidating the 6 Core Offerings with Custom Icons) -->
        <div class="slide-section-block">
          <h3 class="slide-section-title" style="font-size: 1.25rem;">Key Capabilities & Solutions</h3>
          <div class="slide-solutions-grid">
            ${(service.capabilities || []).map(cap => `
              <div class="slide-solution-card">
                <div class="slide-solution-icon">
                  ${cap.icon}
                </div>
                <h4 class="slide-solution-title">${cap.title}</h4>
                <p class="slide-solution-desc">${cap.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- 2-Column Split: Deliverables & Specifications -->
        <div class="slide-columns-split">
          <!-- Left: Deliverables -->
          <div class="slide-deliverables-box">
            <h3 class="slide-box-heading">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--accent-primary);"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              <span>What You Receive (Deliverables)</span>
            </h3>
            <ul class="slide-items-list">
              ${service.deliverables.map(d => `
                <li class="slide-item-row">
                  <span class="slide-item-bullet">&bull;</span>
                  <span>${d}</span>
                </li>
              `).join('')}
            </ul>
          </div>

          <!-- Right: Blueprint & Guarantees -->
          <div class="slide-spec-panel">
            <div>
              <div class="slide-spec-row">
                <span class="slide-spec-key">Typical Delivery:</span>
                <span class="slide-spec-val" style="color: var(--accent-secondary); font-family: var(--font-mono);">${service.timeline}</span>
              </div>
              <div class="slide-spec-row">
                <span class="slide-spec-key">Execution Team:</span>
                <span class="slide-spec-val">QUBITHRS Squad (Lead Architect + Senior Devs)</span>
              </div>
              <div class="slide-spec-row" style="border-bottom: none; padding-bottom: 0;">
                <span class="slide-spec-key">Core Technologies:</span>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:6px; margin: 8px 0 16px 0;">
                ${service.tags.map(t => `<span class="service-tag">${t}</span>`).join('')}
              </div>
            </div>

            <div>
              <span class="slide-spec-key" style="display:block; margin-bottom:8px;">Included Guarantees:</span>
              <ul class="slide-guarantees-sublist">
                ${service.includedGuarantees.map(g => `
                  <li class="slide-guarantee-row">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--accent-success)" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                    <span>${g}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          </div>
        </div>

        <!-- Action Buttons Footer -->
        <div class="slide-action-footer">
          <a href="contact.html?service=${service.id}" class="btn btn-primary btn-lg">
            <span>Inquire About This Service</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </a>
          <a href="contact.html" class="btn btn-secondary btn-lg">
            <span>Start a Project &rarr;</span>
          </a>
        </div>
      </div>
    </div>
  `;
}

// Keyboard shortcuts for service slide
document.addEventListener('keydown', (e) => {
  const slideWrapper = document.getElementById('service-slide-wrapper');
  if (!slideWrapper || slideWrapper.style.display === 'none' || !currentOpenServiceId) return;

  const data = window.PORTFOLIO_DATA;
  if (!data || !data.services) return;
  const services = data.services;
  const currIdx = services.findIndex(s => s.id === currentOpenServiceId);
  if (currIdx === -1) return;

  if (e.key === 'Escape') {
    window.closeServiceSlide();
  } else if (e.key === 'ArrowRight') {
    const nextIdx = (currIdx + 1) % services.length;
    window.openServiceSlide(services[nextIdx].id);
  } else if (e.key === 'ArrowLeft') {
    const prevIdx = (currIdx - 1 + services.length) % services.length;
    window.openServiceSlide(services[prevIdx].id);
  }
});

function renderProjects(projects, filter = 'all') {
  const container = document.getElementById('projects-container');
  if (!container) return;

  const filtered = filter === 'all'
    ? projects
    : projects.filter(p => p.category === filter);

  if (!filtered || filtered.length === 0) {
    container.innerHTML = '';
    const dotsContainer = document.getElementById('projects-carousel-dots');
    if (dotsContainer) dotsContainer.innerHTML = '';
    return;
  }

  container.innerHTML = filtered.map(p => {
    const techList = p.techStack || p.tags || [];
    const metricsList = p.metrics || [];
    const summaryText = p.summary || p.description || '';
    const categoryLabel = p.categoryLabel || p.category || 'Case Study';
    const thumbnailImg = p.thumbnail || 'assets/images/qh-logo-badge.png';

    return `
      <div class="project-card reveal" data-category="${p.category || 'all'}">
        <div class="project-thumb-wrap" data-project-open="${p.id}" style="cursor: pointer;" title="Tap to view project details">
          <img src="${thumbnailImg}" alt="${p.title}" loading="lazy">
          <div class="project-overlay">
            <button type="button" class="btn btn-primary btn-sm" data-project-open="${p.id}">
              <span>View Project Details</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
            ${p.liveUrl ? `
              <a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                <span>Live Demo</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
            ` : ''}
          </div>
        </div>
        <div class="project-content">
          <div class="project-header-info">
            <span class="project-category-pill">${categoryLabel}</span>
            <button type="button" data-project-open="${p.id}" style="color:var(--accent-primary); font-size:0.85rem; font-weight:600; display:flex; align-items:center; gap:4px; background:none; border:none; cursor:pointer;" aria-label="View details for ${p.title}">
              Details &rarr;
            </button>
          </div>
          <h3 class="project-title" data-project-open="${p.id}" style="cursor: pointer;">${p.title}</h3>
          <p class="project-summary">${summaryText}</p>
          
          ${metricsList.length ? `
            <div class="project-metrics-row">
              ${metricsList.map(m => `
                <div class="project-metric-item">
                  <div class="project-metric-val">${m.value}</div>
                  <div class="project-metric-lbl">${m.label}</div>
                </div>
              `).join('')}
            </div>
          ` : ''}

          <div class="project-tech-pills">
            ${techList.slice(0, 3).map(t => `<span class="tech-pill">${t}</span>`).join('')}
          </div>
        </div>
      </div>
    `;
  }).join('');

  if (!container.dataset.modalBound) {
    container.dataset.modalBound = 'true';
    container.addEventListener('click', (e) => {
      if (e.target.closest('a[target="_blank"]')) return;
      const trigger = e.target.closest('[data-project-open]');
      if (trigger && typeof window.openProjectModal === 'function') {
        window.openProjectModal(trigger.getAttribute('data-project-open'));
      }
    });
  }

  attachMobileCarouselDots('projects-container', 'projects-carousel-dots', '.project-card');
}

function initProjectFilters(projects) {
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const category = btn.getAttribute('data-filter');
      renderProjects(projects, category);
      initScrollAnimations();
    });
  });
}

function renderSkills(skills) {
  const container = document.getElementById('skills-container');
  if (!container) return;

  const renderGroup = (title, icon, list) => `
    <div class="glass-card skills-column reveal">
      <h3 class="skills-col-title">
        <span>${icon}</span>
        <span>${title}</span>
      </h3>
      <div class="skill-list">
        ${list.map(s => `
          <div class="skill-item">
            <div class="skill-item-header">
              <span>${s.icon} ${s.name}</span>
              <span style="color: var(--accent-primary); font-weight: 600;">${s.level}%</span>
            </div>
            <div class="skill-bar-track">
              <div class="skill-bar-fill" data-level="${s.level}"></div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  container.innerHTML = `
    ${renderGroup('Frontend Architecture', '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>', skills.frontend)}
    ${renderGroup('Backend & APIs', '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22C55E" stroke-width="2"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>', skills.backend)}
    ${renderGroup('AI, Cloud & DevOps', '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#A855F7" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>', skills.aiAndDevops)}
  `;
}

function renderProcess(process) {
  const container = document.getElementById('process-container');
  if (!container) return;

  container.innerHTML = process.map(p => `
    <div class="glass-card process-card reveal">
      <div class="process-step-num">${p.step}</div>
      <h3 class="process-title">${p.title}</h3>
      <p class="process-desc">${p.desc}</p>
    </div>
  `).join('');

  attachMobileCarouselDots('process-container', 'process-carousel-dots', '.process-card');
}



function renderTestimonials(testimonials) {
  const container = document.getElementById('testimonials-container');
  if (!container) return;

  container.innerHTML = testimonials.map(t => `
    <div class="glass-card testimonial-card reveal">
      <div>
        <div class="testimonial-stars">
          ${String(t.rating) + '/5'}
        </div>
        <p class="testimonial-quote">"${t.quote}"</p>
      </div>
      <div class="testimonial-author">
        <div class="testimonial-avatar">${t.avatarInitials}</div>
        <div>
          <div class="testimonial-name">${t.author}</div>
          <div class="testimonial-role">${t.role} · ${t.company}</div>
        </div>
      </div>
    </div>
  `).join('');

  attachMobileCarouselDots('testimonials-container', 'testimonials-carousel-dots', '.testimonial-card');
}

function renderFAQs(faqs) {
  const container = document.getElementById('faq-container');
  if (!container) return;

  if (typeof window.mountLiquidAccordion === 'function') {
    window.mountLiquidAccordion(container, {
      items: faqs || [],
      defaultOpen: 0,
      collapsible: true,
      tone: 'dark',
      sound: false,
      headingLevel: 3,
    });
    return;
  }

  container.innerHTML = (faqs || []).map((f, index) => `
    <div class="faq-item reveal ${index === 0 ? 'open' : ''}">
      <button class="faq-question-btn" type="button" aria-expanded="${index === 0 ? 'true' : 'false'}">
        <span>${f.q}</span>
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-answer">
        <p>${f.a}</p>
      </div>
    </div>
  `).join('');

  const items = container.querySelectorAll('.faq-item');
  items.forEach(item => {
    const btn = item.querySelector('.faq-question-btn');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      items.forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-question-btn').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

function renderAbout(about) {
  // Ultra-clean static architecture in about.html ensures instant FCP and zero CLS.
  if (!about) return;
}

/* --------------------------------------------------------------------------
   NAVIGATION & SCROLL
-------------------------------------------------------------------------- */

function initNavigation() {
  const navbar = document.getElementById('navbar');
  const menuBtn = document.getElementById('menu-toggle-btn');
  const modal = document.getElementById('nav-modal');
  const backdrop = document.getElementById('nav-modal-backdrop');
  const closeBtn = document.getElementById('nav-modal-close');
  const modalLinks = document.querySelectorAll('.nav-modal-link');
  const desktopLinks = document.querySelectorAll('.nav-menu .nav-link');
  const dropdownToggle = document.getElementById('features-dropdown-btn');
  const dropdownWrapper = document.getElementById('features-dropdown');
  const dropdownLinks = document.querySelectorAll('.dropdown-item');

  const currentPath = window.location.pathname.toLowerCase();
  const isHomePage = currentPath === '/' || currentPath.endsWith('index.html') || currentPath === '';

  // Highlight active link based on current page
  const highlightPageLink = () => {
    const allNavLinks = [...desktopLinks, ...modalLinks];
    allNavLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (!href) return;
      const cleanHref = href.toLowerCase();

      if (isHomePage) {
        if (cleanHref === 'index.html' || cleanHref === '/' || cleanHref === './' || cleanHref === '') {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      } else {
        const isDivisionPage = currentPath.includes('service') ||
          currentPath.includes('data-analytics') ||
          currentPath.includes('ai-automation') ||
          currentPath.includes('software-web') ||
          currentPath.includes('cloud-devops') ||
          currentPath.includes('cybersecurity-defense');
        if (
          (isDivisionPage && (cleanHref.includes('service') || link.classList.contains('drawer-accordion-toggle'))) ||
          (currentPath.includes('portfolio') && cleanHref.includes('portfolio')) ||
          (currentPath.includes('industries') && cleanHref.includes('industries')) ||
          (currentPath.includes('about') && cleanHref.includes('about')) ||
          (currentPath.includes('contact') && cleanHref.includes('contact'))
        ) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      }
    });
  };

  highlightPageLink();

  // Hide Navbar on scroll, reappear when at top
  const handleNavbarScroll = () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  handleNavbarScroll();
  window.addEventListener('scroll', () => {
    handleNavbarScroll();

    if (isHomePage) {
      // Scrollspy active link on home page
      let current = '';
      const sections = document.querySelectorAll('section[id]');
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute('id');
        }
      });

      desktopLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === `#${current}` || (current === 'projects' && href === '#projects')) {
          link.classList.add('active');
        }
      });

      modalLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (!href) return;
        const cleanHref = href.toLowerCase();
        if (cleanHref === 'index.html' || cleanHref === '/' || cleanHref === './') {
          link.classList.add('active');
        } else if (href === `#${current}` || (current === 'projects' && href === '#projects')) {
          link.classList.add('active');
        } else if (!link.classList.contains('drawer-accordion-toggle')) {
          link.classList.remove('active');
        }
      });
    }
  }, { passive: true });

  // Dropdown toggle on click & outside click
  if (dropdownToggle && dropdownWrapper) {
    dropdownToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = dropdownWrapper.classList.toggle('open');
      dropdownToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    document.addEventListener('click', (e) => {
      if (!dropdownWrapper.contains(e.target)) {
        dropdownWrapper.classList.remove('open');
        dropdownToggle.setAttribute('aria-expanded', 'false');
      }
    });

    dropdownLinks.forEach(item => {
      item.addEventListener('click', () => {
        dropdownWrapper.classList.remove('open');
        dropdownToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Highlight active sub-link on division pages
  if (!isHomePage && modal) {
    const subLinks = modal.querySelectorAll('.drawer-sub-link');
    subLinks.forEach(sub => {
      const href = (sub.getAttribute('href') || '').toLowerCase();
      if (href && currentPath.includes(href.replace('.html', ''))) {
        sub.classList.add('active');
      }
    });
  }

  // Modal functions
  const openModal = () => {
    if (!modal) return;
    modal.classList.add('open');
    document.body.classList.add('drawer-open');
    if (backdrop) backdrop.classList.add('active');
    if (menuBtn) {
      menuBtn.classList.add('open');
      menuBtn.setAttribute('aria-expanded', 'true');
    }
    modal.setAttribute('aria-hidden', 'false');
    if (window.innerWidth <= 768) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    if (closeBtn) {
      setTimeout(() => closeBtn.focus(), 60);
    }
  };

  const closeModal = (restoreFocus = true) => {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.classList.remove('drawer-open');
    if (backdrop) backdrop.classList.remove('active');
    if (menuBtn) {
      menuBtn.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
    modal.querySelectorAll('.drawer-accordion.open').forEach(acc => {
      acc.classList.remove('open');
      const tgl = acc.querySelector('.drawer-accordion-toggle');
      if (tgl) tgl.setAttribute('aria-expanded', 'false');
    });
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (restoreFocus && menuBtn) menuBtn.focus();
  };

  if (menuBtn && modal) {
    modal.querySelectorAll('.drawer-accordion-toggle').forEach(toggle => {
      toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const accordion = toggle.closest('.drawer-accordion');
        if (!accordion) return;
        const isOpen = accordion.classList.toggle('open');
        toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });

    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (modal.classList.contains('open')) {
        closeModal();
      } else {
        openModal();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => closeModal(true));
    }

    if (backdrop) {
      backdrop.addEventListener('click', () => closeModal(true));
    }

    modal.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => closeModal(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeModal(true);
      }
    });
  }

  // Back to top button smooth scroll across all pages
  document.querySelectorAll('.footer-back-to-top').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // Clicking active page pill smoothly scrolls back to top
  document.querySelectorAll('.nav-active-page-pill').forEach(pill => {
    pill.style.cursor = 'pointer';
    pill.setAttribute('title', 'Click to scroll to top');
    pill.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

function initScrollAnimations() {
  const reveals = document.querySelectorAll('.reveal');
  const skillBars = document.querySelectorAll('.skill-bar-fill');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');

        // If it's a skill card or contains skill bars, animate width
        const bars = entry.target.querySelectorAll('.skill-bar-fill');
        bars.forEach(bar => {
          const level = bar.getAttribute('data-level');
          if (level) bar.style.width = `${level}%`;
        });
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  reveals.forEach(el => observer.observe(el));

  // Also observe skill columns directly
  document.querySelectorAll('.skills-column').forEach(el => observer.observe(el));

  // Defensively ensure background slide, footer, and global Prisma videos play smoothly without lag or black frames
  const slideVideos = document.querySelectorAll('video.qh-slide-bg, video.qh-footer-video');
  const prismaVideos = document.querySelectorAll('video.qh-prisma-video');
  const allBgVideos = document.querySelectorAll('video.qh-slide-bg, video.qh-footer-video, video.qh-prisma-video');
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveDataEnabled = Boolean(navigator.connection && navigator.connection.saveData);

  if (allBgVideos.length > 0) {
    // 1. Force audio muted + inline flags at JS property level for iOS Safari & Android WebKit
    allBgVideos.forEach(vid => {
      vid.muted = true;
      vid.defaultMuted = true;
      vid.setAttribute('playsinline', 'true');
      vid.setAttribute('webkit-playsinline', 'true');
      if (prefersReducedMotion || saveDataEnabled) {
        vid.removeAttribute('autoplay');
        vid.pause();
      }
    });

    // 2. Skip playback scheduling when reduced-motion or save-data is active
    if (!prefersReducedMotion && !saveDataEnabled) {
      const primeVideo = (vid) => {
        if (!vid) return;
        if (vid.preload !== 'auto') {
          vid.preload = 'auto';
        }
        if (vid.networkState === 0 && typeof vid.load === 'function') {
          try { vid.load(); } catch (e) { }
        }
      };

      const safePlay = (vid) => {
        if (!vid || document.hidden) return;
        vid.muted = true;
        vid.defaultMuted = true;
        primeVideo(vid);

        if (!vid._qhCanPlayBound) {
          vid._qhCanPlayBound = true;
          vid.addEventListener('canplay', () => {
            if (vid.dataset.qhActive === '1' && vid.paused && !document.hidden) {
              vid.play().catch(() => {});
            }
          });
        }

        const p = vid.play();
        if (p !== undefined) {
          p.catch(() => {});
        }
      };

      const isCinemaPage = document.body.classList.contains('qh-cinema-theme');

      // Manage global Prisma ambient backdrop cleanly
      if (prismaVideos.length > 0) {
        if (!isCinemaPage) {
          // Inner pages keep Prisma backdrop visible continuously
          prismaVideos.forEach(v => {
            v.dataset.qhActive = '1';
            safePlay(v);
          });
        } else if ('IntersectionObserver' in window) {
          // On home cinema page, pause Prisma backdrop while opaque full-screen service slides cover it
          const uncoveredTargets = [
            document.getElementById('home'),
            document.getElementById('closing'),
          ].filter(Boolean);

          const syncPrismaCinema = () => {
            const anyOpen = uncoveredTargets.some(t => t.dataset.qhUncovered === '1');
            prismaVideos.forEach(v => {
              v.dataset.qhActive = anyOpen ? '1' : '0';
              if (anyOpen) safePlay(v);
              else v.pause();
            });
          };

          if (uncoveredTargets.length > 0) {
            const cinemaObs = new IntersectionObserver((entries) => {
              entries.forEach(entry => {
                entry.target.dataset.qhUncovered = entry.isIntersecting ? '1' : '0';
              });
              syncPrismaCinema();
            }, { rootMargin: '250px 0px 250px 0px', threshold: 0.01 });

            uncoveredTargets.forEach(t => {
              const r = t.getBoundingClientRect();
              t.dataset.qhUncovered = (r.bottom > -250 && r.top < window.innerHeight + 250) ? '1' : '0';
              cinemaObs.observe(t);
            });
            syncPrismaCinema();
          } else {
            prismaVideos.forEach(v => {
              v.dataset.qhActive = '1';
              safePlay(v);
            });
          }
        }
      }

      // Pre-warm nearby slide/footer videos before scroll reaches them, play strictly on-screen
      if ('IntersectionObserver' in window && slideVideos.length > 0) {
        const warmObserver = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              primeVideo(entry.target);
            }
          });
        }, { rootMargin: '700px 0px 700px 0px', threshold: 0.01 });

        const playObserver = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            const vid = entry.target;
            if (entry.isIntersecting) {
              vid.dataset.qhActive = '1';
              safePlay(vid);
            } else {
              vid.dataset.qhActive = '0';
              vid.pause();
            }
          });
        }, { rootMargin: '60px 0px 60px 0px', threshold: 0.01 });

        slideVideos.forEach(vid => {
          warmObserver.observe(vid);
          playObserver.observe(vid);
          const rect = vid.getBoundingClientRect();
          if (rect.bottom > -60 && rect.top < window.innerHeight + 60) {
            vid.dataset.qhActive = '1';
            safePlay(vid);
          } else if (rect.top < window.innerHeight + 700 && rect.bottom > -700) {
            primeVideo(vid);
          }
        });
      }

      // Pause/resume cleanly when switching browser tabs
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          allBgVideos.forEach(v => v.pause());
        } else {
          allBgVideos.forEach(v => {
            if (v.dataset.qhActive === '1') safePlay(v);
          });
        }
      });

      // Mobile interaction unlock for strict autoplay policies
      const unlockMobileVideos = () => {
        allBgVideos.forEach(v => {
          v.muted = true;
          v.defaultMuted = true;
          if (v.dataset.qhActive === '1' && v.paused) {
            safePlay(v);
          }
        });
      };

      window.addEventListener('touchstart', unlockMobileVideos, { passive: true, once: true });
      window.addEventListener('scroll', unlockMobileVideos, { passive: true, once: true });
      window.addEventListener('click', unlockMobileVideos, { passive: true, once: true });
    }
  }
}

/* --------------------------------------------------------------------------
   13. WELCOME POPUP
-------------------------------------------------------------------------- */
function initWelcomePopup() {
  const welcomeModal = document.getElementById('welcome-modal');
  const closeBtn = document.getElementById('welcome-modal-close');

  if (!welcomeModal || !closeBtn) return;

  // Show popup after 1.5 seconds if not already shown in this session
  if (!sessionStorage.getItem('welcomePopupShown')) {
    setTimeout(() => {
      welcomeModal.classList.add('active');
      sessionStorage.setItem('welcomePopupShown', 'true');
    }, 1500);
  }

  const closeModal = () => welcomeModal.classList.remove('active');

  closeBtn.addEventListener('click', closeModal);

  welcomeModal.addEventListener('click', (e) => {
    if (e.target === welcomeModal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && welcomeModal.classList.contains('active')) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   14. CINEMATIC FULL-SCREEN SLIDE NAVIGATION
-------------------------------------------------------------------------- */
function initCinematicSlideNav() {
  const slideAnchors = document.querySelectorAll('a[href^="#division-"], a[href="#home"], a[href="#closing"]');
  slideAnchors.forEach(link => {
    link.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        // Calculate exact absolute top of target slide (0px offset for full viewport fit)
        const targetY = targetEl.getBoundingClientRect().top + window.pageYOffset;
        window.scrollTo({
          top: targetY,
          behavior: 'smooth'
        });
        if (history.pushState) {
          history.pushState(null, null, targetId);
        }
      }
    });
  });

  // Handle direct page load with hash or browser back/forward navigation
  const alignHashSlide = () => {
    const hash = window.location.hash;
    if (hash && (hash.startsWith('#division-') || hash === '#home' || hash === '#closing')) {
      const targetEl = document.querySelector(hash);
      if (targetEl) {
        const targetY = targetEl.getBoundingClientRect().top + window.pageYOffset;
        window.scrollTo({
          top: targetY,
          behavior: 'smooth'
        });
      }
    }
  };

  if (window.location.hash) {
    setTimeout(alignHashSlide, 150);
  }
  window.addEventListener('hashchange', alignHashSlide);

  // Make each division slide open its dedicated division page when clicked
  const divisionSlides = document.querySelectorAll('.qh-slide[id^="division-"]');
  divisionSlides.forEach(slide => {
    const detailLink = slide.querySelector('.qh-slide-content a.qh-btn[href]');
    if (!detailLink) return;
    const targetHref = detailLink.getAttribute('href');
    if (!targetHref) return;

    slide.setAttribute('tabindex', '0');
    slide.setAttribute('role', 'link');
    const titleEl = slide.querySelector('.qh-slide-title');
    if (titleEl) {
      slide.setAttribute('aria-label', `${titleEl.textContent.trim()} — Open service details`);
    }

    slide.addEventListener('click', (e) => {
      if (e.target.closest('a, button')) return;
      window.location.href = targetHref;
    });

    slide.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (e.target.closest('a, button')) return;
        e.preventDefault();
        window.location.href = targetHref;
      }
    });
  });
}

/* --------------------------------------------------------------------------
   15. HERO 3D SHOWCASE DECK CONTROLLER
-------------------------------------------------------------------------- */
function initHeroShowcaseDeck() {
  const stage = document.getElementById('qh-hero-deck');
  if (!stage) return;

  const cards = Array.from(stage.querySelectorAll('.qh-deck-card'));
  const deckWrap = stage.closest('.qh-deck-wrap');
  if (!cards.length) return;

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const total = cards.length;
  let curr = 0;
  let paused = false;
  let inView = true;

  function syncDeck() {
    cards.forEach((card, i) => {
      const diff = (i - curr + total) % total;
      const pos = diff <= 2 ? String(diff) : 'hide';
      card.setAttribute('data-pos', pos);
      card.setAttribute('aria-hidden', diff === 0 ? 'false' : 'true');
      card.querySelectorAll('a').forEach(link => {
        link.tabIndex = diff === 0 ? 0 : -1;
      });
    });
  }

  function stepDeck(delta) {
    curr = (curr + delta + total) % total;
    syncDeck();
  }

  syncDeck();

  cards.forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      stepDeck(1);
    });
  });

  if (deckWrap) {
    deckWrap.addEventListener('mouseenter', () => { paused = true; });
    deckWrap.addEventListener('mouseleave', () => { paused = false; });
    deckWrap.addEventListener('focusin', () => { paused = true; });
    deckWrap.addEventListener('focusout', () => { paused = false; });
    deckWrap.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepDeck(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepDeck(-1);
      }
    });
  }

  if ('IntersectionObserver' in window) {
    const heroSlide = document.getElementById('home');
    if (heroSlide) {
      const obs = new IntersectionObserver((entries) => {
        inView = entries[0] ? entries[0].isIntersecting : true;
      }, { threshold: 0.15 });
      obs.observe(heroSlide);
    }
  }

  if (!prefersReducedMotion) {
    setInterval(() => {
      if (!paused && inView && !document.hidden && window.innerWidth > 768) {
        stepDeck(1);
      }
    }, 3400);
  }
}

