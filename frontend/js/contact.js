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

    // Picture challenge: "sari cars chuno" ya "sari cats chuno"
    let challenge = null;
    const shuffle = (a) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((p) => p[1]);
    // Free-licence photos, Wikimedia Commons se linked
    const wiki = (name) =>
      `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(name)}?width=330`;
    const SETS = {
      cars: [
        '2024 Toyota Corolla LE.jpg', '2019 Toyota Corolla (facelift), front 3.24.23.jpg',
        '2017 Toyota Corolla LE front 5.6.18.jpg', 'Toyota Corolla E70 4 door sedan.jpg'
      ].map(wiki),
      cats: [
        'Felis catus-cat on snow.jpg', 'Cat November 2010-1a.jpg',
        'Cat03.jpg', 'Surprised young cat.JPG'
      ].map(wiki)
    };

    // "Privacy - Terms" ko asli links banao
    const small = document.querySelector('.ct-captcha-small');
    if (small) small.innerHTML = '<a href="privacy.html" target="_blank">Privacy</a> - <a href="terms.html" target="_blank">Terms</a>';

    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') removeChallenge(); });

    function popupDone() {
      const note = document.createElement('div');
      note.className = 'ct-done';
      note.setAttribute('role', 'status');
      note.textContent = '✓ Verified. You can send your message now.';
      document.body.appendChild(note);
      setTimeout(() => note.remove(), 2200);
    }

    function removeChallenge() {
      window.speechSynthesis?.cancel();
      if (challenge) challenge.remove();
      challenge = null;
    }

    // Galat (distractor) photos: yeh bhi Wikimedia Commons se
    const SCENES = [
      'Sunflower macro wide.jpg', 'African Bush Elephant.jpg',
      'Sperling Weibchen-20201025-RM-163340.jpg', 'Sunflower Dreams - Flickr - Don Komarechka.jpg',
      'African boy transporting fodder by bicycle edit.jpg', '99 - Machu Picchu - Juin 2009.jpg',
      '360 degrees fogbow.jpg'
    ].map(wiki);

    // Har cheez ka Wikidata ID: Commons ki wahi photos aati hain jin par yeh tag laga hai
    const TOPICS = {
      car: 'Q1420', cat: 'Q146', dog: 'Q144', bus: 'Q5638', bicycle: 'Q11442',
      horse: 'Q726', elephant: 'Q7378', flower: 'Q506', boat: 'Q35872', train: 'Q870'
    };

    // Random photos live laata hai, isliye har baar nayi
    async function fetchPhotos(topic) {
      const params = new URLSearchParams({
        action: 'query', format: 'json', origin: '*', generator: 'search',
        gsrsearch: `haswbstatement:P180=${TOPICS[topic]} filemime:image/jpeg`,
        gsrnamespace: '6', gsrlimit: '12', gsrsort: 'random',
        prop: 'imageinfo', iiprop: 'url', iiurlwidth: '330'
      });
      const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`,
        { signal: AbortSignal.timeout(6000) });
      const data = await res.json();
      return Object.values(data.query.pages).map((p) => p.imageinfo[0].thumburl);
    }

    let round = 0;
    async function buildTiles() {
      const names = shuffle(Object.keys(TOPICS));
      const count = 3 + Math.floor(Math.random() * 2);
      try {
        const [kind, ...others] = names.slice(0, 10 - count);
        const [good, ...rest] = await Promise.all([kind, ...others].map(fetchPhotos));
        const bad = rest.map((list) => list[0]);
        if (good.length < count || bad.some((src) => !src)) throw new Error('not enough photos');
        return { kind, tiles: shuffle([
          ...good.slice(0, count).map((src) => ({ src, good: true })),
          ...bad.map((src) => ({ src, good: false }))
        ]) };
      } catch (err) {
        // API na chale to purana car / cat set
        const kind = Math.random() < 0.5 ? 'car' : 'cat';
        return { kind, tiles: shuffle([
          ...shuffle(SETS[`${kind}s`]).slice(0, count).map((src) => ({ src, good: true })),
          ...shuffle(SCENES).slice(0, 9 - count).map((src) => ({ src, good: false }))
        ]) };
      }
    }

    async function showChallenge(onPass, wrong) {
      removeChallenge();
      const mine = ++round;
      challenge = document.createElement('div');
      challenge.className = 'ct-overlay';
      challenge.innerHTML = '<div class="ct-done" role="status">Loading images...</div>';
      document.body.appendChild(challenge);
      const { kind, tiles } = await buildTiles();
      if (mine !== round || !challenge) return; // band kar diya ya naya maanga
      challenge.remove();
      challenge = document.createElement('div');
      challenge.className = 'ct-overlay';
      challenge.innerHTML =
        '<div class="ct-challenge" role="dialog" aria-modal="true" aria-label="Verification">' +
        '<button type="button" class="ct-close" aria-label="Close">✕</button>' +
        `<div class="ct-challenge-head">Select all images with a<strong>${kind}</strong>` +
        'Click verify once you have selected them all.</div>' +
        '<div class="ct-challenge-grid">' +
        tiles.map((t, i) =>
          `<button type="button" class="ct-tile" aria-pressed="false" aria-label="Image ${i + 1}" data-i="${i}">` +
          `<img src="${t.src}" alt=""></button>`).join('') +
        '</div>' +
        '<div class="ct-audio" hidden><p>Press Play, then type the 5 numbers you hear.</p>' +
        '<button type="button" class="ct-play">▶ Play</button>' +
        '<input type="text" class="ct-code" inputmode="numeric" maxlength="5" autocomplete="off" aria-label="Numbers you heard"></div>' +
        (wrong ? '<p class="ct-challenge-msg" role="alert">Please try again.</p>' : '') +
        '<div class="ct-challenge-foot">' +
        '<button type="button" class="ct-icon" data-act="reload" aria-label="New images" title="New images">⟳</button>' +
        '<button type="button" class="ct-icon" data-act="audio" aria-label="Hear instruction" title="Hear instruction">🎧</button>' +
        '<button type="button" class="ct-icon" data-act="info" aria-label="Help" title="Help">ⓘ</button>' +
        '<button type="button" class="ct-challenge-verify">VERIFY</button></div>' +
        '<a class="ct-credit" href="https://commons.wikimedia.org" target="_blank" rel="noopener">Photos: Wikimedia Commons</a></div>';
      challenge.querySelectorAll('img').forEach((img) => img.addEventListener('error', () => {
        img.closest('.ct-challenge').querySelector('.ct-challenge-head')
          .append(' An image did not load. Press ⟳ for new images.');
      }, { once: true }));
      document.body.appendChild(challenge);
      challenge.querySelector('.ct-close').focus();

      let code = '';
      const audioBox = challenge.querySelector('.ct-audio');
      const speak = () => {
        speechSynthesis.cancel();
        const voice = new SpeechSynthesisUtterance(code.split('').join(', '));
        voice.lang = 'en-US';
        voice.rate = 0.7;
        speechSynthesis.speak(voice);
      };
      const verify = () => {
        const ok = code
          ? audioBox.querySelector('.ct-code').value.trim() === code
          : [...challenge.querySelectorAll('.ct-tile')]
              .every((b) => (b.getAttribute('aria-pressed') === 'true') === tiles[b.dataset.i].good);
        if (ok) { removeChallenge(); onPass(); } else { showChallenge(onPass, true); }
      };
      audioBox.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.target.matches('.ct-code')) { e.preventDefault(); verify(); }
      });
      challenge.addEventListener('click', (e) => {
        if (e.target === challenge || e.target.closest('.ct-close')) return removeChallenge();
        const tile = e.target.closest('.ct-tile');
        if (tile) {
          tile.setAttribute('aria-pressed', tile.getAttribute('aria-pressed') !== 'true');
          return;
        }
        if (e.target.closest('.ct-play')) return speak();
        const act = e.target.closest('.ct-icon')?.dataset.act;
        if (act === 'reload') return showChallenge(onPass);
        if (act === 'audio') {
          if (!window.speechSynthesis) {
            audioBox.hidden = false;
            audioBox.textContent = 'Audio is not supported in this browser. Please use the images.';
            return;
          }
          code = String(Math.floor(10000 + Math.random() * 90000));
          challenge.querySelector('.ct-challenge-grid').hidden = true;
          challenge.querySelector('.ct-challenge-head').innerHTML = 'Audio challenge<strong>Listen</strong>Press ⟳ to go back to images.';
          audioBox.hidden = false;
          return speak();
        }
        if (act === 'info') {
          const head = challenge.querySelector('.ct-challenge-head');
          const help = head.querySelector('.ct-help');
          if (help) return help.remove();
          head.insertAdjacentHTML('beforeend', '<span class="ct-help"><br>Images: tap each match, then Verify. ⟳ gives new ones, 🎧 gives numbers to hear.</span>');
          return;
        }
        if (e.target.closest('.ct-challenge-verify')) verify();
      });
    }

    function resetCaptcha() {
      removeChallenge();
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

        showChallenge(() => {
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
            popupDone();
          }, 700);
        });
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
