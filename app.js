/* ==========================================================================
   HumanoidDojo — Interactive App Controller
   ========================================================================== */

(function () {
  const DATA = window.HUMANOIDDOJO_DATA;

  const state = {
    lang: 'en',
    heroIndex: 0,
    heroTimer: null,
    promptIndex: 0,
    promptChar: 0,
    promptDeleting: false,
    track: 'sim',
    rankBy: 'score',
    sortKey: 'score',
    sortDir: 'desc',
    typeFilter: 'ALL',
    searchQuery: '',
    highlightedModelId: null,
    mascotClicks: 0
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function t() {
    return DATA.i18n[state.lang];
  }

  /* ------------------------------------------------------------------------
     Toast Notification
     ------------------------------------------------------------------------ */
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
     Language Toggle & Text Hydration
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

    $$('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    const copy = t();

    // Navbar
    $('[data-i18n="nav.home"]').textContent = copy.nav.home;
    $('[data-i18n="nav.benchmark"]').textContent = copy.nav.benchmark;
    $('[data-i18n="nav.leaderboard"]').textContent = copy.nav.leaderboard;
    $('[data-i18n="nav.eval"]').textContent = copy.nav.eval;
    $('[data-i18n="nav.cite"]').textContent = copy.nav.cite;
    $$('[data-i18n="nav.github"]').forEach(el => (el.textContent = copy.nav.github));

    // Mobile drawer links
    $('[data-i18n="mnav.home"]').textContent = copy.nav.home;
    $('[data-i18n="mnav.benchmark"]').textContent = copy.nav.benchmark;
    $('[data-i18n="mnav.leaderboard"]').textContent = copy.nav.leaderboard;
    $('[data-i18n="mnav.eval"]').textContent = copy.nav.eval;
    $('[data-i18n="mnav.cite"]').textContent = copy.nav.cite;

    // Hero
    renderHero();

    // Intro
    $('#intro-eyebrow').textContent = copy.intro.eyebrow;
    $('#intro-title').textContent = 'Whole-Body Coordination Over Long Horizons';
    $('#intro-desc').textContent = copy.intro.desc;
    $('#intro-stats').innerHTML = copy.intro.stats
      .map(s => `<span class="stat-pill"><strong>${s.value}</strong> ${s.label}</span>`)
      .join('');

    // News
    $('#news-eyebrow').textContent = copy.news.eyebrow;
    $('#news-title').textContent = copy.news.title;
    $('#news-subtitle').textContent = copy.news.subtitle;
    renderNews();

    // Tasks
    $('#tasks-eyebrow').textContent = copy.tasks.eyebrow;
    $('#tasks-title').textContent = copy.tasks.title;
    $('#tasks-subtitle').textContent = copy.tasks.subtitle;
    renderTasks();

    // Leaderboard headers
    $('#lb-eyebrow').textContent = copy.leaderboard.eyebrow;
    $('#lb-title').textContent = copy.leaderboard.title;
    $('#lb-subtitle').textContent = copy.leaderboard.subtitle;
    $('[data-track="sim"]').textContent = copy.leaderboard.tracks.sim;
    $('[data-track="real"]').textContent = copy.leaderboard.tracks.real;
    $('[data-track="wbc"]').textContent = copy.leaderboard.tracks.wbc;
    $('#mountain-hint').textContent = copy.leaderboard.mountainHint;
    $('#lb-rank-label').textContent = copy.leaderboard.rankBy;
    $('#lb-type-label').textContent = copy.leaderboard.typeFilter;
    $('#lb-search').placeholder = copy.leaderboard.searchPlaceholder;
    $('#lb-footnote-left').textContent = copy.leaderboard.footnoteLeft;
    $('#lb-footnote-right').textContent = copy.leaderboard.footnoteRight;
    renderLeaderboard();

    // Architecture & Mascot
    $('#arch-eyebrow').textContent = copy.arch.eyebrow;
    $('#arch-title').textContent = copy.arch.title;
    $('#arch-desc').textContent = copy.arch.desc;
    $('#arch-supported-label').textContent = copy.arch.supportedLabel;
    $('#arch-cta-text').textContent = copy.arch.cta;
    if ($('#mascot-caption')) $('#mascot-caption').textContent = copy.arch.mascotCaption;
    syncDojoBots(lang);

    // Real-Eval Arena
    $('#arena-eyebrow').textContent = copy.arena.eyebrow;
    $('#arena-title').textContent = copy.arena.title;
    $('#arena-desc').textContent = copy.arena.desc;
    $('#arena-specs').innerHTML = copy.arena.specs
      .map(
        sp => `
        <div class="spec-tile">
          <div class="spec-tile-label">${sp.label}</div>
          <div class="spec-tile-val">${sp.val}</div>
          <div class="spec-tile-sub">${sp.sub}</div>
        </div>`
      )
      .join('');

    // Quote
    $('#quote-text').textContent = copy.quote.text;
    $('#quote-author').textContent = copy.quote.author;

    // Citations
    $('#cite-eyebrow').textContent = copy.cite.eyebrow;
    $('#cite-title').textContent = copy.cite.title;
    $('#cite-subtitle').textContent = copy.cite.subtitle;
    $('#copy-bibtex-label').textContent = copy.cite.copy;

    // Future Extensions
    $('#ext-eyebrow').textContent = copy.extensions.eyebrow;
    $('#ext-title').textContent = copy.extensions.title;
    $('#extensions-grid').innerHTML = copy.extensions.items
      .map(
        item => `
        <div class="ext-card">
          <div class="ext-icon" style="background:${item.bg}">${item.icon}</div>
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
        </div>`
      )
      .join('');

    // Institutions & Authors
    $('#uni-eyebrow').textContent = copy.institutions.eyebrow;
    $('#uni-title').textContent = copy.institutions.title;
    $('#authors-legend').textContent = copy.institutions.legend;
    $('#affil-pills').innerHTML = DATA.affiliations[state.lang]
      .map(a => `<span class="affil-pill">${a}</span>`)
      .join('');

    // Footer
    $('#footer-desc').textContent = copy.footer.desc;
    $('#footer-explore').textContent = copy.footer.explore;
    $('#footer-resources').textContent = copy.footer.resources;
    $('#footer-contact').textContent = copy.footer.contact;
    $('#footer-rights').textContent = copy.footer.rights;
  }

  /* ------------------------------------------------------------------------
     Hero Carousel
     ------------------------------------------------------------------------ */
  function renderHero() {
    const slides = t().hero;
    const viewport = $('#hero-slides');
    const dots = $('#hero-dots');

    viewport.innerHTML = slides
      .map((s, idx) => {
        const primaryHref = idx === 0 ? '#leaderboard' : idx === 1 ? '#eval' : DATA.repoUrl;
        const secondaryHref = idx === 0 ? '#intro' : idx === 1 ? '#benchmark' : '#architecture';
        const extAttr = idx === 2 ? 'target="_blank" rel="noopener"' : '';
        return `
          <div class="hero-slide ${idx === state.heroIndex ? 'active' : ''}" data-slide="${idx}">
            <img src="${s.image}" alt="${s.alt}" />
            <div class="hero-gradient-overlay"></div>
            <div class="hero-content">
              <span class="hero-badge">${s.badge}</span>
              <h1 class="hero-title">${s.title}</h1>
              <p class="hero-subtitle">${s.subtitle}</p>
              <div class="hero-cta-row">
                <a class="hero-glass-btn primary" href="${primaryHref}" ${extAttr}>${s.primaryCta} →</a>
                <a class="hero-glass-btn" href="${secondaryHref}">${s.secondaryCta}</a>
              </div>
            </div>
          </div>`;
      })
      .join('');

    dots.innerHTML = slides
      .map(
        (_, idx) =>
          `<button class="carousel-dot ${idx === state.heroIndex ? 'active' : ''}" aria-label="Slide ${idx + 1}" data-dot="${idx}"></button>`
      )
      .join('');

    $$('[data-dot]', dots).forEach(dot => {
      dot.addEventListener('click', () => {
        state.heroIndex = Number(dot.dataset.dot);
        updateHeroActive();
        resetHeroTimer();
      });
    });
  }

  function updateHeroActive() {
    $$('.hero-slide').forEach((el, idx) => el.classList.toggle('active', idx === state.heroIndex));
    $$('.carousel-dot').forEach((el, idx) => el.classList.toggle('active', idx === state.heroIndex));
  }

  function stepHero(delta) {
    const len = t().hero.length;
    state.heroIndex = (state.heroIndex + delta + len) % len;
    updateHeroActive();
    resetHeroTimer();
  }

  function resetHeroTimer() {
    clearInterval(state.heroTimer);
    state.heroTimer = setInterval(() => stepHero(1), 6500);
  }

  /* ------------------------------------------------------------------------
     Typing Prompt Animation (PokeBot Hero Detail)
     ------------------------------------------------------------------------ */
  function tickPrompt() {
    const prompts = t().prompts;
    const current = prompts[state.promptIndex % prompts.length];
    const target = $('#prompt-typed');

    if (!state.promptDeleting) {
      state.promptChar++;
      target.textContent = current.slice(0, state.promptChar);
      if (state.promptChar >= current.length) {
        state.promptDeleting = true;
        setTimeout(tickPrompt, 2300);
        return;
      }
      setTimeout(tickPrompt, 42);
    } else {
      state.promptChar--;
      target.textContent = current.slice(0, Math.max(0, state.promptChar));
      if (state.promptChar <= 0) {
        state.promptDeleting = false;
        state.promptIndex = (state.promptIndex + 1) % prompts.length;
        setTimeout(tickPrompt, 420);
        return;
      }
      setTimeout(tickPrompt, 22);
    }
  }

  /* ------------------------------------------------------------------------
     News Timeline
     ------------------------------------------------------------------------ */
  function renderNews() {
    $('#news-list').innerHTML = DATA.news
      .map(
        n => `
        <div class="news-item ${n.latest ? 'latest' : ''}">
          <div class="news-date">${n.date}</div>
          <div class="news-track"><span class="news-dot"></span></div>
          <div class="news-body">${state.lang === 'zh' ? n.zh : n.en}</div>
        </div>`
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     Visual Task Marquees (RoboDojo Style) & Modal
     ------------------------------------------------------------------------ */
  function buildTaskCards(items) {
    const doubled = [...items, ...items];
    return doubled
      .map(
        item => `
        <button class="task-card" data-task-id="${item.id}" type="button">
          ${
            item.video
              ? `<video class="task-card-img" autoplay loop muted playsinline preload="metadata" poster="${item.img}"><source src="${item.video}" type="video/mp4" /></video>`
              : `<img class="task-card-img" src="${item.img}" alt="${item.id}" loading="lazy" />`
          }
          <div class="task-card-overlay">
            <div class="task-card-top">
              <span class="task-cat ${item.cls}">${item.cat}</span>
            </div>
            <div class="task-name">${item.id}</div>
          </div>
        </button>`
      )
      .join('');
  }

  function renderTasks() {
    const r1 = $('#marquee-row-1');
    const r2 = $('#marquee-row-2');
    const r3 = $('#marquee-row-3');
    r1.innerHTML = buildTaskCards(DATA.tasksRow1);
    r2.innerHTML = buildTaskCards(DATA.tasksRow2);
    if (r3 && DATA.tasksRow3) r3.innerHTML = buildTaskCards(DATA.tasksRow3);

    const allTasks = [...DATA.tasksRow1, ...DATA.tasksRow2, ...(DATA.tasksRow3 || [])];
    $$('.task-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const task = allTasks.find(x => x.id === btn.dataset.taskId);
        if (task) openTaskModal(task);
      });
    });
  }

  function openTaskModal(task) {
    const m = t().modal;
    $('#modal-title').textContent = task.id;
    $('#modal-img-wrap').innerHTML = task.video
      ? `<video autoplay loop muted playsinline controls poster="${task.img}" style="width:100%;display:block;background:#0f172a;"><source src="${task.video}" type="video/mp4" /></video>`
      : `<img src="${task.img}" alt="${task.id}" style="width:100%;display:block;" />`;
    $('#modal-desc').textContent = task.en;
    $('#modal-meta').innerHTML = `
      <div class="spec-tile"><div class="spec-tile-label">${m.category}</div><div class="spec-tile-val">${task.cat}</div></div>
      <div class="spec-tile"><div class="spec-tile-label">${m.difficulty}</div><div class="spec-tile-val">${task.diff}</div></div>
      <div class="spec-tile"><div class="spec-tile-label">${m.horizon}</div><div class="spec-tile-val">${task.horizon}</div></div>
      <div class="spec-tile"><div class="spec-tile-label">${m.metrics}</div><div class="spec-tile-val" style="font-size:13px">${task.metrics}</div></div>
    `;
    $('#modal-close-btn').textContent = m.close;
    $('#task-modal').classList.add('open');
  }

  /* ------------------------------------------------------------------------
     Summit Ascent Mountain + Interactive Leaderboard Table
     ------------------------------------------------------------------------ */
  function getFilteredRows() {
    const raw = DATA.leaderboard[state.track] || [];
    const q = state.searchQuery.trim().toLowerCase();
    return raw
      .filter(row => {
        if (state.typeFilter !== 'ALL' && row.type !== state.typeFilter) return false;
        if (q && !row.model.toLowerCase().includes(q) && !row.contributor.toLowerCase().includes(q)) return false;
        return true;
      })
      .sort((a, b) => {
        const av = a[state.sortKey];
        const bv = b[state.sortKey];
        return state.sortDir === 'desc' ? bv - av : av - bv;
      });
  }

  function renderMountainPins(rows) {
    const layer = $('#mountain-pins');
    const metric = state.rankBy; // 'score' or 'sr'
    const sorted = [...rows].sort((a, b) => b[metric] - a[metric]);

    // Clean wide horizontal lanes across the mountain so pins and labels never collide
    const xLanes = [50, 31, 69, 18, 82, 41, 59, 13, 87];
    const placed = [];

    layer.innerHTML = sorted
      .map((row, idx) => {
        const val = row[metric];
        const xPct = xLanes[idx % xLanes.length];
        // Map score (25..100) cleanly across altitude (82% bottom -> 20% near summit)
        let yPct = Math.max(20, Math.min(82, 96 - val * 0.88));

        // Ensure no two nearby pins overlap vertically
        for (const p of placed) {
          if (Math.abs(p.x - xPct) < 16 && Math.abs(p.y - yPct) < 14) {
            yPct = Math.min(85, p.y + 15);
          }
        }
        placed.push({ x: xPct, y: yPct });

        const rankClass = idx < 3 ? `rank-${idx + 1}` : '';
        const shortName = row.model.split(' ')[0].replace(/-WholeBody$/, '');

        return `
          <button
            class="mountain-pin ${rankClass}"
            style="left:${xPct.toFixed(1)}%; top:${yPct.toFixed(1)}%;"
            data-pin-id="${row.id}"
            title="${row.model} — ${metric.toUpperCase()}: ${val.toFixed(1)}"
            type="button"
          >
            <span class="pin-bubble">${row.short}</span>
            <span class="pin-label">${shortName} · ${val.toFixed(1)}</span>
          </button>`;
      })
      .join('');

    $$('.mountain-pin', layer).forEach(pin => {
      pin.addEventListener('click', () => {
        state.highlightedModelId = pin.dataset.pinId;
        renderTableOnly(getFilteredRows());
        const tr = $(`tr[data-row-id="${state.highlightedModelId}"]`);
        if (tr) tr.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
  }

  function renderTableOnly(rows) {
    const c = t().leaderboard.cols;
    const cols = [
      { key: null, label: c.rank },
      { key: null, label: c.model },
      { key: null, label: c.type },
      { key: null, label: c.contributor },
      { key: 'score', label: c.score },
      { key: 'sr', label: c.sr },
      { key: 'loco', label: c.loco },
      { key: 'dex', label: c.dex },
      { key: 'long', label: c.long },
      { key: 'sim2real', label: c.sim2real }
    ];

    $('#lb-thead').innerHTML = `<tr>${cols
      .map(col => {
        if (!col.key) return `<th>${col.label}</th>`;
        const isSorted = state.sortKey === col.key;
        const arrow = isSorted ? (state.sortDir === 'desc' ? ' ↓' : ' ↑') : '';
        return `<th class="sortable ${isSorted ? 'sorted' : ''}" data-sort="${col.key}">${col.label}${arrow}</th>`;
      })
      .join('')}</tr>`;

    $$('#lb-thead th.sortable').forEach(th => {
      th.addEventListener('click', () => {
        const key = th.dataset.sort;
        if (state.sortKey === key) {
          state.sortDir = state.sortDir === 'desc' ? 'asc' : 'desc';
        } else {
          state.sortKey = key;
          state.sortDir = 'desc';
        }
        renderLeaderboard();
      });
    });

    const medals = ['🥇', '🥈', '🥉'];
    $('#lb-tbody').innerHTML = rows
      .map(
        (row, idx) => `
        <tr data-row-id="${row.id}" class="${state.highlightedModelId === row.id ? 'highlighted' : ''}">
          <td class="rank-cell">${idx < 3 ? medals[idx] : idx + 1}</td>
          <td class="model-cell">${row.model}</td>
          <td><span class="type-badge type-${row.type}">${row.type}</span></td>
          <td style="color:var(--ink-muted)">${row.contributor}</td>
          <td class="score-cell">${row.score.toFixed(1)}</td>
          <td class="metric-cell">${row.sr.toFixed(1)}%</td>
          <td class="metric-cell">${row.loco.toFixed(1)}</td>
          <td class="metric-cell">${row.dex.toFixed(1)}</td>
          <td class="metric-cell">${row.long.toFixed(1)}</td>
          <td class="metric-cell">${row.sim2real.toFixed(1)}</td>
        </tr>`
      )
      .join('');
  }

  function renderLeaderboard() {
    const rows = getFilteredRows();
    $('#mountain-count').textContent = `${rows.length} ${state.lang === 'zh' ? '个模型' : 'models'}`;
    renderMountainPins(rows);
    renderTableOnly(rows);
  }

  /* ------------------------------------------------------------------------
     Ecosystem Pills & Interactive Mascot ("戳一戳")
     ------------------------------------------------------------------------ */
  function renderEcosystem() {
    $('#pill-wall').innerHTML = DATA.ecosystemPills
      .map(name => `<span class="eco-pill">${name}</span>`)
      .join('');
    if (DATA.authors && $('#authors-list')) {
      $('#authors-list').innerHTML = DATA.authors.map(a => `<span>${a}</span>`).join('');
    }
    if (DATA.universities && $('#uni-grid')) {
      $('#uni-grid').innerHTML = DATA.universities
        .map((file, i) => `<img class="uni-logo" src="assets/universities/${file}" alt="Partner Institution ${i + 1}" loading="lazy" />`)
        .join('');
    }
  }

  function syncDojoBots(lang) {
    const msgs = DATA.mascotQuips[lang] || DATA.mascotQuips.zh;
    const inlineBot = $('#inline-dojo-bot');
    const floatBot = $('#floating-dojo-bot');
    [inlineBot, floatBot].forEach(bot => {
      if (bot && typeof bot.setMessages === 'function') {
        bot.setMessages(msgs);
      }
    });
  }

  function setupMascot() {
    // React with joy when copying BibTeX or clicking mountain pins
    const floatBot = $('#floating-dojo-bot');
    if (!floatBot) return;
    $('#copy-bibtex-btn').addEventListener('click', () => {
      if (typeof floatBot.setExpression === 'function') {
        floatBot.setExpression('happy', 2400);
        floatBot.hop();
        floatBot.say(state.lang === 'zh' ? 'BibTeX 已复制，感谢引用 ✨' : 'BibTeX copied! Thanks for citing ✨', 2600);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Spy & Back to Top
     ------------------------------------------------------------------------ */
  function setupScrollBehaviors() {
    const backBtn = $('#back-to-top');
    const sections = ['hero', 'benchmark', 'leaderboard', 'eval', 'cite'];
    const navLinks = $$('.nav-link');

    window.addEventListener(
      'scroll',
      () => {
        const y = window.scrollY;
        backBtn.classList.toggle('visible', y > 420);

        let activeId = 'hero';
        for (const id of sections) {
          const el = document.getElementById(id);
          if (el && el.offsetTop - 160 <= y) {
            activeId = id;
          }
        }
        navLinks.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === `#${activeId}`);
        });
      },
      { passive: true }
    );

    backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ------------------------------------------------------------------------
     Initialization
     ------------------------------------------------------------------------ */
  function init() {
    // BibTeX content
    $('#bibtex-code').textContent = DATA.bibtex;
    renderEcosystem();

    // Language switchers
    $$('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
    });

    // Hero arrows
    $('#hero-prev').addEventListener('click', () => stepHero(-1));
    $('#hero-next').addEventListener('click', () => stepHero(1));

    // Leaderboard track tabs
    $$('.track-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        state.track = tab.dataset.track;
        state.highlightedModelId = null;
        $$('.track-tab').forEach(x => x.classList.toggle('active', x === tab));
        renderLeaderboard();
      });
    });

    // Rank by toggle
    $$('[data-rankby]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.rankBy = btn.dataset.rankby;
        state.sortKey = state.rankBy;
        state.sortDir = 'desc';
        $$('[data-rankby]').forEach(x => x.classList.toggle('active', x === btn));
        renderLeaderboard();
      });
    });

    // Type filter & search
    $('#lb-type-select').addEventListener('change', e => {
      state.typeFilter = e.target.value;
      renderLeaderboard();
    });
    $('#lb-search').addEventListener('input', e => {
      state.searchQuery = e.target.value;
      renderLeaderboard();
    });

    // Copy BibTeX
    $('#copy-bibtex-btn').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(DATA.bibtex);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = DATA.bibtex;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToast(t().cite.copied);
    });

    // Modal close
    const closeModal = () => $('#task-modal').classList.remove('open');
    $('#modal-close-btn').addEventListener('click', closeModal);
    $('#task-modal').addEventListener('click', e => {
      if (e.target === $('#task-modal')) closeModal();
    });

    // Mobile drawer
    const drawer = $('#mobile-drawer');
    $('#mobile-menu-btn').addEventListener('click', () => drawer.classList.toggle('open'));
    $$('a', drawer).forEach(a => a.addEventListener('click', () => drawer.classList.remove('open')));

    setupMascot();
    setupScrollBehaviors();
    applyLanguage('en');
    resetHeroTimer();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
