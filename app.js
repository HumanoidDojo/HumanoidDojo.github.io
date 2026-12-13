/* ==========================================================================
   HumanoidDojo — Interactive Controller (4-Agent Synthesis + Darkness-to-Dawn)
   ========================================================================== */

(function () {
  const DATA = window.HUMANOIDDOJO_DATA;
  const BASE = window.ASSET_BASE || '';
  const asset = p => (p && !/^https?:|^\//.test(p) ? BASE + p : p);

  const state = {
    heroIndex: 0,
    heroTimer: null,
    heroPaused: false,
    domainFilter: 'ALL',
    track: 'sim',
    rankBy: 'sr',
    sortKey: 'sr',
    sortDir: 'desc',
    typeFilter: 'ALL',
    searchQuery: '',
    highlightedModelId: null,
    lockedModel: null,
    dawnScore: 30.8,
    dawnMode: 'mountain',
    lastBotReactAt: 0
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function reactBot(expr, msg, force = false) {
    const now = Date.now();
    if (!force && now - state.lastBotReactAt < 1800) return;
    state.lastBotReactAt = now;
    const bot = $('#floating-dojo-bot');
    if (!bot || typeof bot.setExpression !== 'function') return;
    bot.setExpression(expr, 2200);
    if (force && typeof bot.hop === 'function') bot.hop();
    if (msg && typeof bot.say === 'function') bot.say(msg, 2400);
  }

  /* ------------------------------------------------------------------------
     1. Whole-Page Darkness-to-Dawn (Daybreak) Sky + Background Starfield Engine
        Drives the ENTIRE /leaderboard/ page luminance & starry backdrop
        directly from active SOTA score (e.g. 44.0) or click-locked model (e.g. 23.0).
     ------------------------------------------------------------------------ */
  function lerp(a, b, t) { return a + (b - a) * t; }
  function lerpRgbArr(c1, c2, t) {
    return [
      Math.round(lerp(c1[0], c2[0], t)),
      Math.round(lerp(c1[1], c2[1], t)),
      Math.round(lerp(c1[2], c2[2], t))
    ];
  }
  function rgbStr(arr, alpha) {
    return alpha === undefined
      ? `rgb(${arr[0]}, ${arr[1]}, ${arr[2]})`
      : `rgba(${arr[0]}, ${arr[1]}, ${arr[2]}, ${alpha})`;
  }

  // 5-keyframe full-page atmospheric sky (0 midnight -> 23 deep night -> 44 pre-dawn -> 72 twilight -> 100 golden twilight dawn; NEVER pure white!)
  const PAGE_SKY_KEYS = [
    { s: 0,   top: [2, 4, 10],     mid: [5, 9, 20],     bot: [9, 15, 30],     glow: [242, 180, 92, 0.00] },
    { s: 23,  top: [5, 10, 23],    mid: [11, 20, 42],   bot: [20, 32, 60],    glow: [242, 180, 92, 0.05] },
    { s: 44,  top: [11, 20, 42],   mid: [20, 35, 66],   bot: [40, 52, 78],    glow: [245, 190, 105, 0.14] },
    { s: 72,  top: [16, 30, 58],   mid: [32, 50, 86],   bot: [72, 66, 86],    glow: [255, 206, 130, 0.25] },
    { s: 100, top: [20, 38, 72],   mid: [42, 62, 100],  bot: [106, 84, 82],   glow: [255, 210, 132, 0.36] }
  ];

  function sampleSkyKey(score) {
    const s = Math.max(0, Math.min(100, score));
    let k0 = PAGE_SKY_KEYS[0], k1 = PAGE_SKY_KEYS[PAGE_SKY_KEYS.length - 1];
    for (let i = 0; i < PAGE_SKY_KEYS.length - 1; i++) {
      if (s >= PAGE_SKY_KEYS[i].s && s <= PAGE_SKY_KEYS[i + 1].s) {
        k0 = PAGE_SKY_KEYS[i];
        k1 = PAGE_SKY_KEYS[i + 1];
        break;
      }
    }
    const f = k1.s === k0.s ? 0 : (s - k0.s) / (k1.s - k0.s);
    return {
      top: lerpRgbArr(k0.top, k1.top, f),
      mid: lerpRgbArr(k0.mid, k1.mid, f),
      bot: lerpRgbArr(k0.bot, k1.bot, f),
      glowA: lerp(k0.glow[3], k1.glow[3], f),
      glowRgb: lerpRgbArr(k0.glow, k1.glow, f)
    };
  }

  let pageCosmos = null;

  function initPageCosmos() {
    const canvas = $('#lb-cosmos-canvas');
    if (!canvas || pageCosmos) return;
    const ctx = canvas.getContext('2d');
    let W = 0, H = 0, dpr = 1;
    let curScore = 30.8, tgtScore = 30.8;

    // Deterministic seeded PRNG for 280 crisp stars across viewport
    let seed = 20261208;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const palette = [
      '255, 244, 224', // champagne gold
      '230, 240, 255', // crisp ice-white
      '196, 220, 255', // sapphire blue
      '255, 226, 176'  // warm dawn gold
    ];
    const stars = Array.from({ length: 280 }, () => ({
      x: rand(),
      y: rand(),
      r: 0.55 + Math.pow(rand(), 2.2) * 1.65,
      baseA: 0.22 + rand() * 0.72,
      spd: 0.7 + rand() * 2.1,
      ph: rand() * Math.PI * 2,
      col: palette[Math.floor(rand() * palette.length)],
      fadeOut: 32 + rand() * 52, // dimmer stars vanish earlier as dawn breaks
      twinkleCross: rand() > 0.91
    }));

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    let lastTs = performance.now();
    let lastTheme = '';

    function frame(now) {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const diff = tgtScore - curScore;
      if (Math.abs(diff) < 0.04) curScore = tgtScore;
      else curScore += diff * Math.min(1, dt * 6.5);

      const s = Math.max(0, Math.min(100, curScore));
      const sky = sampleSkyKey(s);

      // Always preserve deep obsidian starry-glass page chrome (never flash to harsh pure white!)
      if (lastTheme !== 'night') {
        lastTheme = 'night';
        document.body.dataset.lbTheme = 'night';
      }
      document.documentElement.style.setProperty('--lb-dawn-s', s.toFixed(1));

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // 1. Full-viewport atmospheric gradient
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, rgbStr(sky.top));
      g.addColorStop(0.56, rgbStr(sky.mid));
      g.addColorStop(1, rgbStr(sky.bot));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      // 2. Subtle Milky Way diagonal nebula band (fades out as dawn rises)
      const mwVis = s <= 0 ? 1.0 : s >= 70 ? 0.0 : Math.pow(1 - s / 70, 1.25);
      if (mwVis > 0.01) {
        ctx.save();
        ctx.translate(W * 0.52, H * 0.34);
        ctx.rotate(-0.34);
        const neb = ctx.createRadialGradient(0, 0, 10, 0, 0, Math.max(W, H) * 0.58);
        neb.addColorStop(0, `rgba(116, 152, 224, ${(0.11 * mwVis).toFixed(4)})`);
        neb.addColorStop(0.38, `rgba(186, 162, 128, ${(0.055 * mwVis).toFixed(4)})`);
        neb.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.scale(1.6, 0.42);
        ctx.fillStyle = neb;
        ctx.fillRect(-W, -H, W * 2, H * 2);
        ctx.restore();
      }

      // 3. Warm golden pre-dawn horizon aura at 25–85 pts
      if (sky.glowA > 0.004) {
        const hg = ctx.createRadialGradient(W * 0.55, H * 0.96, 20, W * 0.55, H * 0.96, Math.max(W, H) * 0.72);
        hg.addColorStop(0, rgbStr(sky.glowRgb, sky.glowA.toFixed(3)));
        hg.addColorStop(0.5, rgbStr(sky.glowRgb, (sky.glowA * 0.35).toFixed(3)));
        hg.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = hg;
        ctx.fillRect(0, 0, W, H);
      }

      // 4. Twinkling starfield across the entire Leaderboard backdrop
      if (mwVis > 0.01) {
        const tSec = now * 0.001;
        for (let i = 0; i < stars.length; i++) {
          const st = stars[i];
          const vis = Math.max(0, Math.min(1, (st.fadeOut - s) / 24));
          if (vis <= 0.01) continue;
          // Gentle slow celestial drift
          const sx = ((st.x + tSec * 0.00055) % 1) * W;
          const sy = st.y * H;
          // Slightly dimmer stars near the lit lower horizon at mid-scores
          const yAtten = 1 - Math.max(0, (st.y - 0.55) / 0.45) * (s / 80) * 0.7;
          const tw = 0.62 + 0.38 * Math.sin(tSec * st.spd + st.ph);
          const a = Math.max(0, Math.min(1, st.baseA * vis * tw * yAtten * Math.min(1, mwVis * 1.15)));
          if (a < 0.015) continue;

          ctx.fillStyle = `rgba(${st.col}, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, st.r, 0, Math.PI * 2);
          ctx.fill();

          if (st.twinkleCross && a > 0.35) {
            const len = st.r * 3.8;
            ctx.strokeStyle = `rgba(${st.col}, ${(a * 0.45).toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(sx - len, sy);
            ctx.lineTo(sx + len, sy);
            ctx.moveTo(sx, sy - len);
            ctx.lineTo(sx, sy + len);
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    pageCosmos = {
      setTarget(val) { tgtScore = Math.max(0, Math.min(100, Number(val) || 0)); },
      snap(val) {
        const v = Math.max(0, Math.min(100, Number(val) || 0));
        curScore = v;
        tgtScore = v;
      }
    };
  }

  function applyDawnLuminance(rawScore) {
    const s = Math.max(0, Math.min(100, Number(rawScore) || 0));
    state.dawnScore = s;
    const t = s / 100;
    const bg = $('#solar-bg-img');
    const badge = $('#dawn-stage-badge');

    if (pageCosmos) pageCosmos.setTarget(s);
    if (bg) {
      const bright = lerp(0.92, 1.14, t).toFixed(2);
      bg.style.filter = `brightness(${bright})`;
    }

  }

  function updateLockResetPill() {
    const pill = $('#dawn-lock-reset');
    if (pill) {
      if (state.lockedModel) {
        pill.textContent = `${state.lockedModel.model} ×`;
        pill.hidden = false;
      } else {
        pill.hidden = true;
      }
    }
    $$('tr[data-row-id]').forEach(tr => {
      tr.classList.toggle('is-locked', Boolean(state.lockedModel && tr.dataset.rowId === state.lockedModel.id));
    });
  }

  function initLeaderboardLiveClock() {
    const el = $('#lb-live-clock-text');
    if (!el) return;
    const MONTHS = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    const pad2 = n => String(n).padStart(2, '0');
    const render = () => {
      const nowUtc8 = new Date(Date.now() + 8 * 3600 * 1000);
      const mon = MONTHS[nowUtc8.getUTCMonth()];
      const day = nowUtc8.getUTCDate();
      const yr = nowUtc8.getUTCFullYear();
      const hh = pad2(nowUtc8.getUTCHours());
      const mm = pad2(nowUtc8.getUTCMinutes());
      const ss = pad2(nowUtc8.getUTCSeconds());
      el.textContent = `${mon} ${day}, ${yr} · ${hh}:${mm}:${ss} (UTC+8)`;
    };
    render();
    setInterval(render, 1000);
  }

  function toggleLockedModel(row, track) {
    if (!row) return;
    // If clicking a row on a different board, switch Frontier to that track first
    if (track && track !== state.track) {
      state.lockedModel = null;
      selectTrack(track, false);
    }
    if (state.lockedModel && state.lockedModel.id === row.id) {
      clearLockedModel();
      return;
    }
    state.lockedModel = row;
    state.highlightedModelId = row.id;
    const m = state.track === 'real' ? 'score' : state.rankBy;
    const val = Number(row[m] ?? row.score ?? 0);
    if (solar3D && typeof solar3D.setLockedModel === 'function') {
      solar3D.setLockedModel(row.id);
    }
    applyDawnLuminance(val);
    updateLockResetPill();
  }

  function clearLockedModel() {
    state.lockedModel = null;
    state.highlightedModelId = null;
    const m = state.track === 'real' ? 'score' : state.rankBy;
    const top = getTrackTopScore(state.track, m);
    if (solar3D && typeof solar3D.setLockedModel === 'function') {
      solar3D.setLockedModel(null);
    }
    applyDawnLuminance(top);
    updateLockResetPill();
  }

  /* ------------------------------------------------------------------------
     2. RoboDojo Peek Hero Carousel (Pause-on-hover + Keyboard + Swipe)
     ------------------------------------------------------------------------ */
  function renderHero() {
    if (!$('#hero-slides')) return;
    const slides = DATA.hero;
    $('#hero-slides').innerHTML = slides
      .map((s, idx) => `
        <div class="hero-slide ${idx === state.heroIndex ? 'active' : ''}">
          <img src="${asset(s.image)}" alt="${s.alt}" />
          <div class="hero-scrim"></div>
          <div class="hero-overlay-copy">
            <h1 class="hero-title">${s.title}</h1>
            <p class="hero-subtitle">${s.subtitle}</p>
            <p class="hero-kicker">${s.badge}</p>
            <a class="hero-learn-btn" href="#home-paper">Learn more →</a>
          </div>
        </div>`)
      .join('');

    $('#hero-dots').innerHTML = slides
      .map((_, idx) => `<button class="carousel-dot ${idx === state.heroIndex ? 'active' : ''}" data-dot="${idx}" aria-label="Slide ${idx + 1}" type="button"></button>`)
      .join('');

    $$('[data-dot]').forEach(dot => {
      dot.addEventListener('click', () => {
        const index = Number(dot.dataset.dot);
        const nextIndex = (state.heroIndex + 1) % slides.length;
        goToHero(index, index === nextIndex ? 1 : -1);
      });
    });

    updateHeroActive();
  }

  function updateHeroActive() {
    if (!$('#peek-left-img')) return;
    const slides = DATA.hero;
    const len = slides.length;
    $$('.hero-slide').forEach((el, idx) => el.classList.toggle('active', idx === state.heroIndex));
    $$('.carousel-dot').forEach((el, idx) => el.classList.toggle('active', idx === state.heroIndex));

    const prevIdx = (state.heroIndex - 1 + len) % len;
    const nextIdx = (state.heroIndex + 1) % len;
    $('#peek-left-img').src = asset(slides[prevIdx].image);
    $('#peek-right-img').src = asset(slides[nextIdx].image);
  }

  function goToHero(index, direction) {
    resetHeroTimer();
    const card = $('.hero-main-card');
    const wrapper = card.parentElement;
    if (index === state.heroIndex || wrapper.classList.contains('hero-is-moving')) return;

    const entrySide = $(direction > 0 ? '#hero-peek-right' : '#hero-peek-left');
    if (!entrySide.offsetWidth || !wrapper.animate ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      state.heroIndex = index;
      updateHeroActive();
      return;
    }

    const exitSide = $(direction > 0 ? '#hero-peek-left' : '#hero-peek-right');
    const origin = wrapper.getBoundingClientRect();
    const slot = element => {
      const rect = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return {
        transform: `translate(${rect.left - origin.left}px, ${rect.top - origin.top}px)`,
        width: `${rect.width}px`,
        height: `${rect.height}px`,
        borderRadius: style.borderRadius,
        boxShadow: style.boxShadow,
        opacity: Number(style.opacity)
      };
    };
    const center = slot(card);
    const entry = slot(entrySide);
    const exit = slot(exitSide);
    const outside = (position, side) => {
      const rect = side.getBoundingClientRect();
      const offset = Math.sign(rect.left - card.getBoundingClientRect().left);
      const gap = parseFloat(getComputedStyle(wrapper).columnGap) || 0;
      const x = rect.left - origin.left + offset * (rect.width + gap);
      return {
        ...position,
        transform: `translate(${x}px, ${rect.top - origin.top}px)`,
        opacity: 0
      };
    };

    const slides = $$('.hero-slide', card);
    const previousPreview = (state.heroIndex - direction + slides.length) % slides.length;
    const nextPreview = (index + direction + slides.length) % slides.length;
    const timing = { duration: 680, easing: 'cubic-bezier(0.22, 0.72, 0.26, 1)', fill: 'both' };
    const movingCards = [];

    function moveSlide(slide, from, to, role) {
      const movingCard = document.createElement('div');
      movingCard.className = 'hero-moving-card';
      movingCard.dataset.motionRole = role;
      movingCard.inert = true;
      const image = $('img', slide).cloneNode();
      movingCard.append(image, $('.hero-scrim', slide).cloneNode());

      const fromCenter = from === center;
      const toCenter = to === center;
      const shade = main => ({ filter: main ? 'brightness(0.76)' : 'brightness(0.8)' });
      const scrim = main => ({ opacity: main ? 1 : 0 });
      wrapper.append(movingCard);
      movingCards.push(movingCard);
      image.animate([shade(fromCenter), shade(toCenter)], timing);
      $('.hero-scrim', movingCard).animate([scrim(fromCenter), scrim(toCenter)], timing);
      return movingCard.animate([from, to], timing);
    }

    wrapper.classList.add('hero-is-moving');
    moveSlide(slides[previousPreview], exit, outside(exit, exitSide), 'leaving');
    moveSlide(slides[nextPreview], outside(entry, entrySide), entry, 'arriving');
    moveSlide(slides[state.heroIndex], center, exit, 'shrinking');
    const motion = moveSlide(slides[index], entry, center, 'expanding');

    const copyLayer = document.createElement('div');
    copyLayer.className = 'hero-moving-card hero-stationary-copy';
    copyLayer.inert = true;
    Object.assign(copyLayer.style, {
      transform: center.transform,
      width: center.width,
      height: center.height,
      borderRadius: center.borderRadius
    });
    wrapper.append(copyLayer);
    const outgoingCopy = $('.hero-overlay-copy', slides[state.heroIndex]).cloneNode(true);
    const incomingCopy = $('.hero-overlay-copy', slides[index]).cloneNode(true);
    copyLayer.append(outgoingCopy, incomingCopy);
    outgoingCopy.animate([{ opacity: 1 }, { opacity: 0, offset: 0.28 }, { opacity: 0 }], timing);
    incomingCopy.animate([{ opacity: 0 }, { opacity: 0, offset: 0.42 }, { opacity: 1 }], timing);

    const finishOnResize = () => motion.finish();
    window.addEventListener('resize', finishOnResize);
    const finish = () => {
      window.removeEventListener('resize', finishOnResize);
      state.heroIndex = index;
      updateHeroActive();
      movingCards.forEach(element => element.remove());
      copyLayer.remove();
      // Apply the new active slide with its crossfade disabled before revealing the cards.
      void card.offsetWidth;
      wrapper.classList.remove('hero-is-moving');
    };
    motion.finished.then(finish, finish);
  }

  function stepHero(delta) {
    const len = DATA.hero.length;
    goToHero((state.heroIndex + delta + len) % len, delta);
  }

  function resetHeroTimer() {
    if (!$('#hero-slides')) return;
    clearInterval(state.heroTimer);
    if (!state.heroPaused) {
      state.heroTimer = setInterval(() => stepHero(1), 6500);
    }
  }

  /* ------------------------------------------------------------------------
     3. Paper Metadata, 15 Affiliations, News, Real-Eval & Key Findings
     ------------------------------------------------------------------------ */
  function renderStaticSections() {
    if ($('#authors-list')) {
      $('#authors-list').innerHTML = DATA.authors
        .map((a, i) => `<span class="author-token">${a}${i < DATA.authors.length - 1 ? ',' : ''}</span>`)
        .join('');
    }
    if ($('#uni-grid')) {
      $('#uni-grid').innerHTML = DATA.universities
        .map((f, i) => `<img class="uni-logo" src="${asset('assets/universities/' + f)}" alt="${DATA.affiliations[i] || 'Institution'}" title="${DATA.affiliations[i] || ''}" loading="lazy" />`)
        .join('');
    }
    if ($('#affil-text')) {
      $('#affil-text').innerHTML = DATA.affiliations
        .map(a => `<span class="affil-token">${a}</span>`)
        .join('');
    }

    if ($('#news-list')) {
      $('#news-list').innerHTML = DATA.news
        .map(n => {
          const d = new Date(n.date + 'T00:00:00');
          const monthDay = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
          const yr = d.getFullYear();
          return `
            <div class="news-item ${n.latest ? 'latest' : ''}">
              <div>
                <div class="news-date-main">${monthDay}</div>
                <div class="news-date-yr">${yr}</div>
              </div>
              <div class="news-track"><span class="news-dot"></span></div>
              <div class="news-body">${n.en}</div>
            </div>`;
        })
        .join('');
    }

    if ($('#lb-news-list') && Array.isArray(DATA.leaderboardNews)) {
      $('#lb-news-list').innerHTML = DATA.leaderboardNews
        .map(item => `
          <div class="lb-news-row${item.latest ? ' is-latest' : ''}">
            <span class="lb-news-dot" aria-hidden="true"></span>
            <span class="lb-news-date">${item.date}</span>
            <span class="lb-news-text">${item.en}</span>
          </div>`)
        .join('');
    }

    if ($('#arena-specs')) {
      $('#arena-specs').innerHTML = DATA.arenaSpecs
        .map(sp => `
          <div class="spec-tile">
            <div class="spec-tile-label">${sp.label}</div>
            <div class="spec-tile-val">${sp.val}</div>
            <div class="spec-tile-sub">${sp.sub}</div>
          </div>`)
        .join('');
    }

    if ($('#findings-grid')) {
      $('#findings-grid').innerHTML = DATA.keyFindings
        .map(f => `
          <div class="finding-card">
            <div class="finding-tag">${f.tag}</div>
            <div class="finding-stat">${f.stat}</div>
            <p class="finding-desc">${f.desc}</p>
          </div>`)
        .join('');
    }

    if ($('#pill-wall')) {
      $('#pill-wall').innerHTML = DATA.ecosystemPills
        .map(p => `<span class="eco-pill">${p}</span>`)
        .join('');
    }

    if ($('#bibtex-code')) $('#bibtex-code').textContent = DATA.bibtex;

    [$('#inline-dojo-bot'), $('#floating-dojo-bot')].forEach(bot => {
      if (bot && typeof bot.setMessages === 'function') {
        bot.setMessages(DATA.mascotQuips);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. 3-Row Video Task Marquee + Domain Filter + Safe Modal Video Lifecycle
     ------------------------------------------------------------------------ */
  let taskVideoObserver = null;
  let benchmarkSectionVisible = false;
  let benchmarkSectionObserver = null;

  function ensureBenchmarkObserver() {
    const sec = $('#benchmark');
    if (!sec || benchmarkSectionObserver || typeof IntersectionObserver === 'undefined') return;
    benchmarkSectionObserver = new IntersectionObserver(entries => {
      benchmarkSectionVisible = entries.some(e => e.isIntersecting);
      $$('.marquee-track, .task-filtered-track', sec).forEach(tr => {
        tr.style.animationPlayState = benchmarkSectionVisible ? '' : 'paused';
      });
      if (!benchmarkSectionVisible) {
        $$('video.task-card-img', sec).forEach(v => {
          if (!v.paused) v.pause();
        });
      }
    }, { rootMargin: '220px 0px' });
    benchmarkSectionObserver.observe(sec);
  }

  function observeTaskVideos(root) {
    if (!root) return;
    ensureBenchmarkObserver();
    const vids = $$('video.task-card-img', root);
    if (!vids.length) return;
    const activateVideo = v => {
      if (!v.getAttribute('src') && v.dataset.src) {
        v.src = v.dataset.src;
        v.load();
      }
      if (v.paused) v.play().catch(() => {});
    };
    if (typeof IntersectionObserver === 'undefined') {
      vids.forEach(activateVideo);
      return;
    }
    if (!taskVideoObserver) {
      taskVideoObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          const v = entry.target;
          if (entry.isIntersecting) {
            activateVideo(v);
          } else {
            if (!v.paused) v.pause();
          }
        });
      }, { rootMargin: '140px 180px' });
    }
    vids.forEach(v => taskVideoObserver.observe(v));
  }

  function cardHTML(item) {
    const diffShort = item.diff ? item.diff.split(' ')[0] : '';
    return `
      <button class="task-card" data-task-id="${item.id}" type="button">
        ${
          item.video
            ? `<video class="task-card-img" loop muted playsinline preload="none" poster="${asset(item.img)}" data-src="${asset(item.video)}?v=20261213v2"></video>`
            : `<img class="task-card-img" src="${asset(item.img)}" alt="${item.id}" loading="lazy" />`
        }
        <div class="task-card-overlay">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;width:100%;">
            <span class="task-cat">${item.cat}</span>
            ${diffShort ? `<span class="task-cat" style="background:rgba(15,23,42,0.68);color:#fff;font-family:var(--font-mono);">${diffShort}</span>` : ''}
          </div>
          <div class="task-name">${item.id}</div>
        </div>
      </button>`;
  }

  function bindTaskClicks(root) {
    const allTasks = [...(DATA.allTasks || []), ...DATA.tasksRow1, ...DATA.tasksRow2, ...DATA.tasksRow3];
    $$('.task-card', root).forEach(btn => {
      btn.addEventListener('click', () => {
        const task = allTasks.find(x => x.id === btn.dataset.taskId);
        if (task) openTaskModal(task);
      });
    });
    observeTaskVideos(root);
  }

  function renderTasks() {
    if (!$('#marquee-row-1')) return;
    const loop = arr => [...arr, ...arr, ...arr, ...arr].map(cardHTML).join('');
    $('#marquee-row-1').innerHTML = loop(DATA.tasksRow1);
    $('#marquee-row-2').innerHTML = loop(DATA.tasksRow2);
    $('#marquee-row-3').innerHTML = loop(DATA.tasksRow3);
    bindTaskClicks($('#marquee-wrapper'));
  }

  function applyDomainFilter(domain) {
    state.domainFilter = domain;
    $$('.domain-pill').forEach(p => p.classList.toggle('active', p.dataset.domain === domain));
    const marquee = $('#marquee-wrapper');
    const grid = $('#task-filtered-grid');

    if (domain === 'ALL') {
      marquee.hidden = false;
      grid.hidden = true;
      grid.innerHTML = '';
    } else {
      const pool = DATA.allTasks && DATA.allTasks.length ? DATA.allTasks : [...DATA.tasksRow1, ...DATA.tasksRow2, ...DATA.tasksRow3];
      const filtered = pool.filter(t => t.cat === domain);
      marquee.hidden = true;
      grid.hidden = false;
      grid.innerHTML = `<div class="task-filtered-track">${[...filtered, ...filtered].map(cardHTML).join('')}</div>`;
      bindTaskClicks(grid);
    }
  }

  function openTaskModal(task) {
    $('#modal-title').textContent = task.id;
    $('#modal-img-wrap').innerHTML = task.video
      ? `<video id="modal-video" autoplay loop muted playsinline controls poster="${asset(task.img)}" style="width:100%;display:block;background:#0f172a;"><source src="${asset(task.video)}?v=20261213v2" type="video/mp4" /></video>`
      : `<img src="${asset(task.img)}" alt="${task.id}" style="width:100%;display:block;" />`;
    $('#modal-desc').textContent = task.en;
    $('#modal-meta').innerHTML = `
      <div class="spec-tile"><div class="spec-tile-label">Environment</div><div class="spec-tile-val">${task.cat}</div></div>
      <div class="spec-tile"><div class="spec-tile-label">Difficulty</div><div class="spec-tile-val">${task.diff}</div></div>
      <div class="spec-tile"><div class="spec-tile-label">Scoring Stages</div><div class="spec-tile-val">${task.horizon}</div></div>
      <div class="spec-tile"><div class="spec-tile-label">Completion Condition</div><div class="spec-tile-val" style="font-size:12.5px">${task.metrics}</div></div>
    `;
    $('#task-modal').classList.add('open');
    reactBot('curious', `Inspecting ${task.id.split(' · ')[0]} 🔍`);
  }

  function closeTaskModal() {
    const vid = $('#modal-video');
    if (vid) { vid.pause(); vid.removeAttribute('src'); vid.load(); }
    $('#modal-img-wrap').innerHTML = '';
    $('#task-modal').classList.remove('open');
  }

  /* ------------------------------------------------------------------------
     5. Dynamic Per-Track Leaderboard + Dawn Mountain + Tooltips
     ------------------------------------------------------------------------ */
  function getFilteredRows() {
    const raw = state.track === 'tac'
      ? getTacRowsForHand((multiBoardStates && multiBoardStates.tac && multiBoardStates.tac.hand) || 'dex3')
      : (DATA.leaderboard[state.track] || []);
    const q = state.searchQuery.trim().toLowerCase();
    return raw
      .filter(r => {
        if (state.typeFilter !== 'ALL' && r.type !== state.typeFilter) return false;
        if (q && !r.model.toLowerCase().includes(q) && !r.contributor.toLowerCase().includes(q)) return false;
        return true;
      })
      .sort((a, b) => {
        const av = a[state.sortKey] ?? -1;
        const bv = b[state.sortKey] ?? -1;
        return state.sortDir === 'desc' ? bv - av : av - bv;
      });
  }

  function fmtSceneCell(ps, sr) {
    if (ps === null || ps === undefined) return '<span style="color:var(--soft);">—</span>';
    if (typeof sr === 'number') {
      return `<span class="sr-val">${sr.toFixed(1)}</span><span class="sr-ps-sep">/</span><span>${ps.toFixed(1)}</span>`;
    }
    return `${ps.toFixed(1)}%`;
  }

  function getActiveSchema(track) {
    const base = DATA.trackSchemas[track];
    if (track === 'tac') {
      const hand = (multiBoardStates && multiBoardStates.tac && multiBoardStates.tac.hand) || 'dex3';
      return hand === 'wuji'
        ? { ...base, c1: 'S01', c2: 'S02', c3: 'S03', c4: 'S04', scoreLabel: 'Wuji PS', srLabel: 'Wuji SR' }
        : { ...base, c1: 'I01', c2: 'H05', c3: 'O03', c4: 'R06', scoreLabel: 'Dex3-1 PS', srLabel: 'Dex3-1 SR' };
    }
    return base;
  }

  function showMountainTooltip(row, rank, xPct, yPct, dockInfo) {
    const tip = $('#mountain-tooltip');
    const schema = getActiveSchema(state.track);
    // Position tooltip side-by-side right next to the hovered label on the same eye-line,
    // avoiding BOTH vertical blocking of other models AND far opposite-corner eye travel!
    const dockRight = dockInfo ? dockInfo.side === 'right' : (state.track === 'sim' || state.track === 'dex');
    const edgePct = dockInfo ? dockInfo.edgePct : 44;
    const topPct = dockInfo ? dockInfo.yPct : Math.max(26, Math.min(76, yPct));
    tip.classList.remove('flip-below', 'dock-sky-left', 'dock-sky-right', 'dock-beside-left', 'dock-beside-right');
    tip.style.top = `${topPct.toFixed(1)}%`;
    if (dockRight) {
      tip.style.left = `${edgePct.toFixed(1)}%`;
      tip.style.right = 'auto';
      tip.classList.add('dock-beside-right');
    } else {
      tip.style.right = `${edgePct.toFixed(1)}%`;
      tip.style.left = 'auto';
      tip.classList.add('dock-beside-left');
    }
    const pair = (ps, sr) => {
      if (ps === null || ps === undefined) return null;
      return typeof sr === 'number' ? `${sr.toFixed(1)} / ${ps.toFixed(1)}` : `${ps.toFixed(1)}%`;
    };
    const items = [
      schema.c1 ? [schema.c1, pair(row.c1, row.c1sr)] : null,
      schema.c2 ? [schema.c2, pair(row.c2, row.c2sr)] : null,
      schema.c3 ? [schema.c3, pair(row.c3, row.c3sr)] : null,
      schema.c4 ? [schema.c4, pair(row.c4, row.c4sr)] : null,
      schema.c5 ? [schema.c5, pair(row.c5, row.c5sr)] : null,
      schema.c6 ? [schema.c6, pair(row.c6, row.c6sr)] : null,
      schema.c7 ? [schema.c7, pair(row.c7, row.c7sr)] : null,
      schema.c8 ? [schema.c8, pair(row.c8, row.c8sr)] : null
    ].filter(x => x && x[1] !== null);
    tip.innerHTML = `
      <div class="mt-head">
        <strong class="mt-title"><span class="mt-rank">#${rank}</span> ${row.model}</strong>
        <span class="mt-type type-${row.type}">${row.type}</span>
      </div>
      <div class="mt-kpi">
        <span>${schema.srLabel}: <strong>${row.sr.toFixed(1)}%</strong></span>
        <span class="mt-dot">·</span>
        <span>${schema.scoreLabel}: <strong>${row.score.toFixed(1)}</strong></span>
      </div>
      <div class="mt-grid">
        ${items.map(([k, v]) => `<span><em class="mt-k">${k}:</em> ${v}</span>`).join('')}
      </div>`;
    tip.classList.add('visible');
  }

  function hideMountainTooltip() {
    $('#mountain-tooltip').classList.remove('visible');
  }

  function bindPinInteractions(container, sorted, rows, metric, topScore) {
    $$('.mountain-pin', container).forEach(pin => {
      const row = sorted.find(r => r.id === pin.dataset.pinId);
      pin.addEventListener('mouseenter', () => {
        if (!row) return;
        showMountainTooltip(row, pin.dataset.rank, Number(pin.dataset.x), Number(pin.dataset.y));
        applyDawnLuminance(row[metric]);
        const orb = $(`#orbit-${row.id}`);
        const ray = $(`#ray-${row.id}`);
        if (orb) orb.classList.add('active');
        if (ray) ray.classList.add('active');
      });
      pin.addEventListener('mouseleave', () => {
        hideMountainTooltip();
        applyDawnLuminance(topScore);
        if (row) {
          const orb = $(`#orbit-${row.id}`);
          const ray = $(`#ray-${row.id}`);
          if (orb) orb.classList.remove('active');
          if (ray) ray.classList.remove('active');
        }
      });
      pin.addEventListener('click', () => {
        state.highlightedModelId = pin.dataset.pinId;
        renderTable(rows);
        if (row) openModelHomepage(row);
      });
    });
  }

  const MODEL_LOGOS = {
    'xiaomi-r1': 'assets/models/xiaomi.svg',
    'fastwam': 'assets/models/marslab.png',
    'pi05': 'assets/models/pi05.png',
    'xr1': 'assets/models/xr1.png',
    'psi0': 'assets/models/psi0.png',
    'gpt6-astra': 'assets/models/openai.png',
    'groot17': 'assets/models/nvidia.png',
    'groot': 'assets/models/nvidia.png'
  };

  const MODEL_URLS = {
    'xiaomi-r1': 'https://robotics.xiaomi.com/robot-static-resource/xiaomi-robotics-1/',
    'fastwam': 'https://yuantianyuan01.github.io/FastWAM/',
    'pi05': 'https://www.physicalintelligence.company/blog/pi05',
    'xr1': 'https://github.com/Open-X-Humanoid/XR-1',
    'psi0': 'https://psi-lab.ai/Psi0/',
    'gpt6-astra': 'https://openai.com/',
    'groot17': 'https://www.nvidia.com/en-us/industries/robotics/isaac-groot/',
    'groot': 'https://www.nvidia.com/en-us/industries/robotics/isaac-groot/'
  };

  function getModelLogo(id) {
    const base = id.replace(/-(dex3|wuji)?-?(dex|tac0|tac1|real)$/, '');
    const raw = MODEL_LOGOS[id] || MODEL_LOGOS[base] || '';
    return raw ? asset(raw) : '';
  }

  function getModelUrl(id) {
    const base = id.replace(/-(dex3|wuji)?-?(dex|tac0|tac1|real)$/, '');
    return MODEL_URLS[id] || MODEL_URLS[base] || '';
  }

  function openModelHomepage(row) {
    if (!row) return;
    const url = row.url || getModelUrl(row.id);
    if (url) window.open(url, '_blank', 'noopener,noreferrer');
  }

  let solar3D = null;

  function getTrackTopScore(trackKey, preferredMetric) {
    const raw = trackKey === 'tac'
      ? getTacRowsForHand(multiBoardStates.tac.hand)
      : (DATA.leaderboard[trackKey] || []);
    const m = trackKey === 'real' ? 'score' : (preferredMetric || 'score');
    if (!raw.length) return 0;
    return Math.max(...raw.map(r => Number(r[m]) || 0));
  }

  function renderAllDawnViews(sorted, rows, metric, topScore) {
    if (!solar3D && window.Solar3DStage) {
      solar3D = new window.Solar3DStage(
        $('#view-mountain'),
        $('#solar-3d-canvas'),
        $('#mountain-pins'),
        {
          onHover: (row, rank, xPct, yPct, dockInfo) => {
            showMountainTooltip(row, rank, xPct, yPct, dockInfo);
          },
          onLeave: () => {
            hideMountainTooltip();
          },
          onScoreFrame: liveScore => {
            if (pageCosmos) pageCosmos.setTarget(liveScore);
          },
          onClick: row => {
            toggleLockedModel(row, state.track);
          },
          onSelectTrack: trackKey => {
            state.lockedModel = null;
            selectTrack(trackKey, true);
            reactBot('curious', `Switched to ${DATA.trackSchemas[state.track].title.split(' (')[0]}`);
          }
        }
      );
    }
    if (solar3D) {
      solar3D.setData(sorted, metric, getModelLogo, {
        track: state.track,
        tacHand: multiBoardStates.tac.hand,
        allTrackTops: {
          sim: getTrackTopScore('sim', metric),
          dex: getTrackTopScore('dex', metric),
          tac: getTrackTopScore('tac', metric),
          real: getTrackTopScore('real', 'score')
        }
      });
    }
  }

  function applyDawnMode(mode) {
    state.dawnMode = mode;
    $$('.dawn-mode-btn').forEach(b => b.classList.toggle('active', b.dataset.dawnMode === mode));
    ['mountain', 'horizon', 'ladder', 'stage'].forEach(m => {
      const el = $(`#view-${m}`);
      if (!el) return;
      const show = m === mode;
      el.hidden = !show;
      el.style.display = show ? (m === 'ladder' ? 'flex' : 'block') : 'none';
    });
    hideMountainTooltip();
  }

  function getTacRowsForHand(hand) {
    const base = DATA.leaderboard.tac || [];
    if (hand === 'wuji') {
      return base.map(r => ({
        ...r,
        score: r.c2,
        sr: r.c2sr,
        ...(r.wujiTasks || {})
      }));
    }
    return base.map(r => ({
      ...r,
      score: r.c1,
      sr: r.c1sr,
      ...(r.dex3Tasks || {})
    }));
  }

  function getSecondaryMetric(primaryKey, isReal) {
    if (isReal) return null;
    if (primaryKey === 'sr') return 'score';
    if (primaryKey === 'score') return 'sr';
    if (typeof primaryKey === 'string' && /^c\d+$/.test(primaryKey)) return primaryKey + 'sr';
    return 'score';
  }

  function compareRowsDesc(a, b, primaryKey, isReal) {
    const pa = Number(a[primaryKey] ?? -1);
    const pb = Number(b[primaryKey] ?? -1);
    if (Math.abs(pb - pa) > 1e-6) return pb - pa;
    const secKey = getSecondaryMetric(primaryKey, isReal);
    if (secKey) {
      const sa = Number(a[secKey] ?? -1);
      const sb = Number(b[secKey] ?? -1);
      if (Math.abs(sb - sa) > 1e-6) return sb - sa;
    }
    return 0;
  }

  function buildTrueRankMap(rows, primaryKey, isReal) {
    const map = new Map();
    const ordered = [...rows].sort((a, b) => compareRowsDesc(a, b, primaryKey, isReal));
    let prevRow = null;
    let prevRank = 1;
    ordered.forEach((row, idx) => {
      const rk = (prevRow && compareRowsDesc(prevRow, row, primaryKey, isReal) === 0) ? prevRank : (idx + 1);
      prevRow = row;
      prevRank = rk;
      map.set(row.id, rk);
    });
    return map;
  }

  function renderLeaderboard() {
    const multiRoot = $('#lb-multi-root');
    if (multiRoot) {
      // Sync top Frontier Tac Hand toggle (Dex3-1 | Wuji Hand) when Tac track is active
      const fTacHand = $('#frontier-tac-hand');
      if (fTacHand) {
        fTacHand.hidden = state.track !== 'tac';
        $$('[data-frontier-hand]', fTacHand).forEach(b => {
          b.classList.toggle('active', b.dataset.frontierHand === multiBoardStates.tac.hand);
        });
      }
      // Update top Frontier 2D visualizer for currently active state.track
      const rawRows = state.track === 'tac'
        ? getTacRowsForHand(multiBoardStates.tac.hand)
        : (DATA.leaderboard[state.track] || []);
      if ($('#mountain-count')) $('#mountain-count').textContent = `${rawRows.length} models`;
      const isRealTrack = state.track === 'real';
      const metric = isRealTrack ? 'score' : state.rankBy;
      const sorted = [...rawRows].sort((a, b) => compareRowsDesc(a, b, metric, isRealTrack));
      const topScore = sorted.length ? sorted[0][metric] : 0;
      applyDawnLuminance(topScore);
      if ($('#solar-3d-canvas')) renderAllDawnViews(sorted, rawRows, metric, topScore);
      renderMultiLeaderboards();
      return;
    }

    if (!$('#lb-tbody')) return;
    const fTacHandSingle = $('#frontier-tac-hand');
    if (fTacHandSingle) {
      fTacHandSingle.hidden = state.track !== 'tac';
      $$('[data-frontier-hand]', fTacHandSingle).forEach(b => {
        b.classList.toggle('active', b.dataset.frontierHand === multiBoardStates.tac.hand);
      });
    }
    const rows = getFilteredRows();
    if ($('#mountain-count')) $('#mountain-count').textContent = `${rows.length} models`;

    const isRealSingle = state.track === 'real';
    const metric = isRealSingle ? 'score' : state.rankBy;
    const sorted = [...rows].sort((a, b) => compareRowsDesc(a, b, metric, isRealSingle));
    const topScore = sorted.length ? sorted[0][metric] : 0;
    applyDawnLuminance(topScore);
    if ($('#solar-3d-canvas')) renderAllDawnViews(sorted, rows, metric, topScore);
    renderTable(rows);
  }

  /* Multi-Board Renderer for /leaderboard/ (All 4 Tables Separate + Left Sticky TOC) */
  const multiBoardStates = {
    sim:  { rankBy: 'sr', sortKey: 'sr', sortDir: 'desc', typeFilter: 'ALL', search: '' },
    dex:  { rankBy: 'sr', sortKey: 'sr', sortDir: 'desc', typeFilter: 'ALL', search: '' },
    tac:  { rankBy: 'sr', sortKey: 'sr', sortDir: 'desc', typeFilter: 'ALL', search: '', hand: 'dex3' },
    real: { rankBy: 'score', sortKey: 'score', sortDir: 'desc', typeFilter: 'ALL', search: '' }
  };

  const MULTI_BOARD_META = [
    {
      track: 'sim', anchor: 'main', badge: '40 TASKS · 4 ENVIRONMENTS',
      title: 'HumanoidDojo-Main',
      sub: 'General whole-body loco-manipulation across Apartment, Office, Retail, and Industry (20 episodes/task; SONIC WBC for learned policies, IK + unified decoupled GR00T WBC for GPT-6-Astra).',
      footnote: 'Learned policies trained for 40k steps (BS 128; BS 64 for Xiaomi-Robotics-1). Click any row to inspect 40-task rollouts & stage funnels.'
    },
    {
      track: 'dex', anchor: 'dex', badge: '20-DOF WUJI HAND · 4 TASKS',
      title: 'HumanoidDojo-Dex',
      sub: 'Five-finger dexterous whole-body manipulation in the Store environment without tactile input across S01–S04 (20 episodes/task).',
      footnote: 'S01: Meatball Skewer · S02: Sausage Skewer · S03: Broom & Dustpan · S04: Sugar Cube Pinch.'
    },
    {
      track: 'tac', anchor: 'tac', badge: 'TACTILE TACMAP · 4 TASKS / HAND',
      title: 'HumanoidDojo-Tac',
      sub: 'Tactile-conditioned policies (w/ TacMap) evaluated separately per hand: 3-finger Dex3-1 (I01, H05, O03, R06) and 5-finger Wuji Hand (S01–S04) (20 episodes/task).',
      footnote: 'Each hand average is computed independently across its four tasks.'
    },
    {
      track: 'real', anchor: 'real', badge: 'UNITREE G1 · 4 TASKS',
      title: 'HumanoidDojo-Real',
      sub: 'Physical Unitree G1 deployment with ZED Mini stereo RGB + SONIC WBC across RW1–RW4 (Success Rate %).',
      footnote: 'RW1: Drawer Toy Retrieval · RW2: Cushion to Chair · RW3: Foot-Pedal Bottle Disposal · RW4: Kneel & Lift Loaded Basket.'
    }
  ];

  function renderSingleBoardCard(meta) {
    const t = meta.track;
    const st = multiBoardStates[t];
    const isTac = t === 'tac';
    const hand = isTac ? (st.hand || 'dex3') : 'dex3';
    const schema = getActiveSchema(t);
    const isReal = t === 'real';
    const suf = isReal ? ' (SR)' : ' (SR/PS)';
    const allRows = isTac ? getTacRowsForHand(hand) : (DATA.leaderboard[t] || []);
    const rankMetric = isReal ? 'score' : (st.sortKey || st.rankBy);
    const trueRankMap = buildTrueRankMap(allRows, rankMetric, isReal);

    const filtered = allRows.filter(r => {
      if (st.typeFilter !== 'ALL' && r.type !== st.typeFilter) return false;
      if (st.search.trim()) {
        const q = st.search.trim().toLowerCase();
        if (!`${r.model} ${r.type}`.toLowerCase().includes(q)) return false;
      }
      return true;
    }).sort((a, b) => {
      const cmp = compareRowsDesc(a, b, rankMetric, isReal);
      return st.sortDir === 'desc' ? cmp : -cmp;
    });

    const cols = [
      { key: null, label: 'Rank' },
      { key: null, label: 'Model' },
      { key: null, label: 'Type' }
    ];
    if (isReal) {
      cols.push({ key: 'score', label: schema.scoreLabel });
    } else {
      cols.push({ key: 'sr', label: schema.srLabel });
      cols.push({ key: 'score', label: schema.scoreLabel });
    }
    ['c1', 'c2', 'c3', 'c4'].forEach(k => {
      if (schema[k]) cols.push({ key: k, label: schema[k], sub: isReal ? 'SR' : 'SR / PS' });
    });

    const medals = ['🥇', '🥈', '🥉'];
    const isSrRank = !isReal && (st.sortKey === 'sr' || (st.sortKey !== 'score' && st.rankBy === 'sr'));
    const psClass = isReal ? 'score-cell' : (isSrRank ? 'metric-cell' : 'score-cell');
    const srClass = isSrRank ? 'score-cell' : 'metric-cell';
    const tbodyHtml = filtered.length
      ? filtered.map((r, i) => {
          const extUrl = r.url || getModelUrl(r.id);
          const isLocked = Boolean(state.lockedModel && state.lockedModel.id === r.id);
          const trueRank = trueRankMap.get(r.id) ?? (i + 1);
          return `
          <tr data-row-id="${r.id}" data-row-track="${t}" class="${state.highlightedModelId === r.id ? 'highlighted' : ''}${isLocked ? ' is-locked' : ''}">
            <td class="rank-cell">${trueRank <= 3 ? medals[trueRank - 1] : trueRank}</td>
            <td class="model-cell">${getModelLogo(r.id) ? `<img class="table-model-logo" src="${getModelLogo(r.id)}" alt="" />` : ''}${extUrl ? `<a class="model-ext-link" href="${extUrl}" target="_blank" rel="noopener noreferrer">${r.model}<span class="ext-arrow" aria-hidden="true">↗</span></a>` : r.model}</td>
            <td><span class="type-badge type-${r.type}">${r.type}</span></td>
            ${!isReal ? `<td class="${srClass}">${r.sr.toFixed(1)}%</td>` : ''}
            <td class="${psClass}">${isReal ? r.score.toFixed(1) + '%' : r.score.toFixed(1)}</td>
            ${['c1', 'c2', 'c3', 'c4']
              .filter(k => schema[k])
              .map(k => {
                if (isReal) return `<td class="metric-cell">${r[k] != null ? r[k].toFixed(1) + '%' : '—'}</td>`;
                const psVal = r[k], srVal = r[k + 'sr'];
                if (psVal == null && srVal == null) return `<td class="metric-cell">—</td>`;
                if (isSrRank) {
                  return `<td class="metric-cell"><span class="ps-val">${srVal != null ? srVal.toFixed(1) : '—'}</span><span class="sr-ps-sep">/</span><span class="sr-val">${psVal != null ? psVal.toFixed(1) : '—'}</span></td>`;
                }
                return `<td class="metric-cell">${fmtSceneCell(psVal, srVal)}</td>`;
              })
              .join('')}
          </tr>`;
        }).join('')
      : `<tr><td colspan="${cols.length}" style="text-align:center;padding:24px;color:var(--muted);">No matching models.</td></tr>`;

    return `
      <section class="leaderboard-card lb-board-card lb-anchor-block" id="${meta.anchor}" data-board-track="${t}">
        <div class="lb-board-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <h2 class="lb-board-title">${meta.title}</h2>
          </div>
          <button class="outline-cta lb-sync-frontier-btn" data-sync-frontier="${t}" type="button" style="padding:5px 12px;font-size:11.5px;white-space:nowrap;">
            ${state.track === t ? '● On Frontier' : 'Show on Frontier ↑'}
          </button>
        </div>

        <div class="lb-toolbar">
          <div class="lb-controls">
            ${!isReal ? `
              <span style="font-size:11px;font-weight:700;color:var(--muted)">RANK BY</span>
              <div class="lb-seg">
                <button class="${st.rankBy === 'sr' ? 'active' : ''}" data-b-rankby="sr" data-b-track="${t}" type="button">SR (%)</button>
                <button class="${st.rankBy === 'score' ? 'active' : ''}" data-b-rankby="score" data-b-track="${t}" type="button">Score (PS)</button>
              </div>` : `<span style="font-family:var(--font-mono);font-size:11px;color:var(--muted);font-weight:600;">RANKED BY AVG SUCCESS RATE (%)</span>`}
            ${t === 'sim' ? `
              <span style="font-size:11px;font-weight:700;color:var(--muted);margin-left:6px;">TYPE</span>
              <select class="lb-select" data-b-type="${t}" aria-label="Filter Main by type">
                <option value="ALL" ${st.typeFilter === 'ALL' ? 'selected' : ''}>All</option>
                <option value="VLA" ${st.typeFilter === 'VLA' ? 'selected' : ''}>VLA</option>
                <option value="WAM" ${st.typeFilter === 'WAM' ? 'selected' : ''}>WAM</option>
                <option value="Agent" ${st.typeFilter === 'Agent' ? 'selected' : ''}>Agent</option>
              </select>` : ''}
            ${isTac ? `
              <span style="font-size:11px;font-weight:700;color:var(--muted);margin-left:6px;">HAND</span>
              <div class="lb-seg" role="group" aria-label="Select tactile hand embodiment">
                <button class="${hand === 'dex3' ? 'active' : ''}" data-tac-hand="dex3" type="button">Dex3-1</button>
                <button class="${hand === 'wuji' ? 'active' : ''}" data-tac-hand="wuji" type="button">Wuji Hand</button>
              </div>` : ''}
          </div>
          <input class="lb-search" data-b-search="${t}" type="search" value="${st.search}" placeholder="Search ${meta.anchor} model..." />
        </div>

        <div class="table-scroll">
          <table class="lb-table">
            <thead>
              <tr>${cols.map(c => {
                if (!c.key) return `<th>${c.label}</th>`;
                const isSorted = st.sortKey === c.key;
                const arrow = isSorted ? (st.sortDir === 'desc' ? ' ↓' : ' ↑') : '';
                return `<th class="sortable ${isSorted ? 'sorted' : ''}" data-b-sort="${c.key}" data-b-track="${t}"><span>${c.label}${arrow}</span>${c.sub ? `<span class="th-sub">${c.sub}</span>` : ''}</th>`;
              }).join('')}</tr>
            </thead>
            <tbody>${tbodyHtml}</tbody>
          </table>
        </div>
      </section>`;
  }

  function renderMultiLeaderboards() {
    const root = $('#lb-multi-root');
    if (!root) return;
    root.innerHTML = MULTI_BOARD_META.map(renderSingleBoardCard).join('');

    // Wire per-board controls
    $$('[data-sync-frontier]', root).forEach(btn => {
      btn.addEventListener('click', () => {
        selectTrack(btn.dataset.syncFrontier, false);
        const fEl = $('#frontier');
        if (fEl) fEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    $$('[data-b-rankby]', root).forEach(btn => {
      btn.addEventListener('click', () => {
        const t = btn.dataset.bTrack;
        multiBoardStates[t].rankBy = btn.dataset.bRankby;
        multiBoardStates[t].sortKey = btn.dataset.bRankby;
        multiBoardStates[t].sortDir = 'desc';
        if (state.track === t) {
          state.rankBy = btn.dataset.bRankby;
          $$('[data-rankby]').forEach(x => x.classList.toggle('active', x.dataset.rankby === state.rankBy));
          renderLeaderboard();
          return;
        }
        renderMultiLeaderboards();
      });
    });

    $$('[data-b-type]', root).forEach(sel => {
      sel.addEventListener('change', () => {
        multiBoardStates[sel.dataset.bType].typeFilter = sel.value;
        renderMultiLeaderboards();
      });
    });

    $$('[data-tac-hand]', root).forEach(btn => {
      btn.addEventListener('click', () => {
        multiBoardStates.tac.hand = btn.dataset.tacHand;
        multiBoardStates.tac.sortKey = multiBoardStates.tac.rankBy;
        multiBoardStates.tac.sortDir = 'desc';
        if (state.track === 'tac') renderLeaderboard();
        else renderMultiLeaderboards();
      });
    });

    $$('[data-b-search]', root).forEach(inp => {
      inp.addEventListener('input', () => {
        const t = inp.dataset.bSearch;
        const pos = inp.selectionStart;
        multiBoardStates[t].search = inp.value;
        renderMultiLeaderboards();
        const nextInp = root.querySelector(`[data-b-search="${t}"]`);
        if (nextInp) { nextInp.focus(); try { nextInp.setSelectionRange(pos, pos); } catch {} }
      });
    });

    $$('[data-b-sort]', root).forEach(th => {
      th.addEventListener('click', () => {
        const t = th.dataset.bTrack;
        const key = th.dataset.bSort;
        if (multiBoardStates[t].sortKey === key) {
          multiBoardStates[t].sortDir = multiBoardStates[t].sortDir === 'desc' ? 'asc' : 'desc';
        } else {
          multiBoardStates[t].sortKey = key;
          multiBoardStates[t].sortDir = 'desc';
        }
        renderMultiLeaderboards();
      });
    });

    $$('tr[data-row-id]', root).forEach(tr => {
      tr.addEventListener('mouseenter', () => {
        const t = tr.dataset.rowTrack;
        if (solar3D && state.track === t && typeof solar3D.setExternalHover === 'function') {
          solar3D.setExternalHover(tr.dataset.rowId);
        }
      });
      tr.addEventListener('mouseleave', () => {
        if (solar3D && typeof solar3D.setExternalHover === 'function') {
          solar3D.setExternalHover(null);
        }
      });
      tr.addEventListener('click', e => {
        if (e.target.closest('a.model-ext-link')) return;
        const t = tr.dataset.rowTrack;
        const pool = t === 'tac' ? getTacRowsForHand(multiBoardStates.tac.hand) : (DATA.leaderboard[t] || []);
        const row = pool.find(x => x.id === tr.dataset.rowId);
        if (row) toggleLockedModel(row, t);
      });
    });
  }

  function setupLeaderboardTocSpy() {
    const tocNav = $('#lb-toc-nav');
    if (!tocNav) return;
    const links = $$('.lb-toc-link', tocNav);
    const ids = links.map(a => a.dataset.tocId).filter(Boolean);

    const setActive = current => {
      links.forEach(link => {
        const active = link.dataset.tocId === current;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };

    const updateActive = () => {
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 150) current = id;
      }

      const lastId = ids[ids.length - 1];
      const lastSection = document.getElementById(lastId);
      const atBottom = window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      if (atBottom && lastSection?.getBoundingClientRect().top < window.innerHeight) {
        current = lastId;
      }
      setActive(current);
    };

    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    updateActive();

    const tocTrackMap = { main: 'sim', dex: 'dex', tac: 'tac', real: 'real' };
    links.forEach(link => {
      link.addEventListener('click', event => {
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const id = link.dataset.tocId;
        const track = tocTrackMap[id];
        if (track && state.track !== track) selectTrack(track, false);
        setActive(id);
      });
    });
  }

  function renderHomeLeaderboardPreview() {
    const tbody = $('#home-lb-tbody');
    if (!tbody) return;
    const rows = [...(DATA.leaderboard.sim || [])].sort((a, b) => (b.sr ?? 0) - (a.sr ?? 0));
    const medals = ['🥇', '🥈', '🥉'];
    tbody.innerHTML = rows
      .map((r, i) => {
        const extUrl = r.url || getModelUrl(r.id);
        return `
        <tr onclick="window.open('${extUrl}', '_blank', 'noopener,noreferrer')" style="cursor:pointer;" title="Visit ${r.model} official website ↗">
          <td class="rank-cell">${i < 3 ? medals[i] : i + 1}</td>
          <td class="model-cell">${getModelLogo(r.id) ? `<img class="table-model-logo" src="${getModelLogo(r.id)}" alt="" />` : ''}${r.model}<span class="ext-arrow" aria-hidden="true">↗</span></td>
          <td><span class="type-badge type-${r.type}">${r.type}</span></td>
          <td class="score-cell">${r.sr.toFixed(1)}%</td>
          <td class="metric-cell">${r.score.toFixed(1)}</td>
          <td class="metric-cell">${fmtSceneCell(r.c1, r.c1sr)}</td>
          <td class="metric-cell">${fmtSceneCell(r.c2, r.c2sr)}</td>
          <td class="metric-cell">${fmtSceneCell(r.c3, r.c3sr)}</td>
          <td class="metric-cell">${fmtSceneCell(r.c4, r.c4sr)}</td>
        </tr>`;
      })
      .join('');
  }

  let evalDataPromise = null;
  let activeRolloutCtx = { row: null, evalTrack: null, evalKey: null, env: 'ALL', taskCode: null };

  function loadEvalData() {
    if (!evalDataPromise) {
      evalDataPromise = fetch(asset('eval_data/per_task_metrics.json?v=20261206b'))
        .then(r => (r.ok ? r.json() : null))
        .catch(() => null);
    }
    return evalDataPromise;
  }

  function resolveEvalMapping(row) {
    if (state.track === 'sim') {
      return { evalTrack: 'sim', evalKey: row.id };
    }
    if (state.track === 'tac') {
      return { evalTrack: 'tac', evalKey: row.id };
    }
    return { evalTrack: null, evalKey: null };
  }

  function getTaskMeta(code) {
    const pool = DATA.allTasks || [];
    const hit = pool.find(t => t.id.startsWith(code + ' '));
    const title = hit ? hit.id.split(' · ')[1] : code;
    const cat = hit ? hit.cat : (code[0] === 'H' ? 'Apartment' : code[0] === 'O' ? 'Office' : code[0] === 'R' ? 'Retail' : 'Industry');
    const diff = hit ? hit.diff : '';
    const desc = hit ? hit.en : '';
    return { code, title, cat, diff, desc, poster: asset(`assets/tasks/${code.toLowerCase()}.jpg`) };
  }

  function renderRolloutExplorer(evalData, row, evalTrack, evalKey) {
    const expEl = $('#rollout-explorer');
    const fallbackEl = $('#rollout-videos');
    const modelMap = evalData && evalData.tracks && evalData.tracks[evalTrack] && evalData.tracks[evalTrack][evalKey];

    if (!modelMap || !Object.keys(modelMap).length) {
      expEl.innerHTML = '';
      return false;
    }

    fallbackEl.innerHTML = '';
    const allCodes = Object.keys(modelMap).sort();
    const envPrefixes = { Apartment: 'H', Office: 'O', Retail: 'R', Industry: 'I' };
    const envCounts = { ALL: allCodes.length, Apartment: 0, Office: 0, Retail: 0, Industry: 0 };
    allCodes.forEach(c => {
      if (c[0] === 'H') envCounts.Apartment++;
      else if (c[0] === 'O') envCounts.Office++;
      else if (c[0] === 'R') envCounts.Retail++;
      else if (c[0] === 'I') envCounts.Industry++;
    });

    if (!activeRolloutCtx.taskCode || !modelMap[activeRolloutCtx.taskCode]) {
      // Pick the highest-PS task by default so the user sees an engaging rollout immediately
      activeRolloutCtx.taskCode = [...allCodes].sort((a, b) => (modelMap[b].ps || 0) - (modelMap[a].ps || 0))[0];
    }

    const filteredCodes = activeRolloutCtx.env === 'ALL'
      ? allCodes
      : allCodes.filter(c => c[0] === envPrefixes[activeRolloutCtx.env]);

    const selCode = activeRolloutCtx.taskCode;
    const rec = modelMap[selCode];
    const meta = getTaskMeta(selCode);
    const stages = Array.isArray(rec.stage_rates) ? rec.stage_rates : [];

    const envTabsHtml = allCodes.length > 8
      ? `
        <div class="rollout-env-bar">
          <div class="rollout-env-tabs" role="group" aria-label="Filter rollout tasks by environment">
            ${['ALL', 'Apartment', 'Office', 'Retail', 'Industry']
              .map(env => `<button class="rollout-env-btn ${activeRolloutCtx.env === env ? 'active' : ''}" data-renv="${env}" type="button">${env === 'ALL' ? 'All Tasks' : env} (${envCounts[env]})</button>`)
              .join('')}
          </div>
          <span style="font-family:var(--font-mono);font-size:11px;color:var(--soft);">Representative rollout · closest to mean PS</span>
        </div>`
      : `<div class="rollout-env-bar"><span style="font-family:var(--font-mono);font-size:11.5px;font-weight:700;color:var(--muted);">DEX3-1 TACTILE TASKS (${allCodes.length})</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--soft);">Representative rollout · 20 episodes/task</span></div>`;

    expEl.innerHTML = `
      <div class="rollout-stage-box">
        <div class="rollout-player-wrap">
          <video id="rollout-main-video" autoplay loop muted playsinline controls poster="${meta.poster}">
            <source src="${asset(rec.video)}" type="video/mp4" />
          </video>
        </div>
        <div class="rollout-diag-panel">
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <span class="eyebrow" style="margin:0;">${meta.cat}${meta.diff ? ' · ' + meta.diff.split(' ')[0] : ''}</span>
              <span style="font-family:var(--font-mono);font-size:11px;color:var(--soft);">${rec.episodes || 20} episodes</span>
            </div>
            <h4 style="margin:4px 0 4px;font-size:16px;color:var(--text);">${selCode} · ${meta.title}</h4>
            ${meta.desc ? `<p style="margin:0;font-size:12.5px;color:var(--muted);line-height:1.5;">${meta.desc}</p>` : ''}
          </div>
          <div class="rollout-diag-kpis">
            <div class="rollout-kpi"><div class="rollout-kpi-lbl">Success (SR)</div><div class="rollout-kpi-val" style="color:var(--accent);">${Number(rec.sr).toFixed(1)}%</div></div>
            <div class="rollout-kpi"><div class="rollout-kpi-lbl">Progress (PS)</div><div class="rollout-kpi-val">${Number(rec.ps).toFixed(1)}</div></div>
            <div class="rollout-kpi"><div class="rollout-kpi-lbl">Stages</div><div class="rollout-kpi-val">${stages.length || '—'}</div></div>
          </div>
          ${stages.length ? `
          <div class="stage-funnel">
            <div class="stage-funnel-title">Stage-by-Stage Completion Rate</div>
            ${stages.map((pct, i) => `
              <div class="stage-funnel-row">
                <span>Stage ${i + 1}</span>
                <div class="stage-bar-track"><div class="stage-bar-fill" style="width:${Math.max(0, Math.min(100, pct)).toFixed(1)}%"></div></div>
                <span style="text-align:right;font-weight:700;color:var(--text);">${Number(pct).toFixed(0)}%</span>
              </div>`).join('')}
          </div>` : ''}
        </div>
      </div>

      ${envTabsHtml}

      <div class="rollout-task-grid">
        ${filteredCodes.map(code => {
          const item = modelMap[code];
          const tMeta = getTaskMeta(code);
          const ps = Number(item.ps || 0);
          const sr = Number(item.sr || 0);
          const cls = sr >= 50 ? 'high' : sr >= 20 ? 'mid' : ps > 0 ? 'low' : 'zero';
          return `
            <button class="rt-tile ${code === selCode ? 'active' : ''}" data-rt-code="${code}" type="button" title="${code} · ${tMeta.title} (${sr.toFixed(1)}% SR / ${ps.toFixed(1)} PS)">
              <div class="rt-head">
                <span class="rt-code">${code}</span>
                <span class="rt-score">${sr.toFixed(0)}% / ${ps.toFixed(1)}</span>
              </div>
              <div class="rt-name">${tMeta.title}</div>
              <div class="rt-bar"><div class="rt-bar-fill ${cls}" style="width:${Math.max(3, Math.min(100, ps)).toFixed(0)}%"></div></div>
            </button>`;
        }).join('')}
      </div>`;

    $$('[data-renv]', expEl).forEach(btn => {
      btn.addEventListener('click', () => {
        activeRolloutCtx.env = btn.dataset.renv;
        renderRolloutExplorer(evalData, row, evalTrack, evalKey);
      });
    });

    $$('[data-rt-code]', expEl).forEach(tile => {
      tile.addEventListener('click', () => {
        activeRolloutCtx.taskCode = tile.dataset.rtCode;
        renderRolloutExplorer(evalData, row, evalTrack, evalKey);
      });
    });

    return true;
  }

  async function openRolloutModal(row, preserveTask = false) {
    const schema = DATA.trackSchemas[state.track];
    const baseKey = row.id.replace(/-(dex3|wuji)?-?(dex|tac0|tac1|real)$/, '');
    const detail = (DATA.modelDetails && (DATA.modelDetails[row.id] || DATA.modelDetails[baseKey])) || null;
    const fmtN = v => (typeof v === 'number' ? v.toFixed(1) : '—');
    const { evalTrack, evalKey } = resolveEvalMapping(row);

    if (!preserveTask || activeRolloutCtx.evalTrack !== evalTrack) {
      activeRolloutCtx = { row, evalTrack, evalKey, env: 'ALL', taskCode: null };
    } else {
      activeRolloutCtx.row = row;
      activeRolloutCtx.evalKey = evalKey;
    }

    $('#rollout-eyebrow').textContent = `${row.type} · ${row.contributor} · ${schema.title}`;
    $('#rollout-title').textContent = `${row.model}  —  ${row.score.toFixed(1)} ${schema.scoreLabel} / ${row.sr.toFixed(1)}% ${schema.srLabel}`;
    $('#rollout-summary').textContent = detail
      ? `${detail.citation} — ${detail.summary}`
      : `Evaluated on ${schema.title} with ${row.contributor}.`;

    // Quick Model Comparison Switcher inside modal (keeps the same task selected!)
    const trackRows = DATA.leaderboard[state.track] || [];
    const switchEl = $('#rollout-model-switch');
    if (switchEl) {
      switchEl.innerHTML = `<span style="font-family:var(--font-mono);font-size:10.5px;font-weight:700;color:var(--soft);margin-right:2px;">COMPARE:</span>` +
        trackRows.map(r => {
          const lg = getModelLogo(r.id);
          return `<button class="rollout-model-pill ${r.id === row.id ? 'active' : ''}" data-rmodel="${r.id}" type="button">${lg ? `<img src="${lg}" alt="" />` : ''}${r.model}</button>`;
        }).join('');
      $$('[data-rmodel]', switchEl).forEach(b => {
        b.addEventListener('click', () => {
          const target = trackRows.find(x => x.id === b.dataset.rmodel);
          if (target && target.id !== row.id) openRolloutModal(target, true);
        });
      });
    }

    $('#rollout-diff').innerHTML = detail
      ? `
        <div class="spec-tile"><div class="spec-tile-label">BLM (Basic)</div><div class="spec-tile-val" style="font-family:var(--font-mono);font-size:14px;">${detail.blm}</div></div>
        <div class="spec-tile"><div class="spec-tile-label">ELM (Extended)</div><div class="spec-tile-val" style="font-family:var(--font-mono);font-size:14px;">${detail.elm}</div></div>
        <div class="spec-tile"><div class="spec-tile-label">CLM (Coupled)</div><div class="spec-tile-val" style="font-family:var(--font-mono);font-size:14px;">${detail.clm}</div></div>`
      : `
        <div class="spec-tile"><div class="spec-tile-label">${schema.c1}</div><div class="spec-tile-val" style="font-family:var(--font-mono);">${fmtN(row.c1)}</div></div>
        <div class="spec-tile"><div class="spec-tile-label">${schema.c2}</div><div class="spec-tile-val" style="font-family:var(--font-mono);">${fmtN(row.c2)}</div></div>
        <div class="spec-tile"><div class="spec-tile-label">${schema.c3} / ${schema.c4}</div><div class="spec-tile-val" style="font-family:var(--font-mono);">${fmtN(row.c3)} / ${fmtN(row.c4)}</div></div>`;

    document.body.style.overflow = 'hidden';
    $('#rollout-modal').classList.add('open');

    // Load real per-task metrics & rollout videos from eval_data/per_task_metrics.json
    const evalData = evalTrack ? await loadEvalData() : null;
    const renderedReal = evalData && evalTrack && evalKey
      ? renderRolloutExplorer(evalData, row, evalTrack, evalKey)
      : false;

    if (!renderedReal) {
      $('#rollout-explorer').innerHTML = '';
      const clips = detail
        ? detail.rollouts
        : [
            { env: schema.c1, score: fmtN(row.c1), video: 'assets/videos/h09.mp4', poster: 'assets/tasks/h09.jpg', task: `${schema.c1} sample clip` },
            { env: schema.c2, score: fmtN(row.c2), video: 'assets/videos/o07.mp4', poster: 'assets/tasks/o07.jpg', task: `${schema.c2} sample clip` },
            { env: schema.c3, score: fmtN(row.c3), video: 'assets/videos/r08.mp4', poster: 'assets/tasks/r08.jpg', task: `${schema.c3} sample clip` },
            { env: schema.c4, score: fmtN(row.c4), video: 'assets/videos/i09.mp4', poster: 'assets/tasks/i09.jpg', task: `${schema.c4} sample clip` }
          ];
      $('#rollout-videos').innerHTML = clips
        .map(c => `
          <div class="rollout-item">
            <video autoplay loop muted playsinline controls poster="${asset(c.poster)}"><source src="${asset(c.video)}" type="video/mp4" /></video>
            <div class="rollout-item-meta">
              <div><strong style="color:var(--text);">${c.env}</strong> · <span style="color:var(--muted);">${c.task}</span></div>
              <span style="font-family:var(--font-mono);font-weight:700;color:var(--accent);white-space:nowrap;">${c.score}</span>
            </div>
          </div>`)
        .join('');
    }
  }

  function closeRolloutModal() {
    $$('#rollout-modal video').forEach(v => { v.pause(); v.removeAttribute('src'); v.load(); });
    $('#rollout-explorer').innerHTML = '';
    $('#rollout-videos').innerHTML = '';
    $('#rollout-modal').classList.remove('open');
    document.body.style.overflow = '';
  }

  function renderTable(rows) {
    const schema = DATA.trackSchemas[state.track];
    const isReal = state.track === 'real';
    const hasPair = !isReal;
    const suf = hasPair ? ' (SR/PS)' : ' (SR)';
    const cols = [
      { key: null, label: 'Rank' },
      { key: null, label: 'Model' },
      { key: null, label: 'Type' },
      { key: 'score', label: schema.scoreLabel }
    ];
    if (!isReal) cols.push({ key: 'sr', label: schema.srLabel });
    ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8'].forEach(k => {
      if (schema[k]) cols.push({ key: k, label: schema[k] + suf });
    });

    const tableEl = $('.lb-table');
    if (tableEl) tableEl.classList.toggle('is-wide', Boolean(schema.c5));

    $('#lb-thead').innerHTML = `<tr>${cols
      .map(c => {
        if (!c.key) return `<th>${c.label}</th>`;
        const isSorted = state.sortKey === c.key;
        const arrow = isSorted ? (state.sortDir === 'desc' ? ' ↓' : ' ↑') : '';
        return `<th class="sortable ${isSorted ? 'sorted' : ''}" data-sort="${c.key}">${c.label}${arrow}</th>`;
      })
      .join('')}</tr>`;

    $$('#lb-thead th.sortable').forEach(th => {
      th.addEventListener('click', () => {
        const key = th.dataset.sort;
        if (state.sortKey === key) state.sortDir = state.sortDir === 'desc' ? 'asc' : 'desc';
        else { state.sortKey = key; state.sortDir = 'desc'; }
        renderLeaderboard();
      });
    });

    const medals = ['🥇', '🥈', '🥉'];
    const fullTrackRows = DATA.leaderboard[state.track] || rows;
    const singleRankKey = isReal ? 'score' : (state.sortKey || 'score');
    const singleRankMap = buildTrueRankMap(fullTrackRows, singleRankKey, isReal);

    $('#lb-tbody').innerHTML = rows.length
      ? rows
          .map((r, i) => {
            const extUrl = r.url || getModelUrl(r.id);
            const trueRank = singleRankMap.get(r.id) ?? (i + 1);
            return `
            <tr data-row-id="${r.id}" class="${state.highlightedModelId === r.id ? 'highlighted' : ''}" title="${extUrl ? `Visit ${r.model} official website ↗` : r.model}">
              <td class="rank-cell">${trueRank <= 3 ? medals[trueRank - 1] : trueRank}</td>
              <td class="model-cell">${getModelLogo(r.id) ? `<img class="table-model-logo" src="${getModelLogo(r.id)}" alt="" />` : ''}${extUrl ? `<a class="model-ext-link" href="${extUrl}" target="_blank" rel="noopener noreferrer">${r.model}<span class="ext-arrow" aria-hidden="true">↗</span></a>` : r.model}</td>
              <td><span class="type-badge type-${r.type}">${r.type}</span></td>
              <td class="score-cell">${isReal ? r.score.toFixed(1) + '%' : r.score.toFixed(1)}</td>
              ${!isReal ? `<td class="metric-cell">${r.sr.toFixed(1)}%</td>` : ''}
              ${['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8']
                .filter(k => schema[k])
                .map(k => `<td class="metric-cell">${fmtSceneCell(r[k], r[k + 'sr'])}</td>`)
                .join('')}
            </tr>`;
          })
          .join('')
      : `<tr><td colspan="${cols.length}" style="text-align:center;padding:28px;color:var(--muted);">No matching models. Try clearing filters.</td></tr>`;

    $$('#lb-tbody tr[data-row-id]').forEach(tr => {
      tr.addEventListener('mouseenter', () => {
        if (solar3D && typeof solar3D.setExternalHover === 'function') solar3D.setExternalHover(tr.dataset.rowId);
      });
      tr.addEventListener('mouseleave', () => {
        if (solar3D && typeof solar3D.setExternalHover === 'function') solar3D.setExternalHover(null);
      });
      tr.addEventListener('click', e => {
        if (e.target.closest('a.model-ext-link')) return;
        const row = rows.find(x => x.id === tr.dataset.rowId);
        if (row) openModelHomepage(row);
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Scroll Spy + Keyboard
     ------------------------------------------------------------------------ */
  function setupScroll() {
    const backBtn = $('#back-to-top');
    const isHomePage = Boolean($('#hero'));
    const navLinks = $$('.nav-center .nav-link');
    const sections = ['hero', 'home-paper', 'benchmark', 'eval', 'leaderboard', 'cite'];

    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (backBtn) backBtn.classList.toggle('visible', y > 420);

      if (!isHomePage) return;
      const anchorLinks = navLinks.filter(a => {
        const href = a.getAttribute('href');
        return href && href.startsWith('#');
      });
      if (anchorLinks.length <= 1) {
        anchorLinks.forEach(a => a.classList.add('active'));
        return;
      }
      let activeId = 'hero';
      const atBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 40;
      if (atBottom) {
        activeId = 'cite';
      } else {
        for (const id of sections) {
          const el = document.getElementById(id);
          if (el && el.offsetTop - 160 <= y) activeId = id;
        }
      }
      anchorLinks.forEach(a => {
        const href = a.getAttribute('href');
        a.classList.toggle('active', href === `#${activeId}`);
      });
    }, { passive: true });

    if (backBtn) backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  function selectTrack(track, pushHash = false) {
    const valid = ['sim', 'dex', 'tac', 'real'];
    const mapHash = { main: 'sim', robodojo: 'sim', sim: 'sim', dex: 'dex', tac: 'tac', real: 'real' };
    const resolved = mapHash[track] || (valid.includes(track) ? track : 'sim');
    state.track = resolved;
    state.highlightedModelId = null;
    state.lockedModel = null;
    state.sortKey = state.rankBy;
    state.sortDir = 'desc';
    state.typeFilter = 'ALL';
    const sel = $('#lb-type-select');
    if (sel) sel.value = 'ALL';
    $$('.track-tab').forEach(x => {
      const active = x.dataset.track === resolved;
      x.classList.toggle('active', active);
      x.setAttribute('aria-selected', String(active));
    });
    if (pushHash && window.history && window.history.replaceState) {
      const hashName = resolved === 'sim' ? 'main' : resolved;
      window.history.replaceState(null, '', `#${hashName}`);
    }
    renderLeaderboard();
    updateLockResetPill();
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    renderHero();
    renderStaticSections();
    renderTasks();
    renderHomeLeaderboardPreview();

    if ($('#lb-multi-root') || $('#lb-tbody')) {
      initPageCosmos();
      const lockReset = $('#dawn-lock-reset');
      if (lockReset) lockReset.addEventListener('click', clearLockedModel);
      const qTrack = (new URLSearchParams(window.location.search).get('track') || '').toLowerCase();
      const initHash = qTrack || (window.location.hash || '').replace(/^#/, '').toLowerCase();
      if (initHash && ['main', 'robodojo', 'sim', 'dex', 'tac', 'real'].includes(initHash)) {
        selectTrack(initHash, false);
      } else {
        renderLeaderboard();
      }
      if (pageCosmos) pageCosmos.snap(state.dawnScore);
      setupLeaderboardTocSpy();
      window.addEventListener('hashchange', () => {
        const h = (window.location.hash || '').replace(/^#/, '').toLowerCase();
        const track = ['main', 'robodojo'].includes(h) ? 'sim' : h;
        if (['sim', 'dex', 'tac', 'real'].includes(track) && state.track !== track) {
          selectTrack(track, false);
        }
      });
    }

    setupScroll();
    resetHeroTimer();

    // Hero controls & pause-on-hover
    if ($('#hero-prev')) $('#hero-prev').addEventListener('click', () => stepHero(-1));
    if ($('#hero-next')) $('#hero-next').addEventListener('click', () => stepHero(1));
    if ($('#hero-peek-left')) $('#hero-peek-left').addEventListener('click', () => stepHero(-1));
    if ($('#hero-peek-right')) $('#hero-peek-right').addEventListener('click', () => stepHero(1));
    const heroEl = $('#hero');
    if (heroEl) {
      heroEl.addEventListener('mouseenter', () => { state.heroPaused = true; clearInterval(state.heroTimer); });
      heroEl.addEventListener('mouseleave', () => { state.heroPaused = false; resetHeroTimer(); });
    }

    // Domain filter pills
    $$('.domain-pill').forEach(p => p.addEventListener('click', () => applyDomainFilter(p.dataset.domain)));

    const resetBtn = $('#solar-reset-btn');
    if (resetBtn) resetBtn.addEventListener('click', () => { if (solar3D) solar3D.resetView(); });
    const zoomIn = $('#solar-zoom-in');
    if (zoomIn) zoomIn.addEventListener('click', () => { if (solar3D) solar3D.zoomBy(1.22); });
    const zoomOut = $('#solar-zoom-out');
    if (zoomOut) zoomOut.addEventListener('click', () => { if (solar3D) solar3D.zoomBy(0.82); });

    // Leaderboard track tabs (reset stale sortKey & typeFilter on switch + sync URL hash)
    $$('.track-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        selectTrack(tab.dataset.track, Boolean($('#lb-multi-root')));
        reactBot('curious', `Switched to ${DATA.trackSchemas[state.track].title.split(' (')[0]}`);
      });
    });

    $$('[data-rankby]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.rankBy = btn.dataset.rankby;
        state.sortKey = state.rankBy;
        state.sortDir = 'desc';
        state.lockedModel = null;
        if (multiBoardStates[state.track] && state.track !== 'real') {
          multiBoardStates[state.track].rankBy = state.rankBy;
          multiBoardStates[state.track].sortKey = state.rankBy;
          multiBoardStates[state.track].sortDir = 'desc';
        }
        $$('[data-rankby]').forEach(x => x.classList.toggle('active', x === btn));
        renderLeaderboard();
        updateLockResetPill();
      });
    });

    $$('[data-frontier-hand]').forEach(btn => {
      btn.addEventListener('click', () => {
        multiBoardStates.tac.hand = btn.dataset.frontierHand;
        multiBoardStates.tac.sortKey = multiBoardStates.tac.rankBy;
        multiBoardStates.tac.sortDir = 'desc';
        state.lockedModel = null;
        renderLeaderboard();
        updateLockResetPill();
      });
    });

    if ($('#lb-type-select')) $('#lb-type-select').addEventListener('change', e => { state.typeFilter = e.target.value; renderLeaderboard(); });
    if ($('#lb-search')) $('#lb-search').addEventListener('input', e => { state.searchQuery = e.target.value; renderLeaderboard(); });

    if ($('#copy-bibtex-btn')) {
      $('#copy-bibtex-btn').addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(DATA.bibtex); } catch {}
        showToast('Copied BibTeX to clipboard!');
        reactBot('happy', 'BibTeX copied! Thanks for citing ✨', true);
      });
    }

    if ($('#modal-close-btn')) $('#modal-close-btn').addEventListener('click', closeTaskModal);
    if ($('#task-modal')) $('#task-modal').addEventListener('click', e => { if (e.target === $('#task-modal')) closeTaskModal(); });
    if ($('#rollout-close-btn')) $('#rollout-close-btn').addEventListener('click', closeRolloutModal);
    if ($('#rollout-modal')) $('#rollout-modal').addEventListener('click', e => { if (e.target === $('#rollout-modal')) closeRolloutModal(); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if ($('#task-modal')) closeTaskModal();
        if ($('#rollout-modal')) closeRolloutModal();
        if (state.lockedModel) clearLockedModel();
      }
    });

    initLeaderboardLiveClock();
  });
})();
