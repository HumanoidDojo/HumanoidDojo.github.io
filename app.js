/* ==========================================================================
   HumanoidDojo — Interactive Controller (4-Agent Synthesis + Darkness-to-Dawn)
   ========================================================================== */

(function () {
  const DATA = window.HUMANOIDDOJO_DATA;

  const state = {
    heroIndex: 0,
    heroTimer: null,
    heroPaused: false,
    domainFilter: 'ALL',
    track: 'sim',
    rankBy: 'score',
    sortKey: 'score',
    sortDir: 'desc',
    typeFilter: 'ALL',
    searchQuery: '',
    highlightedModelId: null,
    dawnScore: 44.0,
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
     1. Darkness-to-Dawn (破晓) Sky Luminance Engine (0% Midnight -> 100% Dawn)
     ------------------------------------------------------------------------ */
  function lerp(a, b, t) { return a + (b - a) * t; }
  function lerpRgb(c1, c2, t) {
    return `rgb(${Math.round(lerp(c1[0], c2[0], t))}, ${Math.round(lerp(c1[1], c2[1], t))}, ${Math.round(lerp(c1[2], c2[2], t))})`;
  }

  function applyDawnLuminance(rawScore) {
    const s = Math.max(0, Math.min(100, Number(rawScore) || 0));
    state.dawnScore = s;
    const t = s / 100; // 0 = Midnight, 0.5 = Cobalt/Mint Twilight, 1.0 = Golden Daybreak

    const card = $('#dawn-mountain-card');
    const slider = $('#dawn-slider');
    const badge = $('#dawn-stage-badge');
    if (slider && document.activeElement !== slider) slider.value = Math.round(s);

    // Interpolate sky stops from Midnight -> Cobalt Dawn -> Bright Daybreak
    let topC, midC, botC, cardBg, isBright = false;
    if (t < 0.5) {
      const u = t / 0.5;
      topC = lerpRgb([7, 11, 24], [14, 30, 68], u);
      midC = lerpRgb([13, 24, 52], [45, 95, 217], u);
      botC = lerpRgb([24, 42, 78], [77, 180, 188], u);
      cardBg = lerpRgb([10, 16, 32], [18, 34, 68], u);
    } else {
      const u = (t - 0.5) / 0.5;
      topC = lerpRgb([14, 30, 68], [96, 165, 250], u);
      midC = lerpRgb([45, 95, 217], [186, 230, 253], u);
      botC = lerpRgb([77, 180, 188], [255, 247, 230], u);
      cardBg = lerpRgb([18, 34, 68], [244, 249, 255], u);
      isBright = t >= 0.72;
    }

    $('#skyStopTop').setAttribute('stop-color', topC);
    $('#skyStopMid').setAttribute('stop-color', midC);
    $('#skyStopBot').setAttribute('stop-color', botC);
    $('#mtnTop').setAttribute('stop-color', lerpRgb([58, 82, 130], [219, 234, 254], t));
    $('#mtnBot').setAttribute('stop-color', lerpRgb([15, 23, 42], [118, 162, 224], t));

    // Sun rises from behind mountain (cy 295 -> 78) and glows brighter
    const sunY = lerp(295, 76, t);
    $('#dawn-sun-halo').setAttribute('cy', sunY.toFixed(1));
    $('#dawn-sun-core').setAttribute('cy', sunY.toFixed(1));
    $('#dawn-sun-halo').setAttribute('opacity', lerp(0.12, 0.95, t).toFixed(2));
    $('#dawn-sun-core').setAttribute('opacity', lerp(0.08, 0.96, t).toFixed(2));
    // Stars fade out as dawn arrives
    $('#dawn-stars').setAttribute('opacity', Math.max(0, lerp(0.85, 0, t * 1.45)).toFixed(2));

    card.style.setProperty('--dawn-card-bg', cardBg);
    card.style.setProperty('--dawn-ink', isBright ? '#0f172a' : '#f8fafc');
    card.style.setProperty('--dawn-muted', isBright ? '#475569' : 'rgba(226, 232, 240, 0.85)');
    card.style.setProperty('--dawn-border', isBright ? 'rgba(32, 34, 36, 0.14)' : 'rgba(148, 163, 184, 0.28)');

    const phase =
      s < 18 ? 'Midnight' :
      s < 42 ? 'First Light' :
      s < 68 ? 'Blue Dawn' :
      s < 88 ? 'Sunrise' : 'Daybreak';
    if (badge) badge.textContent = `${phase} · ${s.toFixed(1)}%`;
  }

  /* ------------------------------------------------------------------------
     2. RoboDojo Peek Hero Carousel (Pause-on-hover + Keyboard + Swipe)
     ------------------------------------------------------------------------ */
  function renderHero() {
    const slides = DATA.hero;
    $('#hero-slides').innerHTML = slides
      .map((s, idx) => `
        <div class="hero-slide ${idx === state.heroIndex ? 'active' : ''}">
          <img src="${s.image}" alt="${s.alt}" />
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
        state.heroIndex = Number(dot.dataset.dot);
        updateHeroActive();
        resetHeroTimer();
      });
    });

    updateHeroActive();
  }

  function updateHeroActive() {
    const slides = DATA.hero;
    const len = slides.length;
    $$('.hero-slide').forEach((el, idx) => el.classList.toggle('active', idx === state.heroIndex));
    $$('.carousel-dot').forEach((el, idx) => el.classList.toggle('active', idx === state.heroIndex));

    const prevIdx = (state.heroIndex - 1 + len) % len;
    const nextIdx = (state.heroIndex + 1) % len;
    $('#peek-left-img').src = slides[prevIdx].image;
    $('#peek-right-img').src = slides[nextIdx].image;
  }

  function stepHero(delta) {
    const len = DATA.hero.length;
    state.heroIndex = (state.heroIndex + delta + len) % len;
    updateHeroActive();
    resetHeroTimer();
  }

  function resetHeroTimer() {
    clearInterval(state.heroTimer);
    if (!state.heroPaused) {
      state.heroTimer = setInterval(() => stepHero(1), 6500);
    }
  }

  /* ------------------------------------------------------------------------
     3. Paper Metadata, 15 Affiliations, News, Real-Eval & Key Findings
     ------------------------------------------------------------------------ */
  function renderStaticSections() {
    $('#authors-list').innerHTML = DATA.authors.join(', &nbsp;');
    $('#uni-grid').innerHTML = DATA.universities
      .map((f, i) => `<img class="uni-logo" src="assets/universities/${f}" alt="${DATA.affiliations[i] || 'Institution'}" title="${DATA.affiliations[i] || ''}" loading="lazy" />`)
      .join('');
    $('#affil-text').innerHTML = DATA.affiliations.join(' &nbsp;·&nbsp; ');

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

    $('#arena-specs').innerHTML = DATA.arenaSpecs
      .map(sp => `
        <div class="spec-tile">
          <div class="spec-tile-label">${sp.label}</div>
          <div class="spec-tile-val">${sp.val}</div>
          <div class="spec-tile-sub">${sp.sub}</div>
        </div>`)
      .join('');

    $('#findings-grid').innerHTML = DATA.keyFindings
      .map(f => `
        <div class="finding-card">
          <div class="finding-tag">${f.tag}</div>
          <div class="finding-stat">${f.stat}</div>
          <p class="finding-desc">${f.desc}</p>
        </div>`)
      .join('');

    $('#pill-wall').innerHTML = DATA.ecosystemPills
      .map(p => `<span class="eco-pill">${p}</span>`)
      .join('');

    $('#bibtex-code').textContent = DATA.bibtex;

    [$('#inline-dojo-bot'), $('#floating-dojo-bot')].forEach(bot => {
      if (bot && typeof bot.setMessages === 'function') {
        bot.setMessages(DATA.mascotQuips);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. 3-Row Video Task Marquee + Domain Filter + Safe Modal Video Lifecycle
     ------------------------------------------------------------------------ */
  function cardHTML(item) {
    return `
      <button class="task-card" data-task-id="${item.id}" type="button">
        ${
          item.video
            ? `<video class="task-card-img" autoplay loop muted playsinline preload="metadata" poster="${item.img}"><source src="${item.video}" type="video/mp4" /></video>`
            : `<img class="task-card-img" src="${item.img}" alt="${item.id}" loading="lazy" />`
        }
        <div class="task-card-overlay">
          <span class="task-cat">${item.cat}</span>
          <div class="task-name">${item.id}</div>
        </div>
      </button>`;
  }

  function bindTaskClicks(root) {
    const allTasks = [...DATA.tasksRow1, ...DATA.tasksRow2, ...DATA.tasksRow3];
    $$('.task-card', root).forEach(btn => {
      btn.addEventListener('click', () => {
        const task = allTasks.find(x => x.id === btn.dataset.taskId);
        if (task) openTaskModal(task);
      });
    });
  }

  function renderTasks() {
    $('#marquee-row-1').innerHTML = [...DATA.tasksRow1, ...DATA.tasksRow1].map(cardHTML).join('');
    $('#marquee-row-2').innerHTML = [...DATA.tasksRow2, ...DATA.tasksRow2].map(cardHTML).join('');
    $('#marquee-row-3').innerHTML = [...DATA.tasksRow3, ...DATA.tasksRow3].map(cardHTML).join('');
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
      const seen = new Set();
      const filtered = [...DATA.tasksRow1, ...DATA.tasksRow2, ...DATA.tasksRow3].filter(t => {
        if (t.cat !== domain || seen.has(t.id)) return false;
        seen.add(t.id);
        return true;
      });
      marquee.hidden = true;
      grid.hidden = false;
      grid.innerHTML = filtered.map(cardHTML).join('');
      bindTaskClicks(grid);
    }
  }

  function openTaskModal(task) {
    $('#modal-title').textContent = task.id;
    $('#modal-img-wrap').innerHTML = task.video
      ? `<video id="modal-video" autoplay loop muted playsinline controls poster="${task.img}" style="width:100%;display:block;background:#0f172a;"><source src="${task.video}" type="video/mp4" /></video>`
      : `<img src="${task.img}" alt="${task.id}" style="width:100%;display:block;" />`;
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
    const raw = DATA.leaderboard[state.track] || [];
    const q = state.searchQuery.trim().toLowerCase();
    return raw
      .filter(r => {
        if (state.typeFilter !== 'ALL' && r.type !== state.typeFilter) return false;
        if (q && !r.model.toLowerCase().includes(q) && !r.contributor.toLowerCase().includes(q)) return false;
        return true;
      })
      .sort((a, b) => (state.sortDir === 'desc' ? b[state.sortKey] - a[state.sortKey] : a[state.sortKey] - b[state.sortKey]));
  }

  function showMountainTooltip(row, rank, xPct, yPct) {
    const tip = $('#mountain-tooltip');
    const schema = DATA.trackSchemas[state.track];
    const clampedX = Math.max(16, Math.min(84, xPct));
    tip.style.left = `${clampedX}%`;
    tip.style.top = `${yPct}%`;
    tip.classList.toggle('flip-below', yPct < 36);
    tip.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
        <strong>#${rank} ${row.model}</strong>
        <span class="type-badge type-${row.type}">${row.type}</span>
      </div>
      <div style="font-family:var(--font-mono);font-size:11.5px;color:#93c5fd;margin-bottom:6px;">
        ${schema.scoreLabel}: ${row.score.toFixed(1)} · ${schema.srLabel}: ${row.sr.toFixed(1)}%
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:3px 10px;font-family:var(--font-mono);font-size:11px;color:#cbd5e1;">
        <span>${schema.c1}: ${row.c1.toFixed(1)}</span>
        <span>${schema.c2}: ${row.c2.toFixed(1)}</span>
        <span>${schema.c3}: ${row.c3.toFixed(1)}</span>
        <span>${schema.c4}: ${row.c4.toFixed(1)}</span>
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
      });
      pin.addEventListener('mouseleave', () => {
        hideMountainTooltip();
        applyDawnLuminance(topScore);
      });
      pin.addEventListener('click', () => {
        state.highlightedModelId = pin.dataset.pinId;
        renderTable(rows);
        if (row) openRolloutModal(row);
      });
    });
  }

  function renderAllDawnViews(sorted, rows, metric, topScore) {
    // 1. Mountain pins
    const xLanes = [50, 31, 69, 18, 82, 41, 59, 13];
    const placed = [];
    $('#mountain-pins').innerHTML = sorted
      .map((row, idx) => {
        const val = row[metric];
        const xPct = xLanes[idx % xLanes.length];
        let yPct = Math.max(20, Math.min(82, 90 - val * 0.92));
        for (const p of placed) {
          if (Math.abs(p.x - xPct) < 16 && Math.abs(p.y - yPct) < 14) yPct = Math.min(85, p.y + 15);
        }
        placed.push({ x: xPct, y: yPct });
        const rankClass = idx < 3 ? `rank-${idx + 1}` : '';
        return `
          <button class="mountain-pin ${rankClass}" style="left:${xPct}%;top:${yPct.toFixed(1)}%;" data-pin-id="${row.id}" data-x="${xPct}" data-y="${yPct.toFixed(1)}" data-rank="${idx + 1}" type="button">
            <span class="pin-bubble">${row.short}</span>
            <span class="pin-label">${row.model.split(' ')[0]} · ${val.toFixed(1)}</span>
          </button>`;
      })
      .join('');
    bindPinInteractions($('#mountain-pins'), sorted, rows, metric, topScore);

    // 2. Horizon Sunrise orbital arc pins (0% left-bottom -> 100% right-top zenith)
    $('#horizon-pins').innerHTML = sorted
      .map((row, idx) => {
        const val = row[metric];
        const u = Math.max(0.06, Math.min(0.94, val / 100));
        // Quadratic bezier matching SVG path M 70 338 Q 540 24 1030 92
        const bx = (1 - u) * (1 - u) * 70 + 2 * (1 - u) * u * 540 + u * u * 1030;
        const by = (1 - u) * (1 - u) * 338 + 2 * (1 - u) * u * 24 + u * u * 92;
        const xPct = (bx / 1100) * 100;
        const yPct = Math.max(16, Math.min(82, (by / 410) * 100 + (idx % 2 === 0 ? -4 : 5)));
        const rankClass = idx < 3 ? `rank-${idx + 1}` : '';
        return `
          <button class="mountain-pin ${rankClass}" style="left:${xPct.toFixed(1)}%;top:${yPct.toFixed(1)}%;" data-pin-id="${row.id}" data-x="${xPct.toFixed(1)}" data-y="${yPct.toFixed(1)}" data-rank="${idx + 1}" type="button">
            <span class="pin-bubble">${row.short}</span>
            <span class="pin-label">${row.model.split(' ')[0]} · ${val.toFixed(1)}</span>
          </button>`;
      })
      .join('');
    bindPinInteractions($('#horizon-pins'), sorted, rows, metric, topScore);

    // 3. Luminance Ladder rows (each row glows brighter proportionally to score)
    const ladder = $('#view-ladder');
    ladder.innerHTML = sorted
      .map((row, idx) => {
        const val = row[metric];
        const alpha = (0.06 + (val / 100) * 0.24).toFixed(2);
        const barGrad = val > 35
          ? 'linear-gradient(90deg, #2d5fd9 0%, #3ba7f0 55%, #fde68a 100%)'
          : 'linear-gradient(90deg, #1e3a8a 0%, #3b82f6 100%)';
        return `
          <div class="ladder-row" data-pin-id="${row.id}" style="background:rgba(255,255,255,${alpha});">
            <span style="font-family:var(--font-mono);font-weight:700;">#${idx + 1}</span>
            <span style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${row.model}</span>
            <div class="ladder-bar-track"><div class="ladder-bar-fill" style="width:${Math.max(4, val)}%;background:${barGrad};"></div></div>
            <span style="font-family:var(--font-mono);font-weight:700;text-align:right;">${val.toFixed(1)}%</span>
          </div>`;
      })
      .join('');
    $$('.ladder-row', ladder).forEach(el => {
      const row = sorted.find(r => r.id === el.dataset.pinId);
      el.addEventListener('mouseenter', () => { if (row) applyDawnLuminance(row[metric]); });
      el.addEventListener('mouseleave', () => applyDawnLuminance(topScore));
      el.addEventListener('click', () => {
        state.highlightedModelId = el.dataset.pinId;
        renderTable(rows);
        const tr = $(`tr[data-row-id="${state.highlightedModelId}"]`);
        if (tr) tr.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });

    // 4. 2D Dawn Frontier (X = PS, Y = SR)
    $('#stage-pins').innerHTML = sorted
      .map((row, idx) => {
        const xPct = Math.max(10, Math.min(92, 8 + row.score * 0.86));
        const yPct = Math.max(16, Math.min(84, 86 - row.sr * 0.72));
        const rankClass = idx < 3 ? `rank-${idx + 1}` : '';
        return `
          <button class="mountain-pin ${rankClass}" style="left:${xPct.toFixed(1)}%;top:${yPct.toFixed(1)}%;" data-pin-id="${row.id}" data-x="${xPct.toFixed(1)}" data-y="${yPct.toFixed(1)}" data-rank="${idx + 1}" type="button">
            <span class="pin-bubble">${row.short}</span>
            <span class="pin-label">${row.model.split(' ')[0]} · ${row.score.toFixed(1)}</span>
          </button>`;
      })
      .join('');
    bindPinInteractions($('#stage-pins'), sorted, rows, metric, topScore);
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

  function renderLeaderboard() {
    const rows = getFilteredRows();
    $('#mountain-count').textContent = `${rows.length} models`;

    const metric = state.rankBy;
    const sorted = [...rows].sort((a, b) => b[metric] - a[metric]);
    const topScore = sorted.length ? sorted[0][metric] : 0;
    applyDawnLuminance(topScore);
    renderAllDawnViews(sorted, rows, metric, topScore);
    renderTable(rows);
  }

  function openRolloutModal(row) {
    const schema = DATA.trackSchemas[state.track];
    const baseKey = row.id.replace(/-(dex|tac0|tac1|real)$/, '');
    const detail = (DATA.modelDetails && (DATA.modelDetails[row.id] || DATA.modelDetails[baseKey])) || null;

    $('#rollout-eyebrow').textContent = `${row.type} · ${row.contributor} · ${schema.title}`;
    $('#rollout-title').textContent = `${row.model}  —  ${row.score.toFixed(1)} ${schema.scoreLabel} / ${row.sr.toFixed(1)}% ${schema.srLabel}`;
    $('#rollout-summary').textContent = detail
      ? `${detail.citation} — ${detail.summary}`
      : `Evaluated on ${schema.title} with ${row.contributor}. Breakdown: ${schema.c1} ${row.c1.toFixed(1)}, ${schema.c2} ${row.c2.toFixed(1)}, ${schema.c3} ${row.c3.toFixed(1)}, ${schema.c4} ${row.c4.toFixed(1)}.`;

    $('#rollout-diff').innerHTML = detail
      ? `
        <div class="spec-tile"><div class="spec-tile-label">BLM (Basic)</div><div class="spec-tile-val" style="font-family:var(--font-mono);font-size:14px;">${detail.blm}</div></div>
        <div class="spec-tile"><div class="spec-tile-label">ELM (Extended)</div><div class="spec-tile-val" style="font-family:var(--font-mono);font-size:14px;">${detail.elm}</div></div>
        <div class="spec-tile"><div class="spec-tile-label">CLM (Complex)</div><div class="spec-tile-val" style="font-family:var(--font-mono);font-size:14px;">${detail.clm}</div></div>`
      : `
        <div class="spec-tile"><div class="spec-tile-label">${schema.c1}</div><div class="spec-tile-val" style="font-family:var(--font-mono);">${row.c1.toFixed(1)}</div></div>
        <div class="spec-tile"><div class="spec-tile-label">${schema.c2}</div><div class="spec-tile-val" style="font-family:var(--font-mono);">${row.c2.toFixed(1)}</div></div>
        <div class="spec-tile"><div class="spec-tile-label">${schema.c3} / ${schema.c4}</div><div class="spec-tile-val" style="font-family:var(--font-mono);">${row.c3.toFixed(1)} / ${row.c4.toFixed(1)}</div></div>`;

    const clips = detail
      ? detail.rollouts
      : [
          { env: schema.c1, score: `${row.c1.toFixed(1)}`, video: 'assets/videos/h10.mp4', poster: 'assets/tasks/h10.jpg', task: `${schema.c1} evaluation clip` },
          { env: schema.c2, score: `${row.c2.toFixed(1)}`, video: 'assets/videos/o06.mp4', poster: 'assets/tasks/o07.jpg', task: `${schema.c2} evaluation clip` },
          { env: schema.c3, score: `${row.c3.toFixed(1)}`, video: 'assets/videos/r07.mp4', poster: 'assets/tasks/r07.jpg', task: `${schema.c3} evaluation clip` },
          { env: schema.c4, score: `${row.c4.toFixed(1)}`, video: 'assets/videos/i09.mp4', poster: 'assets/tasks/i09.jpg', task: `${schema.c4} evaluation clip` }
        ];

    $('#rollout-videos').innerHTML = clips
      .map(c => `
        <div class="rollout-item">
          <video autoplay loop muted playsinline controls poster="${c.poster}"><source src="${c.video}" type="video/mp4" /></video>
          <div class="rollout-item-meta">
            <div><strong style="color:var(--text);">${c.env}</strong> · <span style="color:var(--muted);">${c.task}</span></div>
            <span style="font-family:var(--font-mono);font-weight:700;color:var(--accent);white-space:nowrap;">${c.score}</span>
          </div>
        </div>`)
      .join('');

    $('#rollout-modal').classList.add('open');
    reactBot('excited', `Viewing ${row.model} rollouts 🎬`);
  }

  function closeRolloutModal() {
    $$('#rollout-videos video').forEach(v => { v.pause(); v.removeAttribute('src'); v.load(); });
    $('#rollout-videos').innerHTML = '';
    $('#rollout-modal').classList.remove('open');
  }

  function renderTable(rows) {
    const schema = DATA.trackSchemas[state.track];
    const cols = [
      { key: null, label: 'Rank' },
      { key: null, label: 'Model' },
      { key: null, label: 'Type' },
      { key: null, label: 'Protocol' },
      { key: 'score', label: schema.scoreLabel },
      { key: 'sr', label: schema.srLabel },
      { key: 'c1', label: schema.c1 },
      { key: 'c2', label: schema.c2 },
      { key: 'c3', label: schema.c3 },
      { key: 'c4', label: schema.c4 }
    ];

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
    $('#lb-tbody').innerHTML = rows.length
      ? rows
          .map((r, i) => `
            <tr data-row-id="${r.id}" class="${state.highlightedModelId === r.id ? 'highlighted' : ''}" title="Click to inspect ${r.model} rollouts & breakdown">
              <td class="rank-cell">${i < 3 ? medals[i] : i + 1}</td>
              <td class="model-cell">${r.model}<span class="rollout-pill">Rollouts →</span></td>
              <td><span class="type-badge type-${r.type}">${r.type}</span></td>
              <td style="color:var(--muted)">${r.contributor}</td>
              <td class="score-cell">${r.score.toFixed(1)}</td>
              <td class="metric-cell">${r.sr.toFixed(1)}%</td>
              <td class="metric-cell">${r.c1.toFixed(1)}</td>
              <td class="metric-cell">${r.c2.toFixed(1)}</td>
              <td class="metric-cell">${r.c3.toFixed(1)}</td>
              <td class="metric-cell">${r.c4.toFixed(1)}</td>
            </tr>`)
          .join('')
      : `<tr><td colspan="10" style="text-align:center;padding:28px;color:var(--muted);">No matching models. Try clearing filters.</td></tr>`;

    $$('#lb-tbody tr[data-row-id]').forEach(tr => {
      tr.addEventListener('click', () => {
        const row = rows.find(x => x.id === tr.dataset.rowId);
        if (row) openRolloutModal(row);
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Scroll Morph Navbar + Scroll Spy + Keyboard
     ------------------------------------------------------------------------ */
  function setupScroll() {
    const header = $('#site-header');
    const backBtn = $('#back-to-top');
    const navLinks = $$('.nav-center .nav-link');
    const sections = ['hero', 'home-paper', 'benchmark', 'eval', 'leaderboard', 'cite'];

    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      header.classList.toggle('scrolled', y > 40);
      backBtn.classList.toggle('visible', y > 420);

      let activeId = 'hero';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop - 160 <= y) activeId = id;
      }
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${activeId}`));
    }, { passive: true });

    backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    renderHero();
    renderStaticSections();
    renderTasks();
    renderLeaderboard();
    setupScroll();
    resetHeroTimer();

    // Hero controls & pause-on-hover
    $('#hero-prev').addEventListener('click', () => stepHero(-1));
    $('#hero-next').addEventListener('click', () => stepHero(1));
    $('#hero-peek-left').addEventListener('click', () => stepHero(-1));
    $('#hero-peek-right').addEventListener('click', () => stepHero(1));
    const heroEl = $('#hero');
    heroEl.addEventListener('mouseenter', () => { state.heroPaused = true; clearInterval(state.heroTimer); });
    heroEl.addEventListener('mouseleave', () => { state.heroPaused = false; resetHeroTimer(); });

    // Domain filter pills
    $$('.domain-pill').forEach(p => p.addEventListener('click', () => applyDomainFilter(p.dataset.domain)));

    // Dawn 4-mode visual switcher
    $$('.dawn-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        applyDawnMode(btn.dataset.dawnMode);
        reactBot('happy', `Switched to ${btn.textContent.trim()} ✨`);
      });
    });

    // Dawn slider interactive preview + <dojo-bot> emotion sync
    $('#dawn-slider').addEventListener('input', e => {
      const val = Number(e.target.value);
      applyDawnLuminance(val);
      const expr = val < 20 ? 'sleepy' : val < 65 ? 'curious' : 'excited';
      const msg = val < 20 ? 'Midnight 0% — long climb ahead 🌙' : val < 65 ? 'First dawn light on the ridge ✨' : 'Approaching 100% Daybreak 🌅';
      reactBot(expr, msg);
    });

    // Leaderboard track tabs
    $$('.track-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        state.track = tab.dataset.track;
        state.highlightedModelId = null;
        $$('.track-tab').forEach(x => {
          const active = x === tab;
          x.classList.toggle('active', active);
          x.setAttribute('aria-selected', String(active));
        });
        renderLeaderboard();
        reactBot('curious', `Switched to ${DATA.trackSchemas[state.track].title.split(' (')[0]}`);
      });
    });

    $$('[data-rankby]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.rankBy = btn.dataset.rankby;
        state.sortKey = state.rankBy;
        state.sortDir = 'desc';
        $$('[data-rankby]').forEach(x => x.classList.toggle('active', x === btn));
        renderLeaderboard();
      });
    });

    $('#lb-type-select').addEventListener('change', e => { state.typeFilter = e.target.value; renderLeaderboard(); });
    $('#lb-search').addEventListener('input', e => { state.searchQuery = e.target.value; renderLeaderboard(); });

    $('#copy-bibtex-btn').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(DATA.bibtex); } catch {}
      showToast('Copied BibTeX to clipboard!');
      reactBot('happy', 'BibTeX copied! Thanks for citing ✨', true);
    });

    $('#modal-close-btn').addEventListener('click', closeTaskModal);
    $('#task-modal').addEventListener('click', e => { if (e.target === $('#task-modal')) closeTaskModal(); });
    $('#rollout-close-btn').addEventListener('click', closeRolloutModal);
    $('#rollout-modal').addEventListener('click', e => { if (e.target === $('#rollout-modal')) closeRolloutModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeTaskModal(); closeRolloutModal(); } });

    const drawer = $('#mobile-drawer');
    $('#mobile-menu-btn').addEventListener('click', () => drawer.classList.toggle('open'));
    $$('a', drawer).forEach(a => a.addEventListener('click', () => drawer.classList.remove('open')));
  });
})();
