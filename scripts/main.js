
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
  if (!cards.length) {
    dotsContainer.innerHTML = '';
    return;
  }

  dotsContainer.innerHTML = Array.from(cards).map((_, idx) => `
    <button class="carousel-dot ${idx === 0 ? 'active' : ''}" data-index="${idx}" aria-label="Go to slide ${idx + 1}"></button>
  `).join('');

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
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  // 1. Navigation & Mobile Menu (Priority #1: Defensively initialized first so menu NEVER fails)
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

  // 4. Render Industries We Empower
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
    initPageSectionRail();
  } catch (err) {
    console.error('Failed to init scroll animations:', err);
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
    if (!isDragging) {
      targetRotY += 0.35; // continuous smooth auto-rotation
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

/* 2. INDUSTRIES WE EMPOWER (VARIATION 1B: DARK LUXURY EXPANDING ACCORDION) */
function renderIndustries(industries) {
  const container = document.getElementById('industries-container');
  if (!container) return;

  const validIndustries = (industries || []).filter(ind => ind && ind.title);
  if (!validIndustries.length) return;

  container.innerHTML = `
    <div class="luxury-accordion-stage" id="luxury-accordion">
      ${validIndustries.map((ind, idx) => `
        <div class="luxury-panel ${idx === 0 ? 'active' : ''}" data-industry="${ind.category || ind.id || 'all'}" style="--l-accent: ${ind.accentColor || '#FFFFFF'};">
          <div class="luxury-panel-bg" style="background-image: url('${ind.image || 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1200&auto=format&fit=crop'}');"></div>
          <div class="luxury-collapsed-title">${ind.num || '0' + (idx + 1)} / ${ind.badge ? ind.badge.split('&')[0].trim().toUpperCase() : 'INDUSTRY'}</div>
          <div class="luxury-content">
            <span class="luxury-badge">${ind.badge || 'Enterprise'}</span>
            <h2 class="luxury-title">${ind.title || ''}</h2>
            <p class="luxury-desc">${ind.desc || ''}</p>
            <a href="contact.html?industry=${ind.id || ''}" class="luxury-cta">
              <span>Initiate Consultation</span>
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

  const tabsContainer = document.getElementById('services-slide-tabs');
  const prevBtn = document.getElementById('services-prev-btn');
  const nextBtn = document.getElementById('services-next-btn');
  const currSlideEl = document.getElementById('curr-slide-num');
  const totalSlidesEl = document.getElementById('total-slides-num');
  const dotsContainer = document.getElementById('services-carousel-dots');
  const viewport = document.getElementById('services-slider-viewport') || container.parentElement;

  if (totalSlidesEl) {
    totalSlidesEl.textContent = String(services.length).padStart(2, '0');
  }

  // Render Tabs
  if (tabsContainer) {
    tabsContainer.innerHTML = services.map((s, idx) => `
      <button type="button" class="service-tab-btn ${idx === 0 ? 'active' : ''}" data-index="${idx}" role="tab" aria-selected="${idx === 0}">
        <span class="service-tab-num">${String(idx + 1).padStart(2, '0')}</span>
        <span>${s.title.split('&')[0].trim()}</span>
      </button>
    `).join('');
  }

  // Render Single Slides (1 per service, 100% full width)
  container.innerHTML = services.map((s, idx) => `
    <div class="service-single-slide glass-card" data-index="${idx}" role="tabpanel" aria-label="${s.title}">
      <!-- Slide Top Bar -->
      <div class="single-slide-top">
        <div class="single-slide-brand-group">
          <div class="single-slide-icon-wrap">
            ${s.icon}
          </div>
          <div class="single-slide-meta-info">
            <span class="single-slide-division">${s.division || ('Division ' + String(idx + 1).padStart(2, '0'))}</span>
            <div class="single-slide-badges">
              <span class="service-badge">${s.badge}</span>
            </div>
          </div>
        </div>

        <div class="single-slide-timeline-pill">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          <span>Delivery: ${s.timeline || '2 - 4 Weeks'}</span>
        </div>
      </div>

      <!-- Slide Main 2-Column Body -->
      <div class="single-slide-body">
        <!-- Left: Title, Description & Key Capabilities -->
        <div class="single-slide-main-col">
          <h3 class="single-slide-heading">${s.title}</h3>
          <p class="single-slide-paragraph">${s.description}</p>

          <div class="single-slide-features">
            ${(s.capabilities || []).slice(0, 3).map(cap => `
              <div class="single-slide-feature-row">
                <div class="single-slide-feature-icon">
                  ${cap.icon || '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'}
                </div>
                <div class="single-slide-feature-content">
                  <h4>${cap.title}</h4>
                  <p>${cap.desc}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Right: Specifications, Tech Stack, & Actions -->
        <div class="single-slide-side-col">
          <div class="single-slide-spec-item">
            <span class="single-slide-spec-label">Target Profile</span>
            <span class="single-slide-spec-value">${s.bestFor || 'Founders, scale-ups, and operations teams.'}</span>
          </div>

          <div class="single-slide-spec-item">
            <span class="single-slide-spec-label">Core Tech Stack</span>
            <div class="single-slide-tags-box">
              ${(s.tags || []).slice(0, 5).map(t => `<span class="service-tag">${t}</span>`).join('')}
            </div>
          </div>

          <div class="single-slide-spec-item">
            <span class="single-slide-spec-label">Delivery Guarantee</span>
            <span class="single-slide-spec-value single-slide-guarantee">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--accent-success)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
              <span>100% Code &amp; IP Ownership</span>
            </span>
          </div>

          <div class="single-slide-actions">
            <a href="service-detail.html?id=${s.id}" class="btn btn-primary" style="width: 100%; justify-content: center;">
              <span>Explore Architecture &amp; Details</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </a>
            <a href="contact.html?service=${s.id}" class="btn btn-secondary" style="width: 100%; justify-content: center;">
              <span>Inquire About This Division</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  // Setup Dots
  if (dotsContainer) {
    dotsContainer.innerHTML = services.map((_, idx) => `
      <button type="button" class="carousel-dot ${idx === 0 ? 'active' : ''}" data-index="${idx}" aria-label="Go to service slide ${idx + 1}"></button>
    `).join('');
  }

  const tabs = tabsContainer ? tabsContainer.querySelectorAll('.service-tab-btn') : [];
  const dots = dotsContainer ? dotsContainer.querySelectorAll('.carousel-dot') : [];

  let currentSlide = 0;
  const totalSlides = services.length;

  function goToSlide(targetIdx, shouldScrollTabs = false) {
    if (targetIdx < 0) targetIdx = 0;
    if (targetIdx >= totalSlides) targetIdx = totalSlides - 1;
    currentSlide = targetIdx;

    // Slide 100% per slide smoothly
    container.style.transform = `translateX(-${currentSlide * 100}%)`;

    // Update Counter
    if (currSlideEl) {
      currSlideEl.textContent = String(currentSlide + 1).padStart(2, '0');
    }

    // Update Tabs (scroll horizontally inside tabsContainer only, never jump the page vertically)
    tabs.forEach((tab, idx) => {
      const isActive = (idx === currentSlide);
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', isActive);
      if (isActive && shouldScrollTabs && tabsContainer) {
        const tabLeft = tab.offsetLeft;
        const tabWidth = tab.offsetWidth;
        const wrapWidth = tabsContainer.clientWidth;
        if (tabLeft < tabsContainer.scrollLeft || tabLeft + tabWidth > tabsContainer.scrollLeft + wrapWidth) {
          tabsContainer.scrollTo({
            left: Math.max(0, tabLeft - (wrapWidth - tabWidth) / 2),
            behavior: 'smooth'
          });
        }
      }
    });

    // Update Dots
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentSlide);
    });

    // Update Buttons
    if (prevBtn) prevBtn.disabled = (currentSlide === 0);
    if (nextBtn) nextBtn.disabled = (currentSlide === totalSlides - 1);
  }

  if (prevBtn) {
    prevBtn.onclick = () => goToSlide(currentSlide - 1, true);
  }

  if (nextBtn) {
    nextBtn.onclick = () => goToSlide(currentSlide + 1, true);
  }

  // Tab click handlers
  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => goToSlide(idx, true));
  });

  // Dots click handlers
  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => goToSlide(idx, true));
  });

  // Touch Swipe on Viewport
  let touchStartX = 0;
  let touchStartY = 0;
  let hasSwiped = false;

  if (viewport) {
    viewport.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        hasSwiped = false;
      }
    }, { passive: true });

    viewport.addEventListener('touchmove', (e) => {
      if (!touchStartX || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - touchStartX;
      const deltaY = e.touches[0].clientY - touchStartY;
      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 35) {
        hasSwiped = true;
      }
    }, { passive: true });

    viewport.addEventListener('touchend', (e) => {
      if (hasSwiped && e.changedTouches.length === 1) {
        const deltaX = e.changedTouches[0].clientX - touchStartX;
        if (deltaX < -30) {
          goToSlide(currentSlide + 1);
        } else if (deltaX > 30) {
          goToSlide(currentSlide - 1);
        }
      }
      touchStartX = 0;
      touchStartY = 0;
    }, { passive: true });
  }

  // Keyboard navigation
  if (viewport) {
    viewport.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToSlide(currentSlide - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToSlide(currentSlide + 1);
      }
    });
  }

  // Whole-page wheel / trackpad horizontal slide-lock until reaching first or last slide
  const servicesSection = document.getElementById('services') || viewport;
  let lastWheelTime = 0;
  let wheelAccum = 0;
  let wheelResetTimer = null;

  function ensureFullCardVisible() {
    if (!viewport) return;
    const cardRect = viewport.getBoundingClientRect();
    const tabsRect = tabsContainer ? tabsContainer.getBoundingClientRect() : cardRect;
    const dotsRect = dotsContainer ? dotsContainer.getBoundingClientRect() : cardRect;

    const availTop = 86; // Below fixed 74px navbar + breathing room
    const availBottom = window.innerHeight - 14;
    const availHeight = availBottom - availTop;

    const groupTop = Math.min(tabsRect.top, cardRect.top);
    const groupBottom = Math.max(cardRect.bottom, dotsRect.bottom);
    const groupHeight = groupBottom - groupTop;

    // Check if the card (or its tabs) is clipped at top or bottom
    const isClipped = cardRect.top < availTop || cardRect.bottom > availBottom || groupTop < availTop - 8;
    if (!isClipped) return;

    let scrollDelta = 0;
    if (groupHeight <= availHeight) {
      // Center [tabs + card + dots] cleanly inside the visible viewport
      const desiredTop = availTop + Math.round((availHeight - groupHeight) / 2);
      scrollDelta = groupTop - desiredTop;
    } else if (cardRect.height <= availHeight) {
      // If viewport is tight, prioritize showing 100% of the card itself
      const desiredCardTop = availTop + Math.round((availHeight - cardRect.height) / 2);
      scrollDelta = cardRect.top - desiredCardTop;
    } else {
      scrollDelta = cardRect.top - availTop;
    }

    if (Math.abs(scrollDelta) > 6) {
      window.scrollTo({
        top: Math.max(0, window.scrollY + scrollDelta),
        behavior: 'smooth'
      });
    }
  }

  if (servicesSection && viewport) {
    window.addEventListener('wheel', (e) => {
      if (servicesSection.style.display === 'none') return;
      const slideWrapper = document.getElementById('service-slide-wrapper');
      if (slideWrapper && slideWrapper.style.display !== 'none') return;

      const cardRect = viewport.getBoundingClientRect();
      const inFocusZone =
        cardRect.top < window.innerHeight * 0.78 &&
        cardRect.bottom > Math.min(window.innerHeight * 0.25, 220);
      const insideViewport = viewport.contains(e.target);

      if (!inFocusZone && !insideViewport) {
        return;
      }

      const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      const delta = isHorizontal ? e.deltaX : e.deltaY;
      if (delta === 0) return;

      const goingForward = delta > 0;
      const canAdvance = goingForward ? (currentSlide < totalSlides - 1) : (currentSlide > 0);
      if (!canAdvance) {
        wheelAccum = 0;
        return;
      }

      // Stop whole-page vertical scroll while stepping through divisions
      e.preventDefault();

      // Ensure the complete card is framed on screen (never covered by navbar or cut off at bottom)
      if (!isHorizontal) {
        ensureFullCardVisible();
      }

      wheelAccum += delta;
      clearTimeout(wheelResetTimer);
      wheelResetTimer = setTimeout(() => { wheelAccum = 0; }, 220);

      const now = Date.now();
      if (now - lastWheelTime > 320 && Math.abs(wheelAccum) >= 40) {
        goToSlide(currentSlide + (wheelAccum > 0 ? 1 : -1), true);
        wheelAccum = 0;
        lastWheelTime = now;
      }
    }, { passive: false });
  }

  // Initialize first slide
  goToSlide(0);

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
      <button class="btn-back-to-services" onclick="window.closeServiceSlide()" aria-label="Back to all services">
        <span>&larr;</span>
        <span>BACK TO SERVICES</span>
      </button>

      <div class="slide-pager-nav">
        <span class="slide-pager-counter">Service ${currIdx + 1} of ${services.length}</span>
        <button class="slide-pager-btn" onclick="window.openServiceSlide('${prevService.id}')" title="Previous: ${prevService.title}" aria-label="Previous service">
          &larr; Prev
        </button>
        <button class="slide-pager-btn" onclick="window.openServiceSlide('${nextService.id}')" title="Next: ${nextService.title}" aria-label="Next service">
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
            <span>Book Discovery Call &rarr;</span>
          </a>
        </div>
      </div>
    </div>
  `;

  if (gridContainer) gridContainer.style.display = 'none';
  slideWrapper.style.display = 'block';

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
      <a href="services.html" class="btn-back-to-services" aria-label="Back to all services">
        <span>&larr;</span>
        <span>BACK TO SERVICES</span>
      </a>

      <div class="slide-pager-nav">
        <span class="slide-pager-counter">Service ${currIdx + 1} of ${services.length}</span>
        <a href="service-detail.html?id=${prevService.id}" class="slide-pager-btn" title="Previous: ${prevService.title}" aria-label="Previous service">
          &larr; Prev
        </a>
        <a href="service-detail.html?id=${nextService.id}" class="slide-pager-btn" title="Next: ${nextService.title}" aria-label="Next service">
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
            <span>Book Discovery Call &rarr;</span>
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
    container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px;">No projects found in this category.</p>`;
    const dotsContainer = document.getElementById('projects-carousel-dots');
    if (dotsContainer) dotsContainer.innerHTML = '';
    return;
  }

  container.innerHTML = filtered.map(p => {
    const techList = p.techStack || p.tags || [];
    const metricsList = p.metrics || [];
    const summaryText = p.summary || p.description || '';
    const categoryLabel = p.categoryLabel || p.category || 'Case Study';
    const thumbnailImg = p.thumbnail || 'assets/images/project-saas.jpg';

    return `
      <div class="project-card reveal" data-category="${p.category || 'all'}">
        <div class="project-thumb-wrap" onclick="window.openProjectModal('${p.id}')" style="cursor: pointer;" title="Tap to view project details">
          <img src="${thumbnailImg}" alt="${p.title}" loading="lazy">
          <div class="project-overlay">
            <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); window.openProjectModal('${p.id}');">
              <span>View Project Details</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
            ${p.liveUrl ? `
              <a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" onclick="event.stopPropagation();">
                <span>Live Demo</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
            ` : ''}
          </div>
        </div>
        <div class="project-content">
          <div class="project-header-info">
            <span class="project-category-pill">${categoryLabel}</span>
            <button onclick="window.openProjectModal('${p.id}')" style="color:var(--accent-primary); font-size:0.85rem; font-weight:600; display:flex; align-items:center; gap:4px; background:none; border:none; cursor:pointer;" aria-label="View details for ${p.title}">
              Details &rarr;
            </button>
          </div>
          <h3 class="project-title" onclick="window.openProjectModal('${p.id}')" style="cursor: pointer;">${p.title}</h3>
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
    ${renderGroup('Frontend Architecture', '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>', skills.frontend)}
    ${renderGroup('Backend & APIs', '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg>', skills.backend)}
    ${renderGroup('AI, Cloud & DevOps', '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2M15 20v2M9 2v2M9 20v2M2 15h2M2 9h2M20 15h2M20 9h2"/></svg>', skills.aiAndDevops)}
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

  container.innerHTML = faqs.map((f, index) => `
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

  // Accordion toggle click handler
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

  attachMobileCarouselDots('faq-container', 'faq-carousel-dots', '.faq-item');
}

function renderAbout(about) {
  if (!about) return;

  const container = document.getElementById('about-container');
  if (container) {
    container.innerHTML = `
      <div class="about-grid">
        <!-- Profile Column -->
        <div class="about-profile-card reveal">
          <div class="about-profile-header-badge" style="display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 9999px; background: rgba(230, 228, 225, 0.08); color: var(--accent-primary); border: 1px solid rgba(230, 228, 225, 0.25); font-size: 0.78rem; font-weight: 600; letter-spacing: 0.08em; margin-bottom: 18px;">
            <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #10B981; box-shadow: 0 0 8px #10B981;"></span>
            <span>ENTERPRISE SOLUTIONS STUDIO</span>
          </div>
          <h3 class="about-profile-name">QUBITHRS Technology Solutions</h3>
          <p class="about-profile-title">Web · Software · AI · Cybersecurity — Building Intelligent & Secure Digital Solutions.</p>
          
          <div class="about-stats-grid">
            ${about.stats.map(s => `
              <div class="about-stat-item">
                <div class="about-stat-val">${s.value}</div>
                <div class="about-stat-label">${s.label}</div>
              </div>
            `).join('')}
          </div>

          <div class="about-trust-badges">
            ${about.trustHighlights.map(t => `
              <div class="about-trust-item">
                <span class="about-trust-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span>
                <span>${t}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Philosophy & Guarantees Column -->
        <div class="about-content-col reveal">
          <div class="about-quote-box">
            <p class="about-quote-text">"${about.quote}"</p>
          </div>

          <div class="about-bio-card glass-card" style="padding: 28px; border-radius: var(--radius-md);">
            <h4 style="font-size: 1.3rem; margin-bottom: 12px; color: var(--text-primary); font-family: var(--font-heading);">${about.headline}</h4>
            <p style="font-size: 0.98rem; color: var(--text-secondary); line-height: 1.75;">${about.bio}</p>
          </div>

          <div>
            <h4 style="font-size: 1.25rem; margin-bottom: 18px; color: var(--text-primary); font-family: var(--font-heading); display:flex; align-items:center; gap: 10px; flex-wrap: wrap;">
              <span>Core Working Guarantees</span>
              <span style="font-size: 0.8rem; padding: 3px 10px; border-radius: 9999px; background: rgba(16, 185, 129, 0.15); color: var(--accent-success); border: 1px solid rgba(16, 185, 129, 0.3); font-weight:600;">Client Peace of Mind</span>
            </h4>
            <div class="principles-grid" id="principles-container">
              ${about.principles.map(p => `
                <div class="principle-card">
                  <div class="principle-icon-wrapper">${p.icon}</div>
                  <h5 class="principle-title">${p.title}</h5>
                  <p class="principle-desc">${p.desc}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    attachMobileCarouselDots('principles-container', 'principles-carousel-dots', '.principle-card');
  }

  // Render Mission & Vision if container exists
  const mvContainer = document.getElementById('mission-vision-container');
  if (mvContainer && about.mission && about.vision) {
    mvContainer.innerHTML = `
      <div class="mission-vision-grid" id="mission-vision-container-grid">
        <div class="mission-card glass-card reveal">
          <div class="mission-vision-header">
            <div class="mv-icon-badge mv-mission-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
            </div>
            <div>
              <span class="mv-label">OUR PURPOSE</span>
              <h3 class="mv-title">${about.mission.title}</h3>
            </div>
          </div>
          <p class="mv-statement">${about.mission.statement}</p>
          <div class="mv-pillars">
            ${about.mission.pillars.map(p => `
              <div class="mv-pillar-item">
                <span class="pillar-bullet">&bull;</span>
                <div>
                  <h5 class="pillar-title">${p.title}</h5>
                  <p class="pillar-desc">${p.desc}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="vision-card glass-card reveal">
          <div class="mission-vision-header">
            <div class="mv-icon-badge mv-vision-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
            </div>
            <div>
              <span class="mv-label">OUR HORIZON</span>
              <h3 class="mv-title">${about.vision.title}</h3>
            </div>
          </div>
          <p class="mv-statement">${about.vision.statement}</p>
          <div class="mv-pillars">
            ${about.vision.pillars.map(p => `
              <div class="mv-pillar-item">
                <span class="pillar-bullet">&bull;</span>
                <div>
                  <h5 class="pillar-title">${p.title}</h5>
                  <p class="pillar-desc">${p.desc}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    attachMobileCarouselDots('mission-vision-container-grid', 'mission-vision-carousel-dots', '.mission-card, .vision-card');
  }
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
        if (
          (currentPath.includes('services') && cleanHref.includes('services')) ||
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

  // Sticky Navbar on scroll
  window.addEventListener('scroll', () => {
    if (navbar) {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  });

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

  // Modal functions
  const openModal = () => {
    if (!modal) return;
    modal.classList.add('open');
    if (backdrop) backdrop.classList.add('active');
    if (menuBtn) {
      menuBtn.classList.add('open');
      menuBtn.setAttribute('aria-expanded', 'true');
    }
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    if (backdrop) backdrop.classList.remove('active');
    if (menuBtn) {
      menuBtn.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (menuBtn && modal) {
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (modal.classList.contains('open')) {
        closeModal();
      } else {
        openModal();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }

    if (backdrop) {
      backdrop.addEventListener('click', closeModal);
    }

    modal.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeModal();
      }
    });
  }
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
}

/* --------------------------------------------------------------------------
   13. WHOLE-PAGE SECTION PROGRESS RAIL
-------------------------------------------------------------------------- */
function initPageSectionRail() {
  const sections = Array.from(document.querySelectorAll('section[id]'));
  if (sections.length < 3) return;

  const labelMap = {
    home: 'Overview',
    standards: 'Standards',
    technologies: 'Stack',
    services: 'Divisions',
    process: 'Workflow',
    start: 'Start'
  };

  const rail = document.createElement('nav');
  rail.className = 'page-section-rail';
  rail.setAttribute('aria-label', 'Page sections');
  rail.innerHTML = sections.map((sec, idx) => {
    const id = sec.id;
    const label = labelMap[id] || id.charAt(0).toUpperCase() + id.slice(1);
    return `<button type="button" class="rail-item ${idx === 0 ? 'active' : ''}" data-target="${id}" aria-label="Jump to ${label}">
      <span class="rail-label">${label}</span>
      <span class="rail-pip"></span>
    </button>`;
  }).join('');

  document.body.appendChild(rail);

  const items = rail.querySelectorAll('.rail-item');
  items.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.getAttribute('data-target'));
      if (target) {
        const y = target.getBoundingClientRect().top + window.scrollY - 84;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    });
  });

  const updateRail = () => {
    const scrollMid = window.scrollY + window.innerHeight * 0.35;
    let activeId = sections[0].id;
    sections.forEach(sec => {
      if (sec.offsetTop <= scrollMid) {
        activeId = sec.id;
      }
    });
    items.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-target') === activeId);
    });
  };

  window.addEventListener('scroll', updateRail, { passive: true });
  updateRail();
}
