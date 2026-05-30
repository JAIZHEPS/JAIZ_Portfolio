/* =============================================
   Jaissy V — Portfolio Script
   script.js
   ============================================= */

/* ─────────────────────────────────
   EMAIL JS CONFIG
   ───────────────────────────────── */
const EMAILJS_PUBLIC_KEY  = 'R_Hp9yyLyLZJUA50j';
const EMAILJS_SERVICE_ID  = 'service_wiv6otw';
const EMAILJS_TEMPLATE_ID = 'template_iaionnl';

document.addEventListener('DOMContentLoaded', () => {
  initEmailJS();
  initCursor();
  initScrollUI();
  initReveal();
  initMobileMenu();
  initScrollTop();
  initStatsCounter();
  initSkillMarquees();
  initHeroTilt();
  initCardTilt();
  initContactForm();
});

/* ─── INIT EmailJS ─── */
function initEmailJS() {
  try {
    if (typeof emailjs !== 'undefined') {
      emailjs.init(EMAILJS_PUBLIC_KEY);
    }
  } catch (e) {
    console.warn('EmailJS init:', e);
  }
}

/* ─── CURSOR — site-wide, smooth, accurate ─── */
function initCursor() {
  const cur  = document.getElementById('cursor');
  const curf = document.getElementById('cursorF');
  if (!cur || !curf) return;

  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (!finePointer) {
    cur.remove();
    curf.remove();
    return;
  }

  document.documentElement.classList.add('has-custom-cursor');

  const INTERACTIVE_SEL = [
    'a', 'button', 'input', 'textarea', 'select', 'label',
    '.btn-p', '.btn-g', '.tpill', '.softpill', '.trait',
    '.ccard', '.pcard', '.pcard-blank', '.pfeat', '.acard', '.acard2',
    '.sbox', '.clink', '.plink', '.hchip', '.clink-btn',
    '.edu-card', '.expcard', '.totop', '.ham', '.close-m',
    '.nav-links a', '.mmenu a', '.footsoc a', '.sk-marquee',
    '.finp', '.trait', '.ctack'
  ].join(', ');

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let dotX = targetX;
  let dotY = targetY;
  let ringX = targetX;
  let ringY = targetY;
  let visible = false;
  let hovering = false;
  let lastFrame = performance.now();

  const DOT_LERP  = 0.92;
  const RING_LERP = 0.22;
  const MAX_DT    = 32;

  function lerp(current, target, factor) {
    return current + (target - current) * factor;
  }

  function setPos(el, x, y) {
    el.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0) translate(-50%, -50%)`;
  }

  function setHoverState(active) {
    if (active === hovering) return;
    hovering = active;
    cur.classList.toggle('cursor-hover', active);
    curf.classList.toggle('cursor-hover', active);
  }

  function setVisible(show) {
    if (show === visible) return;
    visible = show;
    cur.classList.toggle('cursor-hidden', !show);
    curf.classList.toggle('cursor-hidden', !show);
  }

  function onPointerMove(e) {
    if (e.pointerType === 'touch') return;
    targetX = e.clientX;
    targetY = e.clientY;
    setVisible(true);
    setHoverState(!!e.target.closest(INTERACTIVE_SEL));
  }

  /* Track pointer everywhere (including overlays & full page height) */
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerdown', onPointerMove, { passive: true });

  document.addEventListener('mouseout', (e) => {
    const to = e.relatedTarget;
    if (!to || !document.documentElement.contains(to)) {
      setVisible(false);
    }
  });

  window.addEventListener('blur', () => setVisible(false));

  function tick(now) {
    const dt = Math.min(now - lastFrame, MAX_DT);
    lastFrame = now;
    const speed = 1 + Math.min(dt / 16, 2) * 0.08;
    const dotFactor  = 1 - Math.pow(1 - DOT_LERP, speed);
    const ringFactor = 1 - Math.pow(1 - RING_LERP, speed);

    dotX  = lerp(dotX,  targetX, dotFactor);
    dotY  = lerp(dotY,  targetY, dotFactor);
    ringX = lerp(ringX, targetX, ringFactor);
    ringY = lerp(ringY, targetY, ringFactor);

    setPos(cur, dotX, dotY);
    setPos(curf, ringX, ringY);
    requestAnimationFrame(tick);
  }

  setVisible(false);
  requestAnimationFrame(tick);
}

/* ─── SCROLL BAR + NAV + ACTIVE LINKS ─── */
function initScrollUI() {
  const sbar  = document.getElementById('sbar');
  const nav   = document.getElementById('nav');
  const toTop = document.getElementById('toTop');
  if (!sbar || !nav) return;

  let ticking = false;

  function update() {
    const scrollMax = document.documentElement.scrollHeight - window.innerHeight;
    const pct = scrollMax > 0 ? (window.scrollY / scrollMax) * 100 : 0;
    sbar.style.width = pct + '%';

    nav.classList.toggle('scrolled', window.scrollY > 60);
    if (toTop) toTop.classList.toggle('show', window.scrollY > 400);

    document.querySelectorAll('section[id]').forEach(s => {
      const t = s.offsetTop - 120;
      const b = t + s.offsetHeight;
      const link = document.querySelector(`.nav-links a[href="#${s.id}"]`);
      if (link) {
        link.classList.toggle('active', window.scrollY >= t && window.scrollY < b);
      }
    });

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });

  update();
}

/* ─── REVEAL ON SCROLL ─── */
function initReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(x => {
      if (x.isIntersecting) {
        x.target.classList.add('visible');
        io.unobserve(x.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* ─── MOBILE MENU ─── */
function initMobileMenu() {
  const ham    = document.getElementById('ham');
  const closeM = document.getElementById('closeM');
  const mmenu  = document.getElementById('mmenu');
  if (!ham || !mmenu) return;

  const open  = () => {
    mmenu.classList.add('open');
    document.body.classList.add('menu-open');
  };
  const close = () => {
    mmenu.classList.remove('open');
    document.body.classList.remove('menu-open');
  };

  ham.addEventListener('click', open);
  closeM?.addEventListener('click', close);
  mmenu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
}

/* ─── SCROLL TO TOP ─── */
function initScrollTop() {
  const toTop = document.getElementById('toTop');
  toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ─── COUNTER ANIMATION ─── */
function initStatsCounter() {
  const statsEl = document.querySelector('.hero-stats');
  if (!statsEl) return;

  const statObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll('.snum[data-target]').forEach(el => {
        const target = parseFloat(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        animNum(el, target, suffix);
      });
      statObs.disconnect();
    });
  }, { threshold: 0.3 });

  statObs.observe(statsEl);
}

function animNum(el, target, suffix) {
  let start = null;
  const dur = 1400;
  (function step(ts) {
    if (!start) start = ts;
    const p = Math.min((ts - start) / dur, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    const val = target * ease;
    el.textContent = (Number.isInteger(target) ? Math.round(val) : val.toFixed(1)) + suffix;
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = target + suffix;
  })(performance.now());
}

/* ─── SKILLS MARQUEE ─── */
function initSkillMarquees() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('[data-marquee]').forEach(marquee => {
    const track = marquee.querySelector('.sk-marquee-track');
    if (!track) return;

    const speed = parseFloat(marquee.dataset.speed) || 40;
    marquee.style.setProperty('--marquee-duration', speed + 's');

    [...track.children].forEach(item => {
      track.appendChild(item.cloneNode(true));
    });

    if (reducedMotion) return;

    let isDown = false;
    let startX = 0;
    let scrollOff = 0;

    function getOffset() {
      const matrix = new DOMMatrix(getComputedStyle(track).transform);
      return matrix.m41;
    }

    function onPointerDown(e) {
      if (e.button !== 0 || e.pointerType === 'touch') return;
      isDown = true;
      marquee.classList.add('is-dragging');
      startX = e.clientX;
      track.style.animationPlayState = 'paused';
      scrollOff = getOffset();
      track.style.transform = `translate3d(${scrollOff}px, 0, 0)`;
      marquee.setPointerCapture(e.pointerId);
    }

    function onPointerMove(e) {
      if (!isDown) return;
      const dx = e.clientX - startX;
      let currentOff = scrollOff + dx;
      const trackWidth = track.scrollWidth / 2;
      if (trackWidth > 0) {
        while (currentOff > 0) currentOff -= trackWidth;
        while (currentOff < -trackWidth) currentOff += trackWidth;
      }
      track.style.transform = `translate3d(${currentOff}px, 0, 0)`;
    }

    function onPointerUp(e) {
      if (!isDown) return;
      isDown = false;
      marquee.classList.remove('is-dragging');
      try { marquee.releasePointerCapture(e.pointerId); } catch (_) {}
      track.style.transform = '';
      track.style.animationPlayState = '';
    }

    marquee.addEventListener('pointerdown', onPointerDown);
    marquee.addEventListener('pointermove', onPointerMove);
    marquee.addEventListener('pointerup', onPointerUp);
    marquee.addEventListener('pointercancel', onPointerUp);
  });
}

/* ─── 3D TILT — Hero photo ─── */
function initHeroTilt() {
  const photo3d = document.getElementById('photo3d');
  const heroVisual = document.getElementById('heroVisual');
  if (!photo3d || !heroVisual || !window.matchMedia('(pointer: fine)').matches) return;

  const maxTilt = 12;

  heroVisual.addEventListener('mousemove', e => {
    const rect = heroVisual.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    photo3d.style.transform = `rotateY(${-12 + x * maxTilt}deg) rotateX(${6 + -y * maxTilt}deg)`;
  }, { passive: true });

  heroVisual.addEventListener('mouseleave', () => {
    photo3d.style.transform = '';
  });
}

/* ─── 3D tilt on cards (CSS variable — no transform fight) ─── */
function initCardTilt() {
  if (!window.matchMedia('(pointer: fine)').matches) return;

  document.querySelectorAll('.pcard, .ccard, .edu-card, .expcard').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty('--tilt-x', `${-y * 5}deg`);
      card.style.setProperty('--tilt-y', `${x * 5}deg`);
      card.classList.add('is-tilted');
    }, { passive: true });

    card.addEventListener('mouseleave', () => {
      card.classList.remove('is-tilted');
      card.style.removeProperty('--tilt-x');
      card.style.removeProperty('--tilt-y');
    });
  });
}

/* ─── CONTACT FORM via EmailJS ─── */
function initContactForm() {
  const sendBtn    = document.getElementById('sendBtn');
  const formStatus = document.getElementById('form-status');
  if (!sendBtn || !formStatus) return;

  function showStatus(msg, type) {
    formStatus.textContent = msg;
    formStatus.className = 'form-status ' + type;
    formStatus.style.display = 'block';
  }

  function hideStatus() {
    formStatus.style.display = 'none';
  }

  sendBtn.addEventListener('click', () => {
    const name    = document.getElementById('cf-name')?.value.trim() || '';
    const email   = document.getElementById('cf-email')?.value.trim() || '';
    const subject = document.getElementById('cf-subject')?.value.trim() || '';
    const message = document.getElementById('cf-message')?.value.trim() || '';

    if (!name || !email || !subject || !message) {
      showStatus('Please fill in all fields before sending.', 'error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showStatus('Please enter a valid email address.', 'error');
      return;
    }
    if (typeof emailjs === 'undefined') {
      showStatus('Email service is loading. Please try again in a moment.', 'loading');
      return;
    }

    sendBtn.disabled = true;
    sendBtn.innerHTML = '<span>Sending…</span><i class="fas fa-spinner fa-spin"></i>';
    showStatus('Sending your message…', 'loading');

    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
      from_name: name,
      from_email: email,
      subject,
      message,
    })
      .then(() => {
        showStatus('Message sent! I\'ll get back to you soon.', 'success');
        sendBtn.innerHTML = '<span>Message Sent!</span><i class="fas fa-check"></i>';
        sendBtn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
        ['cf-name', 'cf-email', 'cf-subject', 'cf-message'].forEach(id => {
          const el = document.getElementById(id);
          if (el) el.value = '';
        });
        setTimeout(() => {
          sendBtn.disabled = false;
          sendBtn.innerHTML = '<span>Send Message</span><i class="fas fa-paper-plane"></i>';
          sendBtn.style.background = '';
          hideStatus();
        }, 4000);
      })
      .catch(err => {
        console.error('EmailJS error:', err);
        showStatus('Failed to send. Please try again or email me directly.', 'error');
        sendBtn.disabled = false;
        sendBtn.innerHTML = '<span>Send Message</span><i class="fas fa-paper-plane"></i>';
      });
  });
}
