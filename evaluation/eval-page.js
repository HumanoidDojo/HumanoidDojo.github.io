/* ============================================================================
   HumanoidDojo — Evaluation Sub-Page Stage-by-Stage Scoring Rubric Explorer
   Loads exact Table 6 (40 Main, 129 stages) & Table 7 (4 Dex, 12 stages)
   rubrics with verifiable stage criteria, di, ki, and Max. pts. (sum = 100).
   ============================================================================ */
(function () {
  const DATA = window.HUMANOIDDOJO_DATA;
  const BASE = window.ASSET_BASE || '../';
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const CAT_MAP = { H: 'Apartment', O: 'Office', R: 'Retail', I: 'Industry', S: 'Dex Store' };
  const STAGE_COLORS = ['#4db4bc', '#3ba7f0', '#2d5fd9', '#6366f1', '#8b5cf6', '#ec4899'];

  let rubrics = [];
  let envFilter = 'ALL';
  let diffFilter = 'ALL';
  let query = '';

  function findTaskMedia(code) {
    const pool = (DATA && DATA.allTasks) || [];
    const hit = pool.find(t => t.id.startsWith(code + ' '));
    const title = hit ? hit.id.split(' · ')[1] : code;
    const img = hit ? hit.img : 'assets/four_scenes_preview.jpg';
    const video = hit && hit.video ? hit.video : null;
    return { title, img, video };
  }

  function openRubricModal(item) {
    const media = findTaskMedia(item.code);
    const cat = CAT_MAP[item.code[0]] || 'Main';
    const imgSrc = BASE + media.img;
    const vidSrc = media.video ? BASE + media.video : null;

    $('#modal-title').textContent = `${item.code} · ${media.title} (${item.stages.length} Stages · 100 pts)`;
    $('#modal-img-wrap').innerHTML = vidSrc
      ? `<video id="modal-video" autoplay loop muted playsinline controls poster="${imgSrc}" style="width:100%;display:block;background:#0f172a;"><source src="${vidSrc}" type="video/mp4" /></video>`
      : `<img src="${imgSrc}" alt="${item.code}" style="width:100%;display:block;" />`;

    $('#modal-desc').textContent = item.desc;
    $('#modal-meta').innerHTML = `
      <div style="grid-column:1 / -1;">
        <table class="rubric-stage-table">
          <thead>
            <tr>
              <th>Stage</th>
              <th>Verifiable Completion Criterion (${cat} · ${item.diff})</th>
              <th class="num">dᵢ</th>
              <th class="num">kᵢ</th>
              <th class="num">Max Pts</th>
            </tr>
          </thead>
          <tbody>
            ${item.stages
              .map(
                st => `
              <tr>
                <td class="st-idx">S${st.s}</td>
                <td>${st.criterion}</td>
                <td class="num">${st.d}</td>
                <td class="num">${st.k}</td>
                <td class="num pts">${st.pts.toFixed(2)}</td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>`;

    document.body.style.overflow = 'hidden';
    $('#task-modal').classList.add('open');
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
      countEl.textContent = `Showing ${list.length} tasks · ${stageTotal} verifiable stages`;
    }

    grid.innerHTML = list.length
      ? list
          .map(item => {
            const media = findTaskMedia(item.code);
            const cat = CAT_MAP[item.code[0]] || 'Main';
            const barSegments = item.stages
              .map(
                (st, idx) =>
                  `<div class="rubric-bar-seg" style="width:${st.pts}%;background:${STAGE_COLORS[idx % STAGE_COLORS.length]};" title="Stage ${st.s}: ${st.pts.toFixed(1)} pts"></div>`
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
                    <button class="rubric-media-btn" data-open-rubric="${item.code}" type="button">
                      ${media.video ? '▶ Video' : 'Figure'} ↗
                    </button>
                  </div>
                </div>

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

    $$('[data-open-rubric]', grid).forEach(btn => {
      btn.addEventListener('click', () => {
        const hit = rubrics.find(x => x.code === btn.dataset.openRubric);
        if (hit) openRubricModal(hit);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', async () => {
    try {
      const res = await fetch('stage_rubrics.json?v=20261206d');
      if (res.ok) rubrics = await res.json();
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
