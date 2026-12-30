document.addEventListener('DOMContentLoaded', () => {
  const yearSpan = document.getElementById('yearSpan');
  if (yearSpan) yearSpan.textContent = String(new Date().getFullYear());

  // =========================================================================
  // 1. Mobile Navigation Drawer
  // =========================================================================
  const menuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', () => {
      const isHidden = mobileDrawer.hasAttribute('hidden');
      if (isHidden) {
        mobileDrawer.removeAttribute('hidden');
        menuBtn.setAttribute('aria-expanded', 'true');
      } else {
        mobileDrawer.setAttribute('hidden', '');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    mobileDrawer.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => {
        mobileDrawer.setAttribute('hidden', '');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // =========================================================================
  // 2. Booking Modal & Direct WhatsApp Handoff
  // =========================================================================
  const WHATSAPP_EG = '201080074617';
  const modal = document.getElementById('bookingModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const serviceInput = document.getElementById('bookingServiceInput');
  const bookingForm = document.getElementById('bookingForm');
  const bookingStatus = document.getElementById('bookingStatus');

  document.querySelectorAll('.js-open-booking').forEach((btn) => {
    btn.addEventListener('click', () => {
      const serviceName = btn.getAttribute('data-service') || 'General Engineering Consultation';
      if (serviceInput) serviceInput.value = serviceName;
      if (bookingStatus) bookingStatus.textContent = '';
      if (modal) modal.removeAttribute('hidden');
    });
  });

  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener('click', () => modal.setAttribute('hidden', ''));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.setAttribute('hidden', '');
    });
  }

  if (bookingForm && bookingStatus) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(bookingForm);
      const svc = String(data.get('service') || 'Service');
      const date = String(data.get('date') || '');
      const time = String(data.get('time') || '');
      const contact = String(data.get('contact') || '');
      const msg = `Hello ELECTRICAL-SYSTEMS, I would like to book: ${svc} on ${date} at ${time}. Contact: ${contact}`;
      bookingStatus.innerHTML = `Confirmed: ${svc} (${date} · ${time}). <a href="https://wa.me/${WHATSAPP_EG}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener" style="text-decoration:underline;">Open WhatsApp →</a>`;
      window.open(`https://wa.me/${WHATSAPP_EG}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
      bookingForm.reset();
      if (serviceInput) serviceInput.value = svc;
    });
  }

  const contactForm = document.getElementById('contactForm');
  const contactStatus = document.getElementById('contactStatus');
  if (contactForm && contactStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(contactForm);
      const firstName = String(data.get('firstName') || 'Client');
      const lastName = String(data.get('lastName') || '');
      const email = String(data.get('email') || '');
      const svc = String(data.get('service') || '');
      const details = String(data.get('details') || '');
      const msg = `ELECTRICAL-SYSTEMS Quote Request from ${firstName} ${lastName} (${email}) | Service: ${svc} | Details: ${details}`;
      contactStatus.innerHTML = `Request ready for ${firstName}. <a href="https://wa.me/${WHATSAPP_EG}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener" style="text-decoration:underline;">Send directly on WhatsApp →</a>`;
      window.open(`https://wa.me/${WHATSAPP_EG}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
      contactForm.reset();
    });
  }

  // =========================================================================
  // 3. Subtle Ambient Thunder Audio Engine (MP3 + Soft WebAudio Rumble)
  // =========================================================================
  const thunderAudio = document.getElementById('thunderAudio');
  const soundBtns = [
    document.getElementById('soundToggleBtn'),
    document.getElementById('soundToggleMobileBtn')
  ].filter(Boolean);

  let soundEnabled = true;
  let audioArmed = false;
  let audioCtx = null;

  function syncSoundUI() {
    soundBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', soundEnabled ? 'true' : 'false');
    });
  }

  function startAmbientAudio() {
    if (!soundEnabled || !thunderAudio) return;
    thunderAudio.volume = 0.16;
    const playPromise = thunderAudio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(() => {
        audioArmed = true;
      }).catch(() => {
        // Browsers require user interaction before unmuted audio plays
      });
    }
  }

  function triggerSoftThunderClap() {
    if (!soundEnabled || !audioArmed || document.hidden) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      if (!audioCtx) audioCtx = new AudioContext();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const duration = 2.6;
      const sampleRate = audioCtx.sampleRate;
      const buffer = audioCtx.createBuffer(1, Math.floor(sampleRate * duration), sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < data.length; i++) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.03 * white) / 1.03;
        data[i] = lastOut * 2.8;
      }

      const src = audioCtx.createBufferSource();
      src.buffer = buffer;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(115, audioCtx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(42, audioCtx.currentTime + duration);

      const gain = audioCtx.createGain();
      const now = audioCtx.currentTime;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.085, now + 0.25);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      src.start(now);
    } catch (_) {
      // Ignore audio context restriction errors
    }
  }

  function armAudioOnFirstGesture() {
    if (audioArmed || !soundEnabled) return;
    startAmbientAudio();
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext && !audioCtx) {
        audioCtx = new AudioContext();
      }
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      audioArmed = true;
    } catch (_) {}
  }

  ['pointerdown', 'keydown', 'touchstart', 'wheel'].forEach((evt) => {
    window.addEventListener(evt, armAudioOnFirstGesture, { once: true, passive: true });
  });

  soundBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      syncSoundUI();
      if (soundEnabled) {
        audioArmed = true;
        startAmbientAudio();
        triggerSoftThunderClap();
      } else if (thunderAudio) {
        thunderAudio.pause();
      }
    });
  });

  syncSoundUI();
  startAmbientAudio();

  // =========================================================================
  // 4. Background Animated High-Voltage Lightning (from Elect-sys/Sys)
  // =========================================================================
  function initLightningCanvas() {
    const canvas = document.getElementById('lightningCanvas');
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const bolts = [];
    let flashAlpha = 0;

    function buildBolt(x1, y1, x2, y2, displace, depth) {
      const pts = [{ x: x1, y: y1 }, { x: x2, y: y2 }];
      let stepDisplace = displace;
      const iterations = depth > 0 ? 4 : 6;
      for (let i = 0; i < iterations; i++) {
        for (let j = pts.length - 1; j > 0; j--) {
          const a = pts[j - 1];
          const b = pts[j];
          const mx = (a.x + b.x) * 0.5 + (Math.random() - 0.5) * stepDisplace;
          const my = (a.y + b.y) * 0.5 + (Math.random() - 0.5) * stepDisplace * 0.38;
          pts.splice(j, 0, { x: mx, y: my });
        }
        stepDisplace *= 0.54;
      }
      return pts;
    }

    function spawnStrike(withThunder) {
      const startX = w * (0.1 + Math.random() * 0.8);
      const endX = startX + (Math.random() - 0.5) * (w * 0.28);
      const endY = h * (0.45 + Math.random() * 0.45);
      const segments = [buildBolt(startX, 0, endX, endY, Math.min(180, w * 0.16), 0)];

      const forkCount = 2 + Math.floor(Math.random() * 2);
      const main = segments[0];
      for (let f = 0; f < forkCount; f++) {
        const origin = main[Math.floor(main.length * (0.22 + Math.random() * 0.48))];
        const fx = origin.x + (Math.random() - 0.5) * 220;
        const fy = origin.y + 80 + Math.random() * 180;
        segments.push(buildBolt(origin.x, origin.y, fx, fy, 75, 1));
      }

      bolts.push({ segments, alpha: 1.0 });
      flashAlpha = 0.09;

      if (withThunder) {
        setTimeout(triggerSoftThunderClap, 260);
      }
    }

    let nextStrikeIn = 900;
    let lastTime = performance.now();

    function frame(now) {
      const dt = Math.min(50, now - lastTime);
      lastTime = now;

      ctx.clearRect(0, 0, w, h);

      nextStrikeIn -= dt;
      if (nextStrikeIn <= 0) {
        spawnStrike(true);
        if (Math.random() < 0.32) {
          setTimeout(() => { if (!document.hidden) spawnStrike(false); }, 110);
        }
        nextStrikeIn = 2000 + Math.random() * 2600;
      }

      if (flashAlpha > 0.002) {
        const grad = ctx.createRadialGradient(w * 0.5, h * 0.25, 20, w * 0.5, h * 0.25, Math.max(w, h) * 0.75);
        grad.addColorStop(0, `rgba(232, 93, 26, ${flashAlpha})`);
        grad.addColorStop(1, 'rgba(10, 10, 11, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
        flashAlpha *= 0.88;
      }

      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i];
        const flicker = Math.random() > 0.25 ? 1 : 0.45;
        const a = b.alpha * flicker;

        b.segments.forEach((pts, sIdx) => {
          const isMain = sIdx === 0;
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k].x, pts[k].y);
          ctx.strokeStyle = `rgba(232, 93, 26, ${a * (isMain ? 0.52 : 0.32)})`;
          ctx.lineWidth = isMain ? 7 : 4;
          ctx.shadowColor = '#e85d1a';
          ctx.shadowBlur = isMain ? 22 : 12;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k].x, pts[k].y);
          ctx.strokeStyle = `rgba(255, 244, 214, ${a * (isMain ? 0.92 : 0.65)})`;
          ctx.lineWidth = isMain ? 1.8 : 1.0;
          ctx.shadowColor = '#f9ab43';
          ctx.shadowBlur = 8;
          ctx.stroke();
        });

        ctx.shadowBlur = 0;
        b.alpha -= dt * 0.0021;
        if (b.alpha <= 0.02) bolts.splice(i, 1);
      }

      requestAnimationFrame(frame);
    }

    setTimeout(() => { if (!document.hidden) spawnStrike(false); }, 250);
    requestAnimationFrame(frame);
  }

  // =========================================================================
  // 5. Cinematic Scroll Motion (Side-Stagger Stack In + Circular Arc Exit)
  // =========================================================================
  let motionRefreshFn = () => {};
  function initCinematicMotion() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const heroPhoto = document.querySelector('#heroStage .hero-photo');
    let ticking = false;

    function clamp(val, min, max) {
      return Math.max(min, Math.min(max, val));
    }

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function easeInCubic(t) {
      return t * t * t;
    }

    function updateMotion() {
      ticking = false;
      const vh = window.innerHeight || 800;
      const items = document.querySelectorAll('.motion-item');

      // Subtle hero parallax depth
      if (heroPhoto) {
        const scrollRatio = clamp(window.scrollY / Math.max(vh, 1), 0, 1.2);
        heroPhoto.style.transform = `scale(${1.03 + scrollRatio * 0.07}) translateY(${scrollRatio * 24}px)`;
      }

      items.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const dir = Number(el.getAttribute('data-motion-dir') || 1);
        const stagger = Number(el.getAttribute('data-motion-stagger') || 0);
        const isHero = el.hasAttribute('data-motion-hero');
        const noExit = el.hasAttribute('data-motion-no-exit');
        const staggerDelay = (stagger % 4) * 0.055;

        // 1. Entering from bottom: slide in from the side and stack sequentially
        const enterStart = vh * (1.02 - staggerDelay);
        const enterEnd = vh * ((isHero ? 0.88 : 0.70) - staggerDelay);
        const enterRaw = isHero && window.scrollY < 40
          ? 1
          : clamp((enterStart - rect.top) / Math.max(enterStart - enterEnd, 1), 0, 1);
        const enter = easeOutCubic(enterRaw);

        // 2. Scrolling further down: circular arc exit sweep (reverses smoothly on scroll up)
        let exit = 0;
        if (!noExit) {
          const exitStartY = isHero ? vh * 0.02 : vh * 0.14;
          const pastTop = exitStartY - rect.top;
          const exitRange = Math.max(rect.height * 0.95, 220);
          const exitRaw = pastTop > 0 ? clamp(pastTop / exitRange, 0, 1) : 0;
          exit = easeInCubic(exitRaw);
        }

        let tx = (1 - enter) * dir * 110;
        let ty = (1 - enter) * 26;
        let rot = (1 - enter) * dir * 4;
        let scale = 0.94 + enter * 0.06;
        let opacity = enter;

        if (exit > 0) {
          const arcAngle = exit * 1.25;
          tx += dir * Math.sin(arcAngle) * 165;
          ty += -(1 - Math.cos(arcAngle)) * 95 - exit * 24;
          rot += dir * exit * 24;
          scale *= 1 - exit * 0.18;
          opacity *= 1 - exit;
        }

        el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        el.style.opacity = String(clamp(opacity, 0, 1).toFixed(3));
      });
    }

    function requestUpdate() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateMotion);
      }
    }

    motionRefreshFn = updateMotion;
    window.refreshCinematicMotion = requestUpdate;
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
    updateMotion();
  }

  // =========================================================================
  // 6. Cloud Ecosystem Sync & Scannable QR Code Renderer
  // =========================================================================
  function initCloudAndQR() {
    if (window.ESQR) {
      document.querySelectorAll('.qr-frame[data-qr-url]').forEach((box) => {
        const url = box.getAttribute('data-qr-url');
        if (!url) return;
        try {
          box.innerHTML = window.ESQR.toSvgString(url, { fg: '#0A0A0B', bg: '#FFFFFF', quiet: 2 });
        } catch (err) {
          box.textContent = 'QR';
        }
      });

      document.querySelectorAll('.js-download-qr').forEach((btn) => {
        btn.addEventListener('click', () => {
          const url = btn.getAttribute('data-qr-url');
          const fileName = btn.getAttribute('data-qr-name') || 'qr-code.svg';
          if (!url) return;
          const svg = window.ESQR.toSvgString(url, { fg: '#0A0A0B', bg: '#FFFFFF', quiet: 4 });
          const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
          const objUrl = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = objUrl;
          a.download = fileName;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(objUrl), 2000);
        });
      });
    }

    const syncLabel = document.getElementById('cloudSyncStatus');
    if (syncLabel && window.fetch) {
      fetch('./cloud/apps-manifest.json', { cache: 'no-store' })
        .then((r) => (r.ok ? r.json() : null))
        .then((manifest) => {
          if (manifest && Array.isArray(manifest.apps)) {
            syncLabel.textContent = `${manifest.ecosystemName} · ${manifest.apps.length} Apps Synced`;
          }
        })
        .catch(() => {});
    }
  }

  // =========================================================================
  // 7. Home Smart Products Catalog (from الجديد/products.json)
  // =========================================================================
  function initHomeCatalog() {
    const grid = document.getElementById('homeCatalogGrid');
    const filters = document.getElementById('homeCatalogFilters');
    const searchInput = document.getElementById('homeCatalogSearch');
    const statusEl = document.getElementById('homeCatalogStatus');
    if (!grid) return;

    let products = [];
    let activeCat = 'all';

    function esc(str) {
      return String(str ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    function renderCatalog() {
      const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      const filtered = products.filter((p) => {
        const catOk = activeCat === 'all' || p.category === activeCat;
        if (!catOk) return false;
        if (!q) return true;
        const hay = `${p.name?.ar || ''} ${p.name?.en || ''} ${p.description?.ar || ''} ${p.system_type?.ar || ''} ${p.category || ''}`.toLowerCase();
        return hay.includes(q);
      });

      if (statusEl) {
        statusEl.textContent = `عرض ${filtered.length} من أصل ${products.length} منتج ذكي بالكتالوج السحابي (الأسعار التقديرية بالجنيه المصري)`;
      }

      grid.innerHTML = filtered.map((p, idx) => {
        const dir = idx % 2 === 0 ? -1 : 1;
        const stagger = idx % 3;
        const priceFormatted = new Intl.NumberFormat('ar-EG').format(p.price || 0);
        const waMsg = encodeURIComponent(`استفسار عن ${p.name?.ar || p.id} من موقع Electrical Systems`);
        return `
          <article class="cat-card motion-item" data-motion-dir="${dir}" data-motion-stagger="${stagger}">
            <div>
              <div class="cat-card-media">
                <img src="./${esc(p.image)}" alt="${esc(p.name?.ar || '')}" loading="lazy">
                <span class="cat-card-badge">${esc(p.badge?.ar || '')}</span>
              </div>
              <div class="cat-card-meta">${esc(p.system_type?.ar || '')}</div>
              <h3>${esc(p.name?.ar || '')}</h3>
              <p class="cat-card-desc">${esc(p.description?.ar || '')}</p>
            </div>
            <div class="cat-card-foot">
              <span class="cat-card-price">${priceFormatted} ج.م</span>
              <div class="cat-card-actions">
                <a href="./gallery.html?page=product&id=${encodeURIComponent(p.id)}" class="btn-white" style="padding:0.45rem 0.85rem;font-size:0.78rem;">التفاصيل</a>
                <a href="https://wa.me/${WHATSAPP_EG}?text=${waMsg}" target="_blank" rel="noopener" class="btn-orange" style="padding:0.45rem 0.85rem;font-size:0.78rem;">طلب عرض سعر</a>
              </div>
            </div>
          </article>
        `;
      }).join('');

      motionRefreshFn();
    }

    if (filters) {
      filters.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-cat]');
        if (!btn) return;
        activeCat = btn.getAttribute('data-cat') || 'all';
        filters.querySelectorAll('[data-cat]').forEach((b) => b.classList.toggle('is-active', b === btn));
        renderCatalog();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', renderCatalog);
    }

    fetch('./products.json', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : []))
      .then((list) => {
        if (Array.isArray(list)) {
          products = list;
          renderCatalog();
        }
      })
      .catch(() => {
        if (statusEl) statusEl.textContent = 'تعذر تحميل كتالوج المنتجات.';
      });
  }

  initLightningCanvas();
  initCinematicMotion();
  initCloudAndQR();
  initHomeCatalog();
});
