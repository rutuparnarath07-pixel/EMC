document.addEventListener('DOMContentLoaded', () => {
  // Har init alag try/catch me: ek fail ho to baaki (khaas kar hero slider) na ruke
  [
    initHeroSlider,
    initScrollProgressBar,
    initScrollRevealAnimations,
    initMetricCounters,
    initVisitorCounter,
    initWorldMap,
    initScrollDrivenExpertiseMorph
  ].forEach((fn) => {
    try { fn(); } catch (err) { console.error('[EMC] ' + fn.name + ' failed:', err); }
  });
});

function initWorldMap() {
  const wrap = document.getElementById('worldMapWrapper');
  if (!wrap) return;

  const routes = wrap.querySelectorAll('.wm-route');
  const hoverables = wrap.querySelectorAll('.wm-node, .wm-chip, .wm-dots-india');
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) {
    wrap.querySelectorAll('.wm-plane').forEach(plane => {
      const motion = plane.querySelector('animateMotion');
      const href = motion && motion.querySelector('mpath') && motion.querySelector('mpath').getAttribute('href');
      const path = href ? wrap.querySelector(href) : null;
      if (path && path.getPointAtLength) {
        const len = path.getTotalLength();
        const pt = path.getPointAtLength(len * 0.5);
        const pt2 = path.getPointAtLength(len * 0.52);
        const ang = Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * 180 / Math.PI;
        plane.setAttribute('transform', `translate(${pt.x} ${pt.y}) rotate(${ang})`);
      }
      if (motion) motion.remove();
    });
  }

  function setActive(key) {
    wrap.classList.add('has-focus');
    wrap.querySelectorAll('[data-node]').forEach(el => {
      el.classList.toggle('is-active', el.getAttribute('data-node') === key);
    });

    if (key === 'bhubaneswar' || key === 'india') routes.forEach(r => r.classList.add('is-active'));
  }

  function clearActive() {
    wrap.classList.remove('has-focus');
    wrap.querySelectorAll('.is-active').forEach(el => el.classList.remove('is-active'));
  }

  // One bubble shows the location name under the mouse or finger
  const svg = wrap.querySelector('.world-map-svg');
  const nodes = [...wrap.querySelectorAll('.wm-node')];
  const tip = document.createElement('div');
  tip.className = 'wm-tip';
  tip.hidden = true;
  wrap.appendChild(tip);

  // Dots are tiny, so pick the closest one; fingers get a little more room than a mouse
  function nearest(e) {
    let best = null, bestDist = e.pointerType === 'mouse' ? 10 : 14;
    nodes.forEach(node => {
      const r = node.querySelector('.wm-core').getBoundingClientRect();
      const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      if (d < bestDist) { best = node; bestDist = d; }
    });
    return best;
  }

  function show(node) {
    clearActive();
    tip.hidden = !node;
    if (!node) return;
    setActive(node.getAttribute('data-node'));
    tip.textContent = node.getAttribute('aria-label');
    const dot = node.querySelector('.wm-core').getBoundingClientRect();
    const box = wrap.getBoundingClientRect();
    const half = tip.offsetWidth / 2;
    const x = dot.left + dot.width / 2 - box.left;
    tip.style.left = Math.min(Math.max(x, half), box.width - half) + 'px';
    tip.style.top = (dot.top - box.top) + 'px';
  }

  // Places without a dot: show the name of the country under the pointer
  function inRing(x, y, r) {
    let inside = false;
    for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) {
      if ((r[i + 1] > y) !== (r[j + 1] > y) &&
          x < (r[j] - r[i]) * (y - r[i + 1]) / (r[j + 1] - r[i + 1]) + r[i]) inside = !inside;
    }
    return inside;
  }

  function pick(e) {
    const node = nearest(e);
    show(node);
    if (node) return;
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    // India is first in the list, so its boundary wins wherever outlines overlap
    const hit = (window.WM_COUNTRIES || []).find(c => c[1].some(r => inRing(pt.x, pt.y, r)));
    if (!hit) return;
    const box = wrap.getBoundingClientRect();
    tip.textContent = hit[0];
    tip.hidden = false;
    const half = tip.offsetWidth / 2;
    tip.style.left = Math.min(Math.max(e.clientX - box.left, half), box.width - half) + 'px';
    tip.style.top = (e.clientY - box.top) + 'px';
  }

  function hide() { show(null); }
  svg.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') pick(e); });
  svg.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hide(); });
  document.addEventListener('click', e => { if (svg.contains(e.target)) pick(e); else hide(); }, true);
  nodes.forEach(node => {
    node.addEventListener('focus', () => show(node));
    node.addEventListener('blur', () => show(null));
  });
}

function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.slider-dot');
  const prevBtn = document.querySelector('.hero-slider-prev');
  const nextBtn = document.querySelector('.hero-slider-next');

  if (slides.length === 0) return;

  let currentSlide = 0;
  let slideInterval = null;
  const slideDuration = 4500;

  function goToSlide(index) {
    slides.forEach((slide, i) => slide.classList.toggle('active', i === index));
    dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
    currentSlide = index;
  }

  function nextSlide() {
    goToSlide((currentSlide + 1) % slides.length);
  }

  function prevSlide() {
    goToSlide((currentSlide - 1 + slides.length) % slides.length);
  }

  function startAutoPlay() {
    if (!slideInterval) {
      slideInterval = setInterval(nextSlide, slideDuration);
    }
  }

  function stopAutoPlay() {
    if (slideInterval) {
      clearInterval(slideInterval);
      slideInterval = null;
    }
  }

  // Manual click ke baad timer restart (taaki turant dobara slide na badle)
  function restartAutoPlay() {
    stopAutoPlay();
    startAutoPlay();
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', (e) => {
      const slideIndex = parseInt(e.currentTarget.getAttribute('data-slide'), 10);
      if (!isNaN(slideIndex)) goToSlide(slideIndex);
      restartAutoPlay();
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => { prevSlide(); restartAutoPlay(); });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => { nextSlide(); restartAutoPlay(); });
  }

  // NOTE: Pehle mouse hero par aate hi autoplay ruk jata tha (aur touch devices par
  // wapas start hi nahi hota tha). Ab hover par nahi rukta - hamesha auto scroll chalta hai.
  // Sirf tab band rahe (background tab) to pause, wapas aane par resume.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAutoPlay(); else startAutoPlay();
  });

  goToSlide(0);
  startAutoPlay();
}

async function initVisitorCounter() {
  const counterDisplays = document.querySelectorAll('#visitorCounterDisplay');
  if (counterDisplays.length === 0) return;

  let formatted = '57,901';

  try {
    const res = await fetch('/api/visitor-counter');
    if (res.ok) {
      const data = await res.json();
      if (data.formatted) {
        formatted = data.formatted;
      }
    } else {
      formatted = getFallbackCounter();
    }
  } catch (e) {
    formatted = getFallbackCounter();
  }

  counterDisplays.forEach(el => {
    el.textContent = formatted;
  });
}

function getFallbackCounter() {
  let count = parseInt(localStorage.getItem('emc_visitor_count') || '57896');
  count += 5;
  localStorage.setItem('emc_visitor_count', count.toString());
  return count.toLocaleString('en-US');
}

function initScrollProgressBar() {
  let progressBar = document.querySelector('.scroll-progress-bar');
  if (!progressBar) {
    progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress-bar';
    document.body.appendChild(progressBar);
  }

  window.addEventListener('scroll', () => {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = `${scrolled}%`;
  });
}

function initScrollRevealAnimations() {
  const selectors = [
    '.service-card',
    '.project-card',
    '.insight-card',
    '.team-card',
    '.advisor-card',
    '.adv-card',
    '.tm-card',
    '.stat-item',
    '.advantage-card',
    '.value-card',
    '.capability-item',
    '.faq-item',
    '.page-hero-grid',
    '.adv-hero-grid',
    '.tm-hero-grid',
    '.ceo-grid',
    '.cta-banner'
  ];

  selectors.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, index) => {
      if (!el.classList.contains('reveal-on-scroll')) {
        el.classList.add('reveal-on-scroll');
        // Apply stagger delay based on index in group
        const delayClass = `stagger-delay-${(index % 4) + 1}`;
        el.classList.add(delayClass);
      }
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));
}

function initMetricCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (statNumbers.length === 0) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  statNumbers.forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const text = el.innerText.trim();
  const match = text.match(/^([^\d]*)([\d,]+)(\+?.*)$/);
  if (!match) return;

  const prefix = match[1];
  const targetNum = parseInt(match[2].replace(/,/g, ''));
  const suffix = match[3];

  let current = 0;
  const duration = 1600;
  const stepTime = 30;
  const steps = duration / stepTime;
  const increment = targetNum / steps;

  const timer = setInterval(() => {
    current += increment;
    if (current >= targetNum) {
      el.innerText = `${prefix}${targetNum.toLocaleString()}${suffix}`;
      clearInterval(timer);
    } else {
      el.innerText = `${prefix}${Math.floor(current).toLocaleString()}${suffix}`;
    }
  }, stepTime);
}

window.setActiveSector = function (index) {
  const cards = document.querySelectorAll('.expertise-card-morph');
  const dots = document.querySelectorAll('.morph-dot');
  const fill = document.getElementById('morphProgressFill');
  const track = document.getElementById('expertiseScrollTrack');
  const totalSectors = cards.length || 7;

  cards.forEach((card, i) => {
    if (i === index) {
      card.classList.add('active');
      card.style.setProperty('--card-flex', '4.2');
    } else {
      card.classList.remove('active');
      card.style.setProperty('--card-flex', '1.0');
    }
  });

  dots.forEach((dot, i) => {
    if (i === index) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  });

  if (fill) {
    fill.style.width = `${((index + 1) / totalSectors) * 100}%`;
  }

  if (window.innerWidth > 991 && track) {
    const headerOffset = 76;
    const trackTopDoc = window.scrollY + track.getBoundingClientRect().top - headerOffset;
    const trackHeight = track.offsetHeight;
    const viewportHeight = window.innerHeight - headerOffset;
    const maxScroll = trackHeight - viewportHeight;
    const targetScroll = trackTopDoc + (index / (totalSectors - 1)) * maxScroll + 10;
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  }
};

function initScrollDrivenExpertiseMorph() {
  const track = document.getElementById('expertiseScrollTrack');
  const stickySec = document.getElementById('stickyExpertiseSection');
  const cards = document.querySelectorAll('.expertise-card-morph');
  const dots = document.querySelectorAll('.morph-dot');
  const fill = document.getElementById('morphProgressFill');

  if (!track || !stickySec || cards.length === 0) return;

  const totalSectors = cards.length; // 7
  let targetProgress = 0;
  let currentProgress = 0;

  function calculateTargetProgress() {
    if (window.innerWidth <= 991) return 0;

    const headerOffset = 76;
    const trackRect = track.getBoundingClientRect();
    const trackTopRelativeToViewport = trackRect.top - headerOffset;
    const trackHeight = trackRect.height;
    const viewportHeight = window.innerHeight - headerOffset;
    const maxScroll = trackHeight - viewportHeight;

    if (maxScroll <= 0) return 0;

    let progress = -trackTopRelativeToViewport / maxScroll;
    return Math.max(0, Math.min(1, progress));
  }

  function renderMorphState(p) {
    const rawIndex = p * (totalSectors - 1);
    const activeIndex = Math.round(rawIndex);

    cards.forEach((card, i) => {
      const dist = Math.abs(rawIndex - i);
      const weight = Math.max(0, 1 - dist);
      const flexVal = (1 + 3.2 * weight).toFixed(3);
      card.style.setProperty('--card-flex', flexVal);

      if (i === activeIndex) {
        card.classList.add('active');
      } else {
        card.classList.remove('active');
      }
    });

    dots.forEach((dot, i) => {
      if (i === activeIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });

    if (fill) {
      fill.style.width = `${((activeIndex + 1) / totalSectors) * 100}%`;
    }
  }

  function smoothRenderLoop() {
    if (window.innerWidth > 991) {
      currentProgress += (targetProgress - currentProgress) * 0.07;

      if (Math.abs(targetProgress - currentProgress) > 0.0001) {
        renderMorphState(currentProgress);
      } else {
        renderMorphState(targetProgress);
      }
    }

    requestAnimationFrame(smoothRenderLoop);
  }

  function onScroll() {
    targetProgress = calculateTargetProgress();
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  targetProgress = calculateTargetProgress();
  currentProgress = targetProgress;
  renderMorphState(currentProgress);
  smoothRenderLoop();
}
// India inset map: state name under the mouse or finger
(function () {
  const tip = document.createElement('div');
  tip.className = 'wm-tip wm-tip-state';
  tip.hidden = true;
  function show(e) {
    const state = e.target.closest && e.target.closest('.india-map-svg [data-state]');
    tip.hidden = !state;
    if (!state) return;
    if (!tip.isConnected) document.body.appendChild(tip);
    tip.textContent = state.getAttribute('data-state');
    const half = tip.offsetWidth / 2;
    tip.style.left = Math.min(Math.max(e.clientX, half), window.innerWidth - half) + 'px';
    tip.style.top = e.clientY + 'px';
  }
  document.addEventListener('pointermove', show);
  document.addEventListener('click', show);
  window.addEventListener('scroll', () => { tip.hidden = true; }, { passive: true });
})();
