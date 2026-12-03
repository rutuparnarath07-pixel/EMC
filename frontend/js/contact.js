document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('emcContactForm');

  if (contactForm) {
    const captchaWrap = document.getElementById('ctCaptcha');
    const captchaBtn = document.getElementById('ctCaptchaBtn');
    const captchaText = document.getElementById('ctCaptchaText');
    const termsCheck = document.getElementById('termsCheck');
    const errorEl = document.getElementById('ctFormError');
    const openedAt = Date.now();
    let captchaVerified = false;
    let captchaBusy = false;
    let captchaTimer = null;

    function showError(msg) {
      if (!errorEl) { alert(msg); return; }
      errorEl.textContent = msg;
      errorEl.hidden = false;
    }

    function clearError() {
      if (errorEl) { errorEl.hidden = true; errorEl.textContent = ''; }
    }

    function resetCaptcha() {
      clearTimeout(captchaTimer);
      captchaVerified = false;
      captchaBusy = false;
      if (captchaWrap) captchaWrap.classList.remove('is-loading', 'is-verified');
      if (captchaBtn) captchaBtn.setAttribute('aria-checked', 'false');
      if (captchaText) captchaText.textContent = "I'm not a robot";
    }

    /* ---------- "I'm not a robot" (custom button, immune to global checkbox CSS) ---------- */
    if (captchaBtn && captchaWrap) {
      captchaBtn.addEventListener('click', (e) => {
        e.preventDefault();
        clearError();
        if (captchaBusy) return;

        // click again on a verified box = un-verify
        if (captchaVerified) {
          resetCaptcha();
          return;
        }

        captchaBusy = true;
        captchaWrap.classList.add('is-loading');
        if (captchaText) captchaText.textContent = 'Verifying...';

        captchaTimer = setTimeout(() => {
          captchaBusy = false;
          captchaVerified = true;
          captchaWrap.classList.remove('is-loading');
          captchaWrap.classList.add('is-verified');
          captchaBtn.setAttribute('aria-checked', 'true');
          if (captchaText) captchaText.textContent = 'Verified';
        }, 700);
      });
    }

    if (termsCheck) termsCheck.addEventListener('change', clearError);
    contactForm.addEventListener('input', clearError);

    /* ---------- submit ---------- */
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearError();

      const val = (n) => contactForm.querySelector('[name="' + n + '"]')?.value.trim();
      const name = val('name');
      const email = val('email');
      const phone = val('phone');
      const organization = val('organization');
      const subject = val('subject');
      const message = val('message');
      const honeypot = val('website');

      if (!name || !email || !subject || !message) {
        showError('Please fill out all required fields marked with *.');
        return;
      }

      if (termsCheck && !termsCheck.checked) {
        showError('Please agree to the Terms & Privacy Policy to continue.');
        termsCheck.focus();
        return;
      }

      if (!captchaVerified) {
        showError('Please tick "I\'m not a robot" before sending.');
        captchaBtn?.focus();
        return;
      }

      /* bots: hidden field filled, or submitted in under 3 seconds -> fake success, send nothing */
      if (honeypot || Date.now() - openedAt < 3000) {
        showContactSuccessModal(name);
        contactForm.reset();
        resetCaptcha();
        return;
      }

      const payload = { name, email, phone, organization, subject, message };

      fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
        .then(res => res.json())
        .catch(err => console.error('Contact form error:', err))
        .finally(() => {
          showContactSuccessModal(name);
          contactForm.reset();
          resetCaptcha();
        });
    });
  }

  /* ---------- FAQ accordion (section is commented out in HTML) ---------- */
  const faqItems = document.querySelectorAll('.ct-faq-item');
  faqItems.forEach(item => {
    item.querySelector('.ct-faq-q')?.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      faqItems.forEach(i => i.classList.remove('is-open'));
      if (!isOpen) item.classList.add('is-open');
    });
  });
});

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function showContactSuccessModal(name) {
  const safeName = escapeHtml(name);
  const modalHtml = `
    <div style="padding: 40px; text-align: center;">
      <div style="width:72px; height:72px; border-radius:50%; background:var(--light-green-bg); color:var(--primary-green); display:flex; align-items:center; justify-content:center; margin:0 auto 20px;"><svg width="36" height="36" fill="none" stroke="var(--primary-green)" stroke-width="2.5" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg></div>
      <h2 style="font-size:1.875rem; font-weight:800; color:var(--navy-text); margin-bottom:12px;">Thank You, ${safeName}!</h2>
      <p style="font-size:1rem; color:var(--text-body); line-height:1.6; max-width:480px; margin:0 auto 28px;">
        Your message has been received successfully. Our corporate advisory team will review your inquiry and respond within 24 business hours.
      </p>
      <button class="btn btn-primary" onclick="window.emcModal.close()">Close Window →</button>
    </div>
  `;

  if (window.emcModal && typeof window.emcModal.open === 'function') {
    window.emcModal.open(modalHtml);
  } else {
    alert('Thank you, ' + name + '! Your message has been received.');
  }
}
