/* =====================================================================
   NIKKAH INVITATION — script.js
   Edit the CONFIG block below to change details, gallery photos, music.
   ===================================================================== */
(() => {
  'use strict';

  /* ---------------------------------------------------------------
     CONFIG — all event details live here (taken from the invitation)
     --------------------------------------------------------------- */
  const CONFIG = {
    // Nikkah: Wednesday 06 January 2027 — garland 11:00 AM, Nikkah 11:30 AM, feast 12:00 noon (India Standard Time)
    start: '2027-01-06T11:30:00+05:30',          // countdown target = Nikkah
    calendarStart: '20270106T110000',            // calendar block: garland exchange …
    calendarEnd:   '20270106T130000',            // … to end of feast (end time is approximate)
    timezone: 'Asia/Kolkata',
    title: 'Nikkah of M. Mohamed Rasool & H. Kadar Beevi @ Nafreen',
    venueName: 'AJK Thirumana Mahal',
    venueAddress: 'AJK Thirumana Mahal, Ganapathy Nagar, Koranadu, Mayiladuthurai',
    details:
      'Insha Allah Nikkah on Wednesday 06th January 2027 (Hijri 1448, Rajab 28). Mubarak time 10:30 a.m. to 11:30 a.m.\n' +
      'Garland exchange 11:00 a.m. · Nikkah 11:30 a.m. · Feast 12:00 noon.',
    shareText:
      'Bismillah. You are cordially invited to the Nikkah of M. Mohamed Rasool & H. Kadar Beevi @ Nafreen — ' +
      'Wednesday, 06 January 2027, Nikkah 11:30 AM at AJK Thirumana Mahal, Ganapathy Nagar, Koranadu, Mayiladuthurai.',

    // Gallery. To add couple photos: drop files in assets/gallery/ and add a line here.
    gallery: [
      { src: 'assets/gallery/card-english.jpg',   caption: 'Nikkah Invitation' },
      { src: 'assets/gallery/card-tamil.jpg',     caption: 'நிக்காஹ் (திருமண) அழைப்பிதழ்' },
      { src: 'assets/gallery/card-programme.jpg', caption: 'இன்ஷா அல்லாஹ் நிகழ இருப்பவை' }
    ],
    slideSeconds: 5,

    // Optional: put your own instrumental at assets/audio/music.mp3 and it is used automatically.
    // If the file is missing, a soft built-in instrumental is synthesised instead.
    musicFile: 'assets/audio/music.mp3',
    musicVolume: 0.55
  };

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rand = (a, b) => a + Math.random() * (b - a);
  const pad = n => String(n).padStart(2, '0');

  /* ---------------------------------------------------------------
     FIT NAMES ON ONE LINE (shrinks a name only if it would overflow)
     --------------------------------------------------------------- */
  function fitNames() {
    $$('.names .name, .pair-name, .person h3, .foot-names span, .card-name').forEach(el => {
      el.style.fontSize = '';
      const parent = el.parentElement;
      const cs = getComputedStyle(parent);
      const avail = parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const w = el.scrollWidth;
      if (avail > 0 && w > avail) {
        const size = parseFloat(getComputedStyle(el).fontSize);
        el.style.fontSize = Math.max(14, size * (avail / w) * 0.97) + 'px';
      }
    });
  }
  window.addEventListener('resize', fitNames);
  window.addEventListener('load', fitNames);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitNames);
  fitNames();

  /* ---------------------------------------------------------------
     TOAST
     --------------------------------------------------------------- */
  const toastEl = $('#toast');
  let toastT;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  /* ---------------------------------------------------------------
     LOADER
     --------------------------------------------------------------- */
  const loader = $('#loader');
  const loadStart = performance.now();
  function hideLoader() {
    const wait = Math.max(0, 2100 - (performance.now() - loadStart));
    setTimeout(() => { loader.classList.add('done'); setTimeout(() => loader.remove(), 1000); }, wait);
  }
  if (document.readyState === 'complete') hideLoader();
  else { window.addEventListener('load', hideLoader); setTimeout(hideLoader, 5000); }

  /* ---------------------------------------------------------------
     STARS (intro + hero)
     --------------------------------------------------------------- */
  $$('[data-stars]').forEach(box => {
    const count = window.innerWidth < 700 ? 55 : 110;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const s = document.createElement('i');
      const size = rand(1, 2.8);
      s.style.cssText =
        `left:${rand(0, 100)}%;top:${rand(0, 70)}%;--s:${size}px;--d:${rand(2.5, 6)}s;--dl:${rand(0, 5)}s;--o:${rand(.5, 1)}`;
      frag.appendChild(s);
    }
    box.appendChild(frag);
  });

  /* ---------------------------------------------------------------
     FLOATING FLOWERS & PETALS
     --------------------------------------------------------------- */
  (function petals() {
    if (reduceMotion) return;
    const layer = $('#petals');
    const colors = ['#f8f2e4', '#8fb4ff', '#ffffff', '#3f6fd8', '#f4e0a1', '#cfdcff'];
    const n = window.innerWidth < 700 ? 14 : 26;
    for (let i = 0; i < n; i++) {
      const p = document.createElement('span');
      p.className = 'petal';
      const flower = Math.random() < 0.35;
      const size = flower ? rand(18, 34) : rand(12, 22);
      p.style.cssText =
        `--x:${rand(0, 100)}%;--sz:${size}px;--c:${colors[i % colors.length]};--dur:${rand(12, 24)}s;--del:${-rand(0, 24)}s;` +
        `--sw:${rand(2.5, 5)}s;--drift:${rand(-18, 18)}vw;--rot:${rand(200, 720)}deg;--op:${rand(.3, .65)}`;
      p.innerHTML = `<svg viewBox="${flower ? '-50 -50 100 100' : '0 0 40 60'}"><use href="#${flower ? 'flower' : 'petal'}"/></svg>`;
      layer.appendChild(p);
    }
  })();

  /* ---------------------------------------------------------------
     MUSIC — file if present, otherwise a synthesised soft instrumental
     --------------------------------------------------------------- */
  const musicBtn = $('#musicBtn');
  const musicIcon = $('#musicIcon');
  const music = {
    mode: null,      // 'file' | 'synth'
    audio: null, ctx: null, master: null, timer: null,
    started: false, muted: false,

    start() {
      if (this.started) return;
      this.started = true;
      const a = new Audio(CONFIG.musicFile);
      a.loop = true; a.volume = 0;
      const fallback = () => { if (this.mode !== 'synth') this.startSynth(); };
      a.addEventListener('error', fallback, { once: true });
      a.play().then(() => { this.mode = 'file'; this.audio = a; this.fadeFile(a); })
              .catch(e => { if (e && e.name === 'NotAllowedError') { this.started = false; } else fallback(); });
      setTimeout(() => { if (!this.mode) fallback(); }, 1500);
      this.ui();
    },
    fadeFile(a) {
      let v = 0;
      const t = setInterval(() => {
        v += .02; a.volume = Math.min(CONFIG.musicVolume, v * CONFIG.musicVolume * 1.5);
        if (v >= 1) clearInterval(t);
      }, 80);
    },
    startSynth() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.mode = 'synth';
      const ctx = this.ctx = new AC();
      const master = this.master = ctx.createGain();
      master.gain.value = 0;
      // soft room reverb from generated noise
      const len = ctx.sampleRate * 3.2, ir = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let c = 0; c < 2; c++) {
        const d = ir.getChannelData(c);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
      }
      const verb = ctx.createConvolver(); verb.buffer = ir;
      const wet = ctx.createGain(); wet.gain.value = .55;
      const dry = ctx.createGain(); dry.gain.value = .7;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3800;
      verb.connect(wet); wet.connect(lp); dry.connect(lp); lp.connect(master); master.connect(ctx.destination);
      this.bus = { verb, dry };
      master.gain.linearRampToValueAtTime(CONFIG.musicVolume * .6, ctx.currentTime + 4);

      const hz = m => 440 * Math.pow(2, (m - 69) / 12);
      // Dmaj7 – Bm7 – Gmaj7 – A(sus) : a warm, romantic loop
      const chords = [[50, 57, 61, 66], [47, 54, 57, 62], [43, 50, 54, 59], [45, 52, 57, 59]];
      const beat = .62, arp = [0, 2, 1, 3, 2, 1, 3, 2];
      let step = 0, next = ctx.currentTime + .2;

      const out = node => { node.connect(this.bus.dry); node.connect(this.bus.verb); };
      const pad = (notes, t, dur) => notes.forEach((m, k) => {
        [-4, 4].forEach(det => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = k % 2 ? 'sine' : 'triangle'; o.frequency.value = hz(m); o.detune.value = det;
          g.gain.setValueAtTime(0, t);
          g.gain.linearRampToValueAtTime(.05, t + dur * .35);
          g.gain.linearRampToValueAtTime(0, t + dur * 1.15);
          o.connect(g); out(g); o.start(t); o.stop(t + dur * 1.2);
        });
      });
      const bell = (m, t, vel) => {
        [[1, 1], [2.01, .28], [3.99, .1]].forEach(([mul, amp]) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'sine'; o.frequency.value = hz(m) * mul;
          g.gain.setValueAtTime(0, t);
          g.gain.linearRampToValueAtTime(vel * amp, t + .012);
          g.gain.exponentialRampToValueAtTime(.0001, t + 2.4 / mul);
          o.connect(g); out(g); o.start(t); o.stop(t + 2.6);
        });
      };
      const schedule = () => {
        while (next < ctx.currentTime + .6) {
          const chord = chords[Math.floor(step / 8) % chords.length];
          if (step % 8 === 0) pad(chord, next, beat * 8);
          if (step % 8 === 0) bell(chord[0] - 12, next, .16);
          const idx = arp[step % 8];
          bell(chord[idx] + (idx > 1 ? 24 : 12), next, .11 + (step % 2 ? 0 : .04));
          next += beat; step++;
        }
      };
      this.timer = setInterval(schedule, 120);
      schedule();
    },
    toggle() {
      if (!this.started) { this.start(); return; }
      this.muted = !this.muted;
      if (this.mode === 'file' && this.audio) this.audio.muted = this.muted;
      if (this.mode === 'synth' && this.master) {
        const t = this.ctx.currentTime;
        this.master.gain.cancelScheduledValues(t);
        this.master.gain.setTargetAtTime(this.muted ? 0 : CONFIG.musicVolume * .6, t, .25);
      }
      this.ui();
    },
    ui() {
      musicBtn.classList.toggle('muted', this.muted);
      musicBtn.classList.toggle('playing', this.started && !this.muted);
      musicIcon.className = this.muted ? 'fa-solid fa-volume-xmark' : 'fa-solid fa-volume-high';
    },
    visibility(hidden) {
      if (this.mode === 'synth' && this.ctx) hidden ? this.ctx.suspend() : (!this.muted && this.ctx.resume());
      if (this.mode === 'file' && this.audio) hidden ? this.audio.pause() : (!this.muted && this.audio.play().catch(() => {}));
    }
  };
  musicBtn.addEventListener('click', () => music.toggle());
  document.addEventListener('visibilitychange', () => music.visibility(document.hidden));

  /* ---------------------------------------------------------------
     ENVELOPE INTRO → OPEN
     --------------------------------------------------------------- */
  const intro = $('#intro'), envelope = $('#envelope'), openBtn = $('#openBtn');
  let opened = false;
  function openInvitation() {
    if (opened) return;
    opened = true;
    openBtn.disabled = true;
    openBtn.style.transition = 'opacity .5s, transform .5s';
    openBtn.style.opacity = '0'; openBtn.style.transform = 'translateY(14px)';
    music.start();                              // user gesture → audio allowed
    intro.classList.add('opening');
    envelope.classList.add('open');             // flap opens, card slides up
    setTimeout(() => {                          // card revealed → dissolve into the site
      intro.classList.add('gone');
      document.body.classList.remove('is-locked');
      document.body.classList.add('is-live');
      window.scrollTo(0, 0);
      setTimeout(() => intro.remove(), 1800);
    }, reduceMotion ? 200 : 2900);
  }
  openBtn.addEventListener('click', openInvitation);
  $('.seal').addEventListener('click', openInvitation);

  /* ---------------------------------------------------------------
     COUNTDOWN
     --------------------------------------------------------------- */
  const target = new Date(CONFIG.start).getTime();
  const cdSets = $$('[data-countdown]');
  const last = {};
  function setUnit(el, val, key) {
    const text = pad(val);
    if (last[key] === text) return;
    last[key] = text;
    el.textContent = text;
    el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick');
  }
  function updateCountdown() {
    let diff = target - Date.now();
    const done = diff <= 0;
    if (done) diff = 0;
    const d = Math.floor(diff / 864e5), h = Math.floor(diff % 864e5 / 36e5),
          m = Math.floor(diff % 36e5 / 6e4), s = Math.floor(diff % 6e4 / 1e3);
    cdSets.forEach((set, i) => {
      setUnit($('[data-unit=days]', set), d, i + 'd');
      setUnit($('[data-unit=hours]', set), h, i + 'h');
      setUnit($('[data-unit=minutes]', set), m, i + 'm');
      setUnit($('[data-unit=seconds]', set), s, i + 's');
    });
    $('#cdDone').hidden = !done;
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ---------------------------------------------------------------
     SCROLL REVEAL
     --------------------------------------------------------------- */
  const revealEls = $$('.reveal');
  revealEls.forEach(el => {
    const sibs = el.parentElement ? [...el.parentElement.children].filter(c => c.classList.contains('reveal')) : [];
    el.style.setProperty('--rd', (Math.max(0, sibs.indexOf(el)) * 0.12) + 's');
  });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .14, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(el => io.observe(el));
  } else revealEls.forEach(el => el.classList.add('in'));

  /* ---------------------------------------------------------------
     NAV + HERO PARALLAX
     --------------------------------------------------------------- */
  const nav = $('#nav'), navToggle = $('#navToggle');
  const parallax = $$('[data-parallax]');
  let ticking = false;
  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle('solid', y > 60);
    if (!reduceMotion && y < window.innerHeight * 1.2) {
      parallax.forEach(el => {
        const k = parseFloat(el.dataset.parallax);
        const base = el.classList.contains('sun') ? 'translateX(-50%) ' : '';
        el.style.transform = `${base}translate3d(0,${(y * k).toFixed(1)}px,0)`;
      });
    }
    ticking = false;
  }
  window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open);
    navToggle.firstElementChild.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  });
  $$('#navLinks a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open'); navToggle.firstElementChild.className = 'fa-solid fa-bars';
  }));

  /* ---------------------------------------------------------------
     GALLERY — slideshow, thumbnails, lightbox
     --------------------------------------------------------------- */
  const G = CONFIG.gallery;
  const slidesBox = $('#slides'), thumbsBox = $('#thumbs'), capEl = $('#ssCaption'), bar = $('#ssBar');
  let cur = 0, autoT = null;

  G.forEach((g, i) => {
    const s = document.createElement('div');
    s.className = 'slide';
    s.innerHTML = `<div class="bg" style="background-image:url('${g.src}')"></div><img src="${g.src}" alt="${g.caption}" loading="lazy" draggable="false">`;
    s.addEventListener('click', () => openLightbox(i));
    slidesBox.appendChild(s);

    const t = document.createElement('button');
    t.className = 'thumb'; t.setAttribute('role', 'tab'); t.setAttribute('aria-label', g.caption);
    t.innerHTML = `<img src="${g.src}" alt="" loading="lazy">`;
    t.addEventListener('click', () => { go(i); restart(); });
    thumbsBox.appendChild(t);
  });
  const slideEls = $$('.slide', slidesBox), thumbEls = $$('.thumb', thumbsBox);

  function go(i) {
    cur = (i + G.length) % G.length;
    slideEls.forEach((s, k) => s.classList.toggle('active', k === cur));
    thumbEls.forEach((t, k) => { t.classList.toggle('active', k === cur); t.setAttribute('aria-selected', k === cur); });
    capEl.textContent = G[cur].caption;
    bar.classList.remove('run'); void bar.offsetWidth;
    bar.style.setProperty('--dur', CONFIG.slideSeconds + 's'); bar.classList.add('run');
  }
  function restart() { clearInterval(autoT); if (!reduceMotion) autoT = setInterval(() => go(cur + 1), CONFIG.slideSeconds * 1000); }
  $('#ssPrev').addEventListener('click', () => { go(cur - 1); restart(); });
  $('#ssNext').addEventListener('click', () => { go(cur + 1); restart(); });
  $('#ssZoom').addEventListener('click', () => openLightbox(cur));
  const ss = $('#slideshow');
  ss.addEventListener('mouseenter', () => clearInterval(autoT));
  ss.addEventListener('mouseleave', restart);
  // swipe on slideshow
  let sx = null;
  ss.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  ss.addEventListener('touchend', e => {
    if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 45) { go(cur + (dx < 0 ? 1 : -1)); restart(); }
  });
  go(0); restart();

  // lightbox
  const lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap'), lbCount = $('#lbCount');
  let lbIdx = 0;
  function showLb(i) {
    lbIdx = (i + G.length) % G.length;
    lbImg.style.animation = 'none'; void lbImg.offsetWidth; lbImg.style.animation = '';
    lbImg.src = G[lbIdx].src; lbImg.alt = G[lbIdx].caption;
    lbCap.textContent = G[lbIdx].caption; lbCount.textContent = `${lbIdx + 1} / ${G.length}`;
  }
  function openLightbox(i) { showLb(i); lb.hidden = false; document.body.style.overflow = 'hidden'; clearInterval(autoT); $('#lbClose').focus(); }
  function closeLightbox() { lb.hidden = true; document.body.style.overflow = ''; go(lbIdx); restart(); }
  $('#lbClose').addEventListener('click', closeLightbox);
  $('#lbPrev').addEventListener('click', () => showLb(lbIdx - 1));
  $('#lbNext').addEventListener('click', () => showLb(lbIdx + 1));
  lb.addEventListener('click', e => { if (e.target === lb || e.target.tagName === 'FIGURE') closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showLb(lbIdx - 1);
    if (e.key === 'ArrowRight') showLb(lbIdx + 1);
  });
  let lx = null;
  lb.addEventListener('touchstart', e => { lx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (lx === null) return; const dx = e.changedTouches[0].clientX - lx; lx = null;
    if (Math.abs(dx) > 50) showLb(lbIdx + (dx < 0 ? 1 : -1));
  });

  /* ---------------------------------------------------------------
     LOCATION, CALENDAR, SHARE
     --------------------------------------------------------------- */
  const q = encodeURIComponent(CONFIG.venueAddress);
  $('#mapFrame').src = `https://maps.google.com/maps?q=${q}&z=16&output=embed`;
  $('#dirBtn').href = `https://www.google.com/maps/dir/?api=1&destination=${q}&travelmode=driving`;
  $('#mapBtn').href = `https://www.google.com/maps/search/?api=1&query=${q}`;

  $('#calBtn').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    `&text=${encodeURIComponent(CONFIG.title)}` +
    `&dates=${CONFIG.calendarStart}/${CONFIG.calendarEnd}` +
    `&ctz=${encodeURIComponent(CONFIG.timezone)}` +
    `&details=${encodeURIComponent(CONFIG.details)}` +
    `&location=${q}`;

  const pageUrl = () => (location.protocol.startsWith('http') ? location.href.split('#')[0] : '');
  $('#waBtn').addEventListener('click', e => {
    e.preventDefault();
    const text = CONFIG.shareText + (pageUrl() ? '\n\n' + pageUrl() : '');
    window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener');
  });
  $('#waBtn').href = 'https://wa.me/?text=' + encodeURIComponent(CONFIG.shareText);

  $('#copyBtn').addEventListener('click', async () => {
    const url = pageUrl() || location.href;
    try { await navigator.clipboard.writeText(url); }
    catch {
      const t = document.createElement('textarea'); t.value = url; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch {} t.remove();
    }
    toast('Link copied');
  });

  // smooth in-page scrolling with nav offset
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const el = $(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }));
})();
