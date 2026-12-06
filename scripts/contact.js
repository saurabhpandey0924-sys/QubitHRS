/**
 * QUBITHRS TECHNOLOGY SOLUTIONS - Contact Form & Toast Notifications
 */

(function () {
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const serviceSelect = document.getElementById('contact-service-type');
    const phoneInput = document.getElementById('contact-phone');
    const timelineSelect = document.getElementById('contact-timeline');
    const messageInput = document.getElementById('contact-message');
    const submitBtn = document.getElementById('contact-submit-btn');

    // Populate service select options from PORTFOLIO_DATA if empty
    const data = window.PORTFOLIO_DATA;
    if (serviceSelect && data && Array.isArray(data.services) && serviceSelect.options.length <= 1) {
      data.services.forEach((s) => {
        const opt = document.createElement('option');
        opt.value = s.id;
        opt.textContent = s.title;
        serviceSelect.appendChild(opt);
      });
    }

    // Prefill from ?industry= or ?service= query params
    const urlParams = new URLSearchParams(window.location.search);
    const industryParam = urlParams.get('industry');
    const serviceParam = urlParams.get('service');

    if (serviceParam && serviceSelect) {
      const matchingOption = Array.from(serviceSelect.options).find((o) => o.value === serviceParam);
      if (matchingOption) {
        serviceSelect.value = serviceParam;
      }
      if (messageInput && !messageInput.value) {
        const serviceTitle = matchingOption ? matchingOption.textContent : serviceParam;
        messageInput.value = `We would like to discuss a project under ${serviceTitle}.`;
      }
    }

    if (industryParam && messageInput && !messageInput.value) {
      const industryNames = {
        retail: 'Retail & Omnichannel',
        healthcare: 'Health & MedTech',
        education: 'Education & EdTech',
        hospitality: 'Food & Hospitality',
        manufacturing: 'Industrial & Manufacturing',
        fintech: 'FinTech & Banking',
        ecommerce: 'E-Commerce & D2C',
        saas: 'SaaS & B2B Cloud'
      };
      const indName = industryNames[industryParam] || industryParam;
      messageInput.value = `We are exploring a custom software solution for the ${indName} sector.`;
    }

    form.addEventListener('submit', async function (e) {
      e.preventDefault();

      const payload = {
        name: nameInput ? nameInput.value.trim() : '',
        email: emailInput ? emailInput.value.trim() : '',
        phone: phoneInput ? phoneInput.value.trim() : '',
        timeline: timelineSelect ? timelineSelect.value : '',
        service: serviceSelect ? serviceSelect.value : '',
        message: messageInput ? messageInput.value.trim() : ''
      };

      if (!payload.name || !payload.email || !payload.message) {
        showToast('Please fill out all required fields.', 'error');
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(payload.email)) {
        showToast('Please enter a valid email address.', 'error');
        return;
      }

      const originalHtml = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Sending inquiry...</span>';
      }

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const result = await res.json().catch(() => ({}));

        if (!res.ok || !result.ok) {
          throw new Error(result.error || 'Unable to send inquiry right now.');
        }

        showToast(`Inquiry received (${result.id}). We will reply within 24 hours.`, 'success');
        form.reset();
      } catch (err) {
        showToast(err.message || 'Unable to send inquiry. Please email qubithrs@gmail.com.', 'error');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalHtml;
        }
      }
    });
  }

  function showToast(message, type = 'success') {
    let toast = document.getElementById('site-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'site-toast';
      document.body.appendChild(toast);
    }

    const isSuccess = type === 'success';
    toast.style.cssText = `
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: ${isSuccess ? '#13141D' : '#2A1215'};
      color: #F4F4F6;
      border: 1px solid ${isSuccess ? 'rgba(52, 211, 153, 0.45)' : 'rgba(248, 113, 113, 0.45)'};
      border-radius: 12px;
      padding: 14px 20px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
      font-size: 0.92rem;
      font-weight: 500;
      z-index: 9999;
      max-width: 400px;
      display: flex;
      align-items: center;
      gap: 10px;
      transform: translateY(24px);
      opacity: 0;
      transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s cubic-bezier(0.16, 1, 0.3, 1);
    `;

    const icon = isSuccess
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#34D399" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F87171" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>';

    toast.innerHTML = `${icon}<span class="toast-msg"></span>`;
    toast.querySelector('.toast-msg').textContent = message;

    requestAnimationFrame(() => {
      toast.style.transform = 'translateY(0)';
      toast.style.opacity = '1';
    });

    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(() => {
      toast.style.transform = 'translateY(24px)';
      toast.style.opacity = '0';
    }, 4500);
  }

  window.showToast = showToast;
  document.addEventListener('DOMContentLoaded', initContactForm);
})();
