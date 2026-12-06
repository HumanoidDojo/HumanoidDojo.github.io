/* ============================================================================
   HumanoidDojo — Evaluation Sub-Page: Stage-Wise Scoring & Video Rollout Explorer
   Pairs real MP4 rollout/demo videos (all 40 Main tasks × 6 models + 13 demos)
   with exact Table 6 & Table 7 verifiable stage rubrics (141 stages, sum = 100).
   ============================================================================ */
(function () {
  const DATA = window.HUMANOIDDOJO_DATA;
  const BASE = window.ASSET_BASE || '../';
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const CAT_MAP = { H: 'Apartment', O: 'Office', R: 'Retail', I: 'Industry', S: 'Dex Store' };
  const STAGE_COLORS = ['#4db4bc', '#3ba7f0', '#2d5fd9', '#6366f1', '#8b5cf6', '#ec4899'];
  const MODEL_META = {
    'xiaomi-r1': { label: 'Xiaomi-R1', full: 'Xiaomi-Robotics-1' },
    fastwam: { label: 'Fast-WAM', full: 'Fast-WAM' },
    pi05: { label: 'π0.5', full: 'π0.5' },
    xr1: { label: 'XR-1', full: 'XR-1' },
    psi0: { label: 'Ψ0', full: 'Ψ0' },
    groot17: { label: 'GR00T N1.7', full: 'GR00T N1.7' },
  };

  let rubrics = [];
  let evalSim = {};
  let envFilter = 'ALL';
  let diffFilter = 'ALL';
  let query = '';
  let videoObserver = null;

  function findTaskMedia(code) {
    const pool = (DATA && DATA.allTasks) || [];
    const hit = pool.find(t => t.id.startsWith(code + ' '));
    const title = hit ? hit.id.split(' · ')[1] : code;
    const img = hit ? hit.img : 'assets/four_scenes_preview.jpg';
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
        full: 'Reference Demonstration',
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

  function openRubricModal(item, initialOptId) {
    const { media, options } = getMediaOptions(item.code);
    const cat = CAT_MAP[item.code[0]] || 'Main';

    // Default to first video (Reference Demo if available, else top-scoring policy rollout)
    let activeOpt =
      options.find(o => o.id === initialOptId) ||
      options.find(o => o.type === 'video') ||
      options[0];

    $('#modal-title').textContent = `${item.code} · ${media.title} (${item.stages.length} Stages · 100 pts)`;
    $('#modal-desc').textContent = item.desc;

    function renderModalContent() {
      const wrap = $('#modal-img-wrap');
      if (activeOpt.type === 'video') {
        wrap.innerHTML = `<video id="modal-video" autoplay loop muted playsinline controls poster="${activeOpt.poster || ''}" style="width:100%;max-height:430px;display:block;object-fit:contain;background:#0b1120;"><source src="${activeOpt.src}" type="video/mp4" /></video>`;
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
          <table class="rubric-stage-table">
            <thead>
              <tr>
                <th>Stage</th>
                <th>Verifiable Completion Criterion (${cat} · ${item.diff})</th>
                <th class="num">dᵢ</th>
                <th class="num">kᵢ</th>
                <th class="num">Max Pts</th>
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
          </table>
        </div>`;
    }

    renderModalContent();
    document.body.style.overflow = 'hidden';
    $('#task-modal').classList.add('open');
  }

  function setupLazyVideoObserver(grid) {
    if (videoObserver) {
      videoObserver.disconnect();
      videoObserver = null;
    }
    const vids = $$('video.rubric-video', grid);
    if (!vids.length) return;

    if (!('IntersectionObserver' in window)) {
      vids.forEach(v => {
        if (!v.src && v.dataset.src) {
          v.src = v.dataset.src;
          v.play().catch(() => {});
        }
      });
      return;
    }

    videoObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          const v = entry.target;
          if (entry.isIntersecting) {
            if (!v.src && v.dataset.src) {
              v.src = v.dataset.src;
            }
            v.play().catch(() => {});
          } else if (!v.paused) {
            v.pause();
          }
        });
      },
      { rootMargin: '180px 0px', threshold: 0.08 }
    );

    vids.forEach(v => videoObserver.observe(v));
  }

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

    const countEl = $('#eval-rubric-count');
    if (countEl) {
      const stageTotal = list.reduce((acc, x) => acc + x.stages.length, 0);
      const vidTasks = list.filter(x => getMediaOptions(x.code).options.some(o => o.type === 'video')).length;
      countEl.textContent = `Showing ${list.length} tasks · ${stageTotal} verifiable stages · ${vidTasks} live video rollouts`;
    }

    grid.innerHTML = list.length
      ? list
          .map(item => {
            const { media, options, modelCount } = getMediaOptions(item.code);
            const cat = CAT_MAP[item.code[0]] || 'Main';
            const primaryVid = options.find(o => o.type === 'video');
            const barSegments = item.stages
              .map(
                (st, idx) =>
                  `<div class="rubric-bar-seg" style="width:${st.pts}%;background:${STAGE_COLORS[idx % STAGE_COLORS.length]};" title="Stage ${st.s}: ${st.pts.toFixed(1)} pts"></div>`
              )
              .join('');

            const mediaBoxHtml = primaryVid
              ? `<div class="rubric-media-box" data-open-rubric="${item.code}" role="button" tabindex="0" aria-label="Open ${item.code} rollout video and stage pass rates">
                  <video class="rubric-video" loop muted playsinline preload="none" data-src="${primaryVid.src}" poster="${BASE + media.img}"></video>
                  <span class="rubric-vid-badge">${
                    primaryVid.id === 'demo'
                      ? '▶ Reference Demo'
                      : `▶ ${primaryVid.label} · ${primaryVid.ps.toFixed(1)} PS`
                  }</span>
                  <span class="rubric-expand-btn">${modelCount > 0 ? `Compare ${modelCount} Models ↗` : 'Expand Video ↗'}</span>
                </div>`
              : `<div class="rubric-media-box" data-open-rubric="${item.code}" role="button" tabindex="0" aria-label="Inspect ${item.code} figure">
                  <img src="${BASE + media.img}" alt="${item.code}" loading="lazy" />
                  <span class="rubric-vid-badge">Dex Store · Trajectory Figure</span>
                  <span class="rubric-expand-btn">Inspect ↗</span>
                </div>`;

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

                ${mediaBoxHtml}

                <p class="rubric-desc">${item.desc}</p>

                <div class="rubric-weight-wrap">
                  <div class="rubric-weight-meta">
                    <span>Stage Point Allocation (Total 100.0 pts)</span>
                    <span>${item.stages.length} ${item.stages.length === 1 ? 'Stage' : 'Stages'}</span>
                  </div>
                  <div class="rubric-weight-bar">${barSegments}</div>
                </div>

                <table class="rubric-stage-table">
                  <thead>
                    <tr>
                      <th>Stage</th>
                      <th>Verifiable Completion Criterion</th>
                      <th class="num" title="Difficulty weight d_i (1–3)">dᵢ</th>
                      <th class="num" title="Criticality weight k_i (1–3)">kᵢ</th>
                      <th class="num">Pts</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${item.stages
                      .map(
                        (st, idx) => `
                      <tr>
                        <td class="st-idx"><i class="st-dot" style="background:${STAGE_COLORS[idx % STAGE_COLORS.length]};"></i>S${st.s}</td>
                        <td>${st.criterion}</td>
                        <td class="num">${st.d}</td>
                        <td class="num">${st.k}</td>
                        <td class="num pts">${st.pts.toFixed(1)}</td>
                      </tr>`
                      )
                      .join('')}
                  </tbody>
                </table>
              </article>`;
          })
          .join('')
      : `<div style="grid-column:1/-1;text-align:center;padding:36px;color:var(--muted);">No matching tasks or stages found. Try clearing filters.</div>`;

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

    setupLazyVideoObserver(grid);
  }

  document.addEventListener('DOMContentLoaded', async () => {
    try {
      const [rubRes, evalRes] = await Promise.all([
        fetch('stage_rubrics.json?v=20261206e'),
        fetch(BASE + 'eval_data/per_task_metrics.json?v=20261206e'),
      ]);
      if (rubRes.ok) rubrics = await rubRes.json();
      if (evalRes.ok) {
        const payload = await evalRes.json();
        evalSim = (payload && payload.tracks && payload.tracks.sim) || {};
      }
    } catch {}
    renderRubrics();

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
  });
})();
