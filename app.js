/* ==========================================================================
   HumanoidDojo — RoboDojo 1:1 Interactive Controller
   ========================================================================== */

(function () {
  const DATA = window.HUMANOIDDOJO_DATA;

  const state = {
    heroIndex: 0,
    heroTimer: null,
    track: 'sim',
    rankBy: 'score',
    sortKey: 'score',
    sortDir: 'desc',
    typeFilter: 'ALL',
    searchQuery: '',
    highlightedModelId: null
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const copy = DATA.i18n.en;

  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  /* ------------------------------------------------------------------------
     1. RoboDojo Peek Hero Carousel
     ------------------------------------------------------------------------ */
  function renderHero() {
    const slides = copy.hero;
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
    const slides = copy.hero;
    const len = slides.length;
    $$('.hero-slide').forEach((el, idx) => el.classList.toggle('active', idx === state.heroIndex));
    $$('.carousel-dot').forEach((el, idx) => el.classList.toggle('active', idx === state.heroIndex));

    const prevIdx = (state.heroIndex - 1 + len) % len;
    const nextIdx = (state.heroIndex + 1) % len;
    $('#peek-left-img').src = slides[prevIdx].image;
    $('#peek-right-img').src = slides[nextIdx].image;
  }

  function stepHero(delta) {
    const len = copy.hero.length;
    state.heroIndex = (state.heroIndex + delta + len) % len;
    updateHeroActive();
    resetHeroTimer();
  }

  function resetHeroTimer() {
    clearInterval(state.heroTimer);
    state.heroTimer = setInterval(() => stepHero(1), 6500);
  }

  /* ------------------------------------------------------------------------
     2. Paper Metadata, Authors, 15 Affiliations & News
     ------------------------------------------------------------------------ */
  function renderStaticSections() {
    $('#authors-list').innerHTML = DATA.authors.join(', &nbsp;');
    $('#uni-grid').innerHTML = DATA.universities
      .map((f, i) => `<img class="uni-logo" src="assets/universities/${f}" alt="Institution ${i + 1}" loading="lazy" />`)
      .join('');
    $('#affil-text').innerHTML = DATA.affiliations.en.join(' &nbsp;·&nbsp; ');

    // RoboDojo-style News with stacked Month Day / Year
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

    $('#arena-specs').innerHTML = copy.arena.specs
      .map(sp => `
        <div class="spec-tile">
          <div class="spec-tile-label">${sp.label}</div>
          <div class="spec-tile-val">${sp.val}</div>
          <div class="spec-tile-sub">${sp.sub}</div>
        </div>`)
      .join('');

    $('#pill-wall').innerHTML = DATA.ecosystemPills
      .map(p => `<span class="eco-pill">${p}</span>`)
      .join('');

    $('#bibtex-code').textContent = DATA.bibtex;

    // Sync <dojo-bot> English messages
    [$('#inline-dojo-bot'), $('#floating-dojo-bot')].forEach(bot => {
      if (bot && typeof bot.setMessages === 'function') {
        bot.setMessages(DATA.mascotQuips.en);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. 3-Row Video Task Marquee (Hover Pause + 1.52x Spotlight Zoom)
     ------------------------------------------------------------------------ */
  function buildTaskCards(items) {
    const doubled = [...items, ...items];
    return doubled
      .map(item => `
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
        </button>`)
      .join('');
  }

  function renderTasks() {
    $('#marquee-row-1').innerHTML = buildTaskCards(DATA.tasksRow1);
    $('#marquee-row-2').innerHTML = buildTaskCards(DATA.tasksRow2);
    $('#marquee-row-3').innerHTML = buildTaskCards(DATA.tasksRow3);

    const allTasks = [...DATA.tasksRow1, ...DATA.tasksRow2, ...DATA.tasksRow3];
    $$('.task-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const task = allTasks.find(x => x.id === btn.dataset.taskId);
        if (task) openTaskModal(task);
      });
    });
  }

  function openTaskModal(task) {
    $('#modal-title').textContent = task.id;
    $('#modal-img-wrap').innerHTML = task.video
      ? `<video autoplay loop muted playsinline controls poster="${task.img}" style="width:100%;display:block;background:#0f172a;"><source src="${task.video}" type="video/mp4" /></video>`
      : `<img src="${task.img}" alt="${task.id}" style="width:100%;display:block;" />`;
    $('#modal-desc').textContent = task.en;
    $('#modal-meta').innerHTML = `
      <div class="spec-tile"><div class="spec-tile-label">Environment</div><div class="spec-tile-val">${task.cat}</div></div>
      <div class="spec-tile"><div class="spec-tile-label">Difficulty</div><div class="spec-tile-val">${task.diff}</div></div>
      <div class="spec-tile"><div class="spec-tile-label">Scoring Stages</div><div class="spec-tile-val">${task.horizon}</div></div>
      <div class="spec-tile"><div class="spec-tile-label">Completion Condition</div><div class="spec-tile-val" style="font-size:12.5px">${task.metrics}</div></div>
    `;
    $('#task-modal').classList.add('open');
  }

  /* ------------------------------------------------------------------------
     4. Summit Ascent Mountain + Sortable Leaderboard Table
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

  function renderLeaderboard() {
    const rows = getFilteredRows();
    $('#mountain-count').textContent = `${rows.length} models`;

    const metric = state.rankBy;
    const sorted = [...rows].sort((a, b) => b[metric] - a[metric]);
    const xLanes = [50, 31, 69, 18, 82, 41, 59, 13];
    const placed = [];

    $('#mountain-pins').innerHTML = sorted
      .map((row, idx) => {
        const val = row[metric];
        const xPct = xLanes[idx % xLanes.length];
        let yPct = Math.max(20, Math.min(82, 92 - val * 0.95));
        for (const p of placed) {
          if (Math.abs(p.x - xPct) < 16 && Math.abs(p.y - yPct) < 14) {
            yPct = Math.min(85, p.y + 15);
          }
        }
        placed.push({ x: xPct, y: yPct });
        const rankClass = idx < 3 ? `rank-${idx + 1}` : '';
        const label = row.model.split(' ')[0];
        return `
          <button class="mountain-pin ${rankClass}" style="left:${xPct}%;top:${yPct.toFixed(1)}%;" data-pin-id="${row.id}" type="button">
            <span class="pin-bubble">${row.short}</span>
            <span class="pin-label">${label} · ${val.toFixed(1)}</span>
          </button>`;
      })
      .join('');

    $$('.mountain-pin').forEach(pin => {
      pin.addEventListener('click', () => {
        state.highlightedModelId = pin.dataset.pinId;
        renderTable(rows);
        const tr = $(`tr[data-row-id="${state.highlightedModelId}"]`);
        if (tr) tr.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });

    renderTable(rows);
  }

  function renderTable(rows) {
    const cols = [
      { key: null, label: 'Rank' },
      { key: null, label: 'Model' },
      { key: null, label: 'Type' },
      { key: null, label: 'Setting' },
      { key: 'score', label: 'Avg PS' },
      { key: 'sr', label: 'Avg SR' },
      { key: 'loco', label: 'Apartment' },
      { key: 'dex', label: 'Office' },
      { key: 'long', label: 'Retail' },
      { key: 'sim2real', label: 'Industry' }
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
    $('#lb-tbody').innerHTML = rows
      .map((r, i) => `
        <tr data-row-id="${r.id}" class="${state.highlightedModelId === r.id ? 'highlighted' : ''}">
          <td class="rank-cell">${i < 3 ? medals[i] : i + 1}</td>
          <td class="model-cell">${r.model}</td>
          <td><span class="type-badge type-${r.type}">${r.type}</span></td>
          <td style="color:var(--muted)">${r.contributor}</td>
          <td class="score-cell">${r.score.toFixed(1)}</td>
          <td class="metric-cell">${r.sr.toFixed(1)}%</td>
          <td class="metric-cell">${r.loco.toFixed(1)}</td>
          <td class="metric-cell">${r.dex.toFixed(1)}</td>
          <td class="metric-cell">${r.long.toFixed(1)}</td>
          <td class="metric-cell">${r.sim2real.toFixed(1)}</td>
        </tr>`)
      .join('');
  }

  /* ------------------------------------------------------------------------
     5. Scroll Morph Navbar + Scroll Spy
     ------------------------------------------------------------------------ */
  function setupScroll() {
    const header = $('#site-header');
    const backBtn = $('#back-to-top');
    const navLinks = $$('.nav-center .nav-link');
    const sections = ['hero', 'home-paper', 'benchmark', 'leaderboard', 'eval', 'cite'];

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

    $('#hero-prev').addEventListener('click', () => stepHero(-1));
    $('#hero-next').addEventListener('click', () => stepHero(1));
    $('#hero-peek-left').addEventListener('click', () => stepHero(-1));
    $('#hero-peek-right').addEventListener('click', () => stepHero(1));

    $$('.track-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        state.track = tab.dataset.track;
        state.highlightedModelId = null;
        $$('.track-tab').forEach(x => x.classList.toggle('active', x === tab));
        renderLeaderboard();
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
      const floatBot = $('#floating-dojo-bot');
      if (floatBot && typeof floatBot.hop === 'function') {
        floatBot.setExpression('happy', 2400);
        floatBot.hop();
        floatBot.say('BibTeX copied! Thanks for citing ✨', 2600);
      }
    });

    const closeModal = () => $('#task-modal').classList.remove('open');
    $('#modal-close-btn').addEventListener('click', closeModal);
    $('#task-modal').addEventListener('click', e => { if (e.target === $('#task-modal')) closeModal(); });

    const drawer = $('#mobile-drawer');
    $('#mobile-menu-btn').addEventListener('click', () => drawer.classList.toggle('open'));
    $$('a', drawer).forEach(a => a.addEventListener('click', () => drawer.classList.remove('open')));
  });
})();
