/* ============================================================================
   HumanoidDojo — Evaluation Sub-Page: Stage-Wise Scoring & Task Rubric Explorer
   Instant-render, low-bandwidth architecture:
   - Loads 44 rubrics synchronously from window.HUMANOIDDOJO_RUBRICS (0 ms wait)
   - Hydrates eval_data/per_task_metrics.json asynchronously without blocking UI
   - 1 Featured Video Example defaults to lightweight Reference Demo (~54 KB)
   - Grid defaults to 10 cards on All(44) with "Show all" button + lazy images
   ============================================================================ */
(function () {
  const DATA = window.HUMANOIDDOJO_DATA;
  const BASE = window.ASSET_BASE || '../';
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const CAT_MAP = { H: 'Apartment', O: 'Office', R: 'Retail', I: 'Industry', S: 'Dex Store' };
  const STAGE_COLORS = ['#4db4bc', '#3ba7f0', '#2d5fd9', '#6366f1', '#8b5cf6', '#ec4899'];
  const FEATURED_CODES = ['H08', 'R07', 'H10', 'I09'];
  const MODEL_META = {
    'xiaomi-r1': { label: 'Xiaomi-R1', full: 'Xiaomi-Robotics-1' },
    fastwam: { label: 'Fast-WAM', full: 'Fast-WAM' },
    pi05: { label: 'π0.5', full: 'π0.5' },
    xr1: { label: 'XR-1', full: 'XR-1' },
    psi0: { label: 'Ψ0', full: 'Ψ0' },
    groot17: { label: 'GR00T N1.7', full: 'GR00T N1.7' },
  };

  let rubrics = Array.isArray(window.HUMANOIDDOJO_RUBRICS) ? window.HUMANOIDDOJO_RUBRICS : [];
  let evalSim = {};
  let envFilter = 'ALL';
  let diffFilter = 'ALL';
  let query = '';
  let showAllInAllTab = false;
  let featCode = 'H08';
  let featOptId = 'demo';

  function findTaskMedia(code) {
    const pool = (DATA && DATA.allTasks) || [];
    const hit = pool.find(t => t.id.startsWith(code + ' '));
    const title = hit ? hit.id.split(' · ')[1] : code;
    const img = hit ? hit.img : 'assets/four_scenes_preview.jpg?v=20261209e';
    const demoVideo = hit && hit.video ? hit.video : null;
    return { title, img, demoVideo };
  }

  function getMediaOptions(code) {
    const media = findTaskMedia(code);
    const options = [];

    if (media.demoVideo) {
      options.push({
        id: 'demo',
        label: 'Reference Demo',
        full: 'Reference Demonstration (Fast Preview)',
        type: 'video',
        src: BASE + media.demoVideo,
        poster: BASE + media.img,
      });
    }

    const modelOpts = [];
    Object.keys(MODEL_META).forEach(modKey => {
      const entry = evalSim[modKey] && evalSim[modKey][code];
      if (entry && entry.video) {
        modelOpts.push({
          id: modKey,
          label: MODEL_META[modKey].label,
          full: MODEL_META[modKey].full,
          type: 'video',
          src: BASE + entry.video,
          poster: BASE + media.img,
          ps: entry.ps,
          sr: entry.sr,
          episodes: entry.episodes || 20,
          stage_rates: Array.isArray(entry.stage_rates) ? entry.stage_rates : null,
        });
      }
    });

    modelOpts.sort((a, b) => (b.ps - a.ps) || (b.sr - a.sr));
    options.push(...modelOpts);

    options.push({
      id: 'figure',
      label: 'Paper Figure',
      full: 'Trajectory Overview Figure',
      type: 'image',
      src: BASE + media.img,
    });

    return { media, options, modelCount: modelOpts.length };
  }

  function rateColor(pct) {
    if (pct >= 60) return '#10b981';
    if (pct >= 25) return '#3ba7f0';
    if (pct > 0) return '#f59e0b';
    return '#94a3b8';
  }

  function renderStageTableHtml(item, cat, activeOpt) {
    const hasRates = activeOpt && Array.isArray(activeOpt.stage_rates) && activeOpt.stage_rates.length === item.stages.length;
    return `
      <table class="rubric-stage-table">
        <thead>
          <tr>
            <th>Stage</th>
            <th>Verifiable Completion Criterion (${cat} · ${item.diff})</th>
            <th class="num">dᵢ</th>
            <th class="num">kᵢ</th>
            <th class="num">Pts</th>
            ${hasRates ? `<th class="num" style="width:92px;">Pass Rate</th>` : ''}
          </tr>
        </thead>
        <tbody>
          ${item.stages
            .map((st, idx) => {
              const rateCell = hasRates
                ? (() => {
                    const r = activeOpt.stage_rates[idx];
                    return `<td class="num">
                      <div class="modal-rate-bar-wrap">
                        <div class="modal-rate-track"><div class="modal-rate-fill" style="width:${r}%;background:${rateColor(r)};"></div></div>
                        <span style="font-weight:700;color:${rateColor(r)};">${r.toFixed(0)}%</span>
                      </div>
                    </td>`;
                  })()
                : '';
              return `
                <tr>
                  <td class="st-idx"><i class="st-dot" style="background:${STAGE_COLORS[idx % STAGE_COLORS.length]};"></i>S${st.s}</td>
                  <td>${st.criterion}</td>
                  <td class="num">${st.d}</td>
                  <td class="num">${st.k}</td>
                  <td class="num pts">${st.pts.toFixed(2)}</td>
                  ${rateCell}
                </tr>`;
            })
            .join('')}
        </tbody>
      </table>`;
  }

  /* --------------------------------------------------------------------------
     1. Single Featured Live Video Example (defaults to fast ~54 KB Reference Demo)
     -------------------------------------------------------------------------- */
  function renderFeaturedExample() {
    const host = $('#eval-featured-example');
    if (!host || !rubrics.length) return;

    const item = rubrics.find(r => r.code === featCode) || rubrics[0];
    if (!item) return;
    const { media, options } = getMediaOptions(item.code);
    const videoOpts = options.filter(o => o.type === 'video');
    const activeOpt = videoOpts.find(o => o.id === featOptId) || videoOpts[0] || options[0];
    if (!activeOpt) return;
    featOptId = activeOpt.id;

    const cat = CAT_MAP[item.code[0]] || 'Main';
    const hasRates = Array.isArray(activeOpt.stage_rates) && activeOpt.stage_rates.length === item.stages.length;
    const barSegments = item.stages
      .map(
        (st, idx) =>
          `<div class="rubric-bar-seg" style="width:${st.pts}%;background:${STAGE_COLORS[idx % STAGE_COLORS.length]};" title="Stage ${st.s}: ${st.pts.toFixed(2)} pts"></div>`
      )
      .join('');

    host.innerHTML = `
      <div class="eval-feat-head">
        <div>
          <span class="eval-feat-eyebrow">FEATURED VIDEO EXAMPLE · FAST PREVIEW</span>
          <h3 class="eval-feat-title">${item.code} · ${media.title}</h3>
        </div>
        <div class="eval-feat-tasks" role="group" aria-label="Switch featured example task">
          ${FEATURED_CODES.map(c => {
            const m = findTaskMedia(c);
            const short = (m.title || c).split(' ').slice(0, 2).join(' ');
            return `<button class="modal-media-pill ${c === item.code ? 'active' : ''}" data-feat-task="${c}" type="button">${c} · ${short}</button>`;
          }).join('')}
        </div>
      </div>

      <div class="eval-feat-grid">
        <div class="eval-feat-left">
          <div class="eval-feat-vid-wrap">
            <video autoplay loop muted playsinline controls preload="metadata" poster="${activeOpt.poster || BASE + media.img}">
              <source src="${activeOpt.src}" type="video/mp4" />
            </video>
          </div>
          <div class="modal-media-switcher" style="margin:10px 0 0;">
            ${videoOpts
              .map(
                opt => `
              <button class="modal-media-pill ${opt.id === activeOpt.id ? 'active' : ''}" data-feat-opt="${opt.id}" type="button">
                ▶ ${opt.label}${typeof opt.ps === 'number' ? `<span class="pill-ps">${opt.ps.toFixed(1)} PS</span>` : ''}
              </button>`
              )
              .join('')}
          </div>
        </div>

        <div class="eval-feat-right">
          <p class="rubric-desc" style="margin-bottom:8px;">${item.desc}</p>
          ${
            hasRates
              ? `<div class="modal-kpi-strip" style="margin-bottom:10px;">
                  <span><strong>${activeOpt.full}</strong></span>
                  <span>·</span>
                  <span>SR: <strong>${activeOpt.sr.toFixed(1)}%</strong></span>
                  <span>·</span>
                  <span>PS: <strong>${activeOpt.ps.toFixed(1)} / 100</strong></span>
                  <span>·</span>
                  <span>${activeOpt.episodes} Episodes</span>
                </div>`
              : `<div class="modal-kpi-strip" style="margin-bottom:10px;">
                  <span><strong>Reference Demonstration</strong></span>
                  <span>·</span>
                  <span>${item.stages.length} Verifiable Stages · 100.0 pts</span>
                </div>`
          }
          <div class="rubric-weight-wrap" style="margin-bottom:10px;">
            <div class="rubric-weight-bar">${barSegments}</div>
          </div>
          ${renderStageTableHtml(item, cat, activeOpt)}
        </div>
      </div>
    `;

    $$('[data-feat-task]', host).forEach(btn => {
      btn.addEventListener('click', () => {
        featCode = btn.dataset.featTask;
        featOptId = 'demo';
        renderFeaturedExample();
      });
    });

    $$('[data-feat-opt]', host).forEach(btn => {
      btn.addEventListener('click', () => {
        featOptId = btn.dataset.featOpt;
        renderFeaturedExample();
      });
    });
  }

  /* --------------------------------------------------------------------------
     2. On-Demand Cinema Modal (loads video ONLY when user clicks a task card)
     -------------------------------------------------------------------------- */
  function openRubricModal(item, initialOptId) {
    const { media, options } = getMediaOptions(item.code);
    const cat = CAT_MAP[item.code[0]] || 'Main';

    let activeOpt =
      options.find(o => o.id === initialOptId) ||
      options.find(o => o.type === 'video') ||
      options[0];

    $('#modal-title').textContent = `${item.code} · ${media.title} (${item.stages.length} Stages · 100 pts)`;
    $('#modal-desc').textContent = item.desc;

    function renderModalContent() {
      const wrap = $('#modal-img-wrap');
      if (activeOpt.type === 'video') {
        wrap.innerHTML = `<video id="modal-video" autoplay loop muted playsinline controls preload="metadata" poster="${activeOpt.poster || ''}" style="width:100%;max-height:430px;display:block;object-fit:contain;background:#0b1120;"><source src="${activeOpt.src}" type="video/mp4" /></video>`;
      } else {
        wrap.innerHTML = `<img src="${activeOpt.src}" alt="${item.code}" style="width:100%;display:block;background:#ffffff;" />`;
      }

      const swWrap = $('#modal-switcher-wrap');
      if (swWrap) {
        swWrap.innerHTML = options.length > 1
          ? `<div class="modal-media-switcher">${options
              .map(
                opt => `
              <button class="modal-media-pill ${opt.id === activeOpt.id ? 'active' : ''}" data-modal-opt="${opt.id}" type="button">
                ${opt.type === 'video' ? '▶ ' : ''}${opt.label}${typeof opt.ps === 'number' ? `<span class="pill-ps">${opt.ps.toFixed(1)} PS</span>` : ''}
              </button>`
              )
              .join('')}</div>`
          : '';
        $$('[data-modal-opt]', swWrap).forEach(btn => {
          btn.addEventListener('click', () => {
            const hit = options.find(o => o.id === btn.dataset.modalOpt);
            if (hit && hit.id !== activeOpt.id) {
              activeOpt = hit;
              renderModalContent();
            }
          });
        });
      }

      const hasRates = Array.isArray(activeOpt.stage_rates) && activeOpt.stage_rates.length === item.stages.length;
      const kpiHtml = hasRates
        ? `<div class="modal-kpi-strip">
            <span><strong>${activeOpt.full}</strong></span>
            <span>·</span>
            <span>Success Rate: <strong>${activeOpt.sr.toFixed(1)}%</strong></span>
            <span>·</span>
            <span>Progress Score: <strong>${activeOpt.ps.toFixed(1)} / 100</strong></span>
            <span>·</span>
            <span>${activeOpt.episodes} Eval Episodes</span>
          </div>`
        : '';

      $('#modal-meta').innerHTML = `
        <div style="grid-column:1 / -1;">
          ${kpiHtml}
          ${renderStageTableHtml(item, cat, activeOpt)}
        </div>`;
    }

    renderModalContent();
    document.body.style.overflow = 'hidden';
    $('#task-modal').classList.add('open');
  }

  /* --------------------------------------------------------------------------
     3. Fast Rubric Grid (10 cards initially on All tab; lazy async images)
     -------------------------------------------------------------------------- */
  function renderRubrics() {
    const grid = $('#eval-task-grid');
    if (!grid) return;

    const q = query.trim().toLowerCase();
    const list = rubrics.filter(item => {
      const cat = CAT_MAP[item.code[0]] || '';
      if (envFilter !== 'ALL' && cat !== envFilter) return false;
      if (diffFilter !== 'ALL' && item.diff !== diffFilter) return false;
      if (q) {
        const media = findTaskMedia(item.code);
        const hay = `${item.code} ${media.title} ${item.desc} ${item.stages.map(s => s.criterion).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const isCapped = envFilter === 'ALL' && diffFilter === 'ALL' && !q && !showAllInAllTab && list.length > 10;
    const visibleList = isCapped ? list.slice(0, 10) : list;

    const countEl = $('#eval-rubric-count');
    if (countEl) {
      const stageTotal = list.reduce((acc, x) => acc + x.stages.length, 0);
      countEl.textContent = isCapped
        ? `Showing first 10 of ${list.length} tasks (${stageTotal} total verifiable stages · filter by scene or click below to load all)`
        : `Showing ${list.length} tasks · ${stageTotal} verifiable stages (click any card to stream rollout videos on demand)`;
    }

    const cardsHtml = visibleList.length
      ? visibleList
          .map(item => {
            const { media, options, modelCount } = getMediaOptions(item.code);
            const cat = CAT_MAP[item.code[0]] || 'Main';
            const topModel = options.find(o => typeof o.ps === 'number');
            const hasVideo = options.some(o => o.type === 'video');
            const barSegments = item.stages
              .map(
                (st, idx) =>
                  `<div class="rubric-bar-seg" style="width:${st.pts}%;background:${STAGE_COLORS[idx % STAGE_COLORS.length]};" title="Stage ${st.s}: ${st.pts.toFixed(2)} pts"></div>`
              )
              .join('');

            return `
              <article class="rubric-card">
                <div class="rubric-card-head">
                  <div class="rubric-head-left">
                    <span class="rubric-code">${item.code}</span>
                    <h3 class="rubric-title">${media.title}</h3>
                  </div>
                  <div class="rubric-head-right">
                    <span class="rubric-pill env">${cat}</span>
                    <span class="rubric-pill diff diff-${item.diff}">${item.diff}</span>
                  </div>
                </div>

                <div class="rubric-media-box" data-open-rubric="${item.code}" role="button" tabindex="0" aria-label="Open ${item.code} rollout video and stage pass rates">
                  <img src="${BASE + media.img}" alt="${item.code} · ${media.title}" loading="lazy" decoding="async" />
                  <span class="rubric-vid-badge">${
                    topModel
                      ? `Top: ${topModel.label} · ${topModel.ps.toFixed(1)} PS`
                      : item.code[0] === 'S'
                      ? 'Dex Store · Trajectory Figure'
                      : `${cat} · ${item.diff}`
                  }</span>
                  <span class="rubric-expand-btn">${
                    hasVideo
                      ? modelCount > 0
                        ? `▶ Play Video · ${modelCount} Models ↗`
                        : '▶ Play Video ↗'
                      : 'Inspect Figure ↗'
                  }</span>
                </div>

                <p class="rubric-desc">${item.desc}</p>

                <div class="rubric-weight-wrap">
                  <div class="rubric-weight-meta">
                    <span>Stage Point Allocation (Total 100.0 pts)</span>
                    <span>${item.stages.length} ${item.stages.length === 1 ? 'Stage' : 'Stages'}</span>
                  </div>
                  <div class="rubric-weight-bar">${barSegments}</div>
                </div>

                ${renderStageTableHtml(item, cat, null)}
              </article>`;
          })
          .join('')
      : `<div style="grid-column:1/-1;text-align:center;padding:36px;color:var(--muted);">No matching tasks or stages found. Try clearing filters.</div>`;

    const showMoreHtml = isCapped
      ? `<div style="grid-column:1/-1;text-align:center;padding:12px 0 6px;">
          <button class="outline-cta" id="eval-show-all-btn" type="button">Show all ${list.length} tasks (${list.length - visibleList.length} more) ↓</button>
        </div>`
      : '';

    grid.innerHTML = cardsHtml + showMoreHtml;

    const showAllBtn = $('#eval-show-all-btn', grid);
    if (showAllBtn) {
      showAllBtn.addEventListener('click', () => {
        showAllInAllTab = true;
        renderRubrics();
      });
    }

    $$('[data-open-rubric]', grid).forEach(el => {
      const open = () => {
        const hit = rubrics.find(x => x.code === el.dataset.openRubric);
        if (hit) openRubricModal(hit);
      };
      el.addEventListener('click', open);
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    // 1. Render IMMEDIATELY from synchronous stage_rubrics.js (0 ms wait!)
    if (rubrics.length) {
      renderFeaturedExample();
      renderRubrics();
    } else {
      fetch('stage_rubrics.json?v=20261206h')
        .then(r => (r.ok ? r.json() : []))
        .then(data => {
          if (Array.isArray(data) && data.length) {
            rubrics = data;
            renderFeaturedExample();
            renderRubrics();
          }
        })
        .catch(() => {});
    }

    // 2. Hydrate per_task_metrics.json asynchronously in background (never blocks page!)
    fetch(BASE + 'eval_data/per_task_metrics.json?v=20261206h')
      .then(r => (r.ok ? r.json() : null))
      .then(payload => {
        if (payload && payload.tracks && payload.tracks.sim) {
          evalSim = payload.tracks.sim;
          renderFeaturedExample();
          renderRubrics();
        }
      })
      .catch(() => {});

    $$('[data-eval-env]').forEach(btn => {
      btn.addEventListener('click', () => {
        envFilter = btn.dataset.evalEnv;
        $$('[data-eval-env]').forEach(b => b.classList.toggle('active', b === btn));
        renderRubrics();
      });
    });
    const diffSel = $('#eval-diff-select');
    if (diffSel) diffSel.addEventListener('change', e => { diffFilter = e.target.value; renderRubrics(); });
    const searchEl = $('#eval-task-search');
    if (searchEl) searchEl.addEventListener('input', e => { query = e.target.value; renderRubrics(); });

    // Wire RoboDojo-style Evaluation Application Form (#eval-apply-form)
    const form = $('#eval-apply-form');
    if (form) {
      $$('[data-eval-mode]', form).forEach(btn => {
        btn.addEventListener('click', () => {
          const active = $$('[data-eval-mode].active', form);
          if (btn.classList.contains('active') && active.length === 1) return;
          btn.classList.toggle('active');
        });
      });
      $$('[data-eval-ptype]', form).forEach(btn => {
        btn.addEventListener('click', () => btn.classList.toggle('active'));
      });
      form.addEventListener('submit', e => {
        e.preventDefault();
        const team = ($('#ea-team') && $('#ea-team').value.trim()) || '';
        const org = ($('#ea-org') && $('#ea-org').value.trim()) || '';
        const policy = ($('#ea-policy') && $('#ea-policy').value.trim()) || '';
        const email = ($('#ea-email') && $('#ea-email').value.trim()) || '';
        const repo = ($('#ea-repo') && $('#ea-repo').value.trim()) || 'N/A';
        const channel = ($('#ea-channel') && $('#ea-channel').value.trim()) || 'N/A';
        const tracks = $$('[data-eval-mode].active', form).map(b => b.dataset.evalMode).join(', ') || 'HumanoidDojo-Main';
        const ptypes = $$('[data-eval-ptype].active', form).map(b => b.dataset.evalPtype).join(', ') || 'VLA';

        const title = `[Eval Application] ${policy} (${team} / ${org})`;
        const body = [
          '### HumanoidDojo Official Evaluation Application',
          `- **Evaluation Track**: Simulation (${tracks})`,
          `- **Team**: ${team}`,
          `- **Organization**: ${org}`,
          `- **Policy Name**: ${policy}`,
          `- **Submission Type**: ${ptypes}`,
          `- **Email**: ${email}`,
          `- **Code / Checkpoint / Paper**: ${repo}`,
          `- **Preferred Contact**: ${channel}`,
          '- **Protocol Attestation**: Confirmed (20 episodes/task, unified WBC & stage scoring).'
        ].join('\n');

        try { navigator.clipboard.writeText(body); } catch {}
        const url = `https://github.com/HumanoidDojo/HumanoidDojo.github.io/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
        window.open(url, '_blank', 'noopener');
        const toast = $('#toast');
        if (toast) {
          toast.textContent = 'Evaluation request copied & opened on GitHub!';
          toast.classList.add('show');
          setTimeout(() => toast.classList.remove('show'), 2800);
        }
      });
    }
  });
})();
