/* ============================================================================
   HumanoidDojo — Evaluation Sub-Page Searchable Task Browser (Main 40 + Dex 4)
   ============================================================================ */
(function () {
  const DATA = window.HUMANOIDDOJO_DATA;
  const BASE = window.ASSET_BASE || '../';
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const DEX_TASKS = [
    {
      id: 'S01 · Oden skewer transfer',
      cat: 'Dex Store',
      diff: 'DEX (20-DoF)',
      horizon: '3 Stages',
      img: 'assets/four_scenes_preview.jpg',
      en: 'Transfer the designated beef meatball skewer by its bamboo shaft from the oden cooker into the red paper cup using the 20-DoF Wuji Hand v1.',
      metrics: 'S3: Release skewer with all 3 meatballs inside cup supported by base/inner wall.'
    },
    {
      id: 'S02 · Sausage skewer transfer',
      cat: 'Dex Store',
      diff: 'DEX (20-DoF)',
      horizon: '3 Stages',
      img: 'assets/four_scenes_preview.jpg',
      en: 'Grasp the rightmost sausage skewer by its bamboo shaft from the grill and transfer it cleanly into the foil tray.',
      metrics: 'S3: Release skewer with entire sausage inside tray supported by tray floor.'
    },
    {
      id: 'S03 · Broom & dustpan sweeping',
      cat: 'Dex Store',
      diff: 'DEX (20-DoF)',
      horizon: '3 Stages',
      img: 'assets/four_scenes_preview.jpg',
      en: 'Bimanually grasp dustpan (left) and hand broom (right), carry to tabletop, and sweep crumpled paper ball into the dustpan.',
      metrics: 'S3: Paper ball rests fully inside dustpan floor while keeping both tools controlled ≥0.5s.'
    },
    {
      id: 'S04 · Sugar cube into coffee mug',
      cat: 'Dex Store',
      diff: 'DEX (20-DoF)',
      horizon: '3 Stages',
      img: 'assets/four_scenes_preview.jpg',
      en: 'Precision five-finger grasp of a small sugar cube from the bowl and release inside the coffee mug.',
      metrics: 'S3: Release sugar cube fully inside mug supported by mug bottom.'
    }
  ];

  let envFilter = 'ALL';
  let diffFilter = 'ALL';
  let query = '';

  function openEvalTaskModal(task) {
    $('#modal-title').textContent = task.id;
    const imgSrc = BASE + task.img;
    const vidSrc = task.video ? BASE + task.video : null;
    $('#modal-img-wrap').innerHTML = vidSrc
      ? `<video id="modal-video" autoplay loop muted playsinline controls poster="${imgSrc}" style="width:100%;display:block;background:#0f172a;"><source src="${vidSrc}" type="video/mp4" /></video>`
      : `<img src="${imgSrc}" alt="${task.id}" style="width:100%;display:block;" />`;
    $('#modal-desc').textContent = task.en;
    $('#modal-meta').innerHTML = `
      <div class="spec-tile"><div class="spec-tile-label">Environment</div><div class="spec-tile-val">${task.cat}</div></div>
      <div class="spec-tile"><div class="spec-tile-label">Difficulty</div><div class="spec-tile-val">${task.diff}</div></div>
      <div class="spec-tile"><div class="spec-tile-label">Scoring Stages</div><div class="spec-tile-val">${task.horizon}</div></div>
      <div class="spec-tile"><div class="spec-tile-label">Completion Condition</div><div class="spec-tile-val" style="font-size:12.5px">${task.metrics}</div></div>`;
    document.body.style.overflow = 'hidden';
    $('#task-modal').classList.add('open');
  }

  function renderGrid() {
    const grid = $('#eval-task-grid');
    if (!grid) return;
    const pool = [...(DATA.allTasks || []), ...DEX_TASKS];
    const q = query.trim().toLowerCase();
    const list = pool.filter(t => {
      if (envFilter !== 'ALL' && t.cat !== envFilter) return false;
      if (diffFilter !== 'ALL' && !(t.diff || '').startsWith(diffFilter)) return false;
      if (q && !t.id.toLowerCase().includes(q) && !t.en.toLowerCase().includes(q)) return false;
      return true;
    });

    grid.innerHTML = list.length
      ? list
          .map(t => {
            const diffShort = t.diff ? t.diff.split(' ')[0] : '';
            const imgSrc = BASE + t.img;
            return `
              <button class="eval-task-card" data-etid="${t.id}" type="button">
                <div class="eval-task-thumb">
                  <img src="${imgSrc}" alt="${t.id}" loading="lazy" />
                  <div class="eval-task-badges">
                    <span class="task-cat">${t.cat}</span>
                    <span class="task-cat" style="background:rgba(15,23,42,0.74);color:#fff;font-family:var(--font-mono);">${diffShort}</span>
                  </div>
                  ${t.video ? '<span class="eval-vid-pill">▶ Video</span>' : ''}
                </div>
                <div class="eval-task-body">
                  <div class="eval-task-title">${t.id}</div>
                  <p class="eval-task-desc">${t.en}</p>
                  <div class="eval-task-foot">
                    <span>${t.horizon}</span>
                    <span style="color:var(--accent);font-weight:600;">Inspect →</span>
                  </div>
                </div>
              </button>`;
          })
          .join('')
      : `<div style="grid-column:1/-1;text-align:center;padding:36px;color:var(--muted);">No matching tasks found. Try clearing filters.</div>`;

    $$('[data-etid]', grid).forEach(btn => {
      btn.addEventListener('click', () => {
        const hit = pool.find(x => x.id === btn.dataset.etid);
        if (hit) openEvalTaskModal(hit);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderGrid();
    $$('[data-eval-env]').forEach(btn => {
      btn.addEventListener('click', () => {
        envFilter = btn.dataset.evalEnv;
        $$('[data-eval-env]').forEach(b => b.classList.toggle('active', b === btn));
        renderGrid();
      });
    });
    const diffSel = $('#eval-diff-select');
    if (diffSel) diffSel.addEventListener('change', e => { diffFilter = e.target.value; renderGrid(); });
    const searchEl = $('#eval-task-search');
    if (searchEl) searchEl.addEventListener('input', e => { query = e.target.value; renderGrid(); });
  });
})();
