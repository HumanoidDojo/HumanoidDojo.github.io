/* ============================================================================
   HumanoidDojo — Scroll Choreography & Real Stage-Wise Rollout Inspector
   1. Scroll-triggered [data-reveal] smooth glide animations (IntersectionObserver)
   2. Viewport gating (.is-off) to pause off-screen marquees & videos
   3. Subtle Hero scroll-depth parallax morph
   4. Real Stage-Wise Diagnostics & Policy Rollout Inspector (#architecture)
      - 100% real data from evaluation/stage_rubrics.json (Table 6) &
        eval_data/per_task_metrics.json (20-episode empirical stage pass rates)
      - Zero synthetic telemetry or approximated scores
   ============================================================================ */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const BASE = window.ASSET_BASE || '';
  const asset = p => (p && !/^https?:|^\//.test(p) ? BASE + p : p);
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --------------------------------------------------------------------------
     1. Scroll-Triggered Reveals & Viewport Gating (.is-off)
     -------------------------------------------------------------------------- */
  function initScrollChoreography() {
    const revealEls = $$('[data-reveal]');
    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(el => el.classList.add('in'));
    } else {
      const revObs = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              revObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
      );
      revealEls.forEach(el => revObs.observe(el));
    }

    if ('IntersectionObserver' in window) {
      const gateObs = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            entry.target.classList.toggle('is-off', !entry.isIntersecting);
          });
        },
        { rootMargin: '140px 0px 140px 0px' }
      );
      $$('.marquee-wrapper, #halo-stack-card').forEach(el => gateObs.observe(el));
    }

    // Subtle Apple-style Hero scroll-depth morph as user scrolls into Paper Overview
    const heroFrame = $('.hero-main-frame');
    if (heroFrame && !reducedMotion) {
      let ticking = false;
      window.addEventListener(
        'scroll',
        () => {
          if (ticking) return;
          ticking = true;
          requestAnimationFrame(() => {
            const p = Math.max(0, Math.min(1, window.scrollY / 560));
            const scale = (1 - p * 0.045).toFixed(4);
            const ty = (p * 18).toFixed(1);
            const op = (1 - p * 0.28).toFixed(3);
            heroFrame.style.transform = `translate3d(0, ${ty}px, 0) scale(${scale})`;
            heroFrame.style.opacity = op;
            ticking = false;
          });
        },
        { passive: true }
      );
    }
  }

  /* --------------------------------------------------------------------------
     2. Real Stage-Wise Diagnostics & Policy Rollout Inspector (#architecture)
     -------------------------------------------------------------------------- */
  const STAGE_COLORS = ['#4db4bc', '#3ba7f0', '#2d5fd9', '#6366f1', '#8b5cf6', '#ec4899'];
  const MODEL_ORDER = [
    { id: 'xiaomi-r1', label: 'Xiaomi-R1', full: 'Xiaomi-Robotics-1' },
    { id: 'fastwam', label: 'Fast-WAM', full: 'Fast-WAM' },
    { id: 'pi05', label: 'π0.5', full: 'π0.5' },
    { id: 'xr1', label: 'XR-1', full: 'XR-1' },
    { id: 'psi0', label: 'Ψ0', full: 'Ψ0' },
    { id: 'groot17', label: 'GR00T N1.7', full: 'GR00T N1.7' },
  ];
  const DEMO_MAP = {
    R07: { video: 'assets/videos/r07.mp4', poster: 'assets/tasks/r07.jpg' },
    I09: { video: 'assets/videos/i09.mp4', poster: 'assets/tasks/i09.jpg' },
    H08: { video: 'assets/videos/h08.mp4', poster: 'assets/tasks/h08.jpg' },
    H10: { video: 'assets/videos/h10.mp4', poster: 'assets/tasks/h10.jpg' },
  };

  function rateColor(pct) {
    if (pct >= 60) return '#22c55e';
    if (pct >= 25) return '#38bdf8';
    if (pct > 0) return '#f59e0b';
    return '#64748b';
  }

  async function initRealStageInspector() {
    const card = $('#halo-stack-card');
    const vid = $('#halo-demo-vid');
    const stageList = $('#halo-stage-list');
    if (!card || !vid || !stageList) return;

    const policyPills = $('#halo-policy-pills');
    const statusText = $('#halo-status-text');
    const taskBadge = $('#halo-task-badge');
    const promptText = $('#halo-prompt-text');
    const kpiBadge = $('#halo-kpi-badge');
    const weightBar = $('#halo-weight-bar');
    const progFill = $('#halo-prog-fill');
    const playBtn = $('#halo-play-btn');

    let rubricsByCode = {};
    let evalSim = {};

    try {
      const [rubRes, evalRes] = await Promise.all([
        fetch(asset('evaluation/stage_rubrics.json?v=20261206f')),
        fetch(asset('eval_data/per_task_metrics.json?v=20261206f')),
      ]);
      if (rubRes.ok) {
        const list = await rubRes.json();
        list.forEach(item => { rubricsByCode[item.code] = item; });
      }
      if (evalRes.ok) {
        const payload = await evalRes.json();
        evalSim = (payload && payload.tracks && payload.tracks.sim) || {};
      }
    } catch {}

    let activeTask = 'R07';
    let activeSource = null; // policy id or 'demo'
    let paused = false;
    let speed = 1.0;

    function getBestPolicyId(code) {
      let bestId = 'demo';
      let bestPs = -1;
      MODEL_ORDER.forEach(m => {
        const e = evalSim[m.id] && evalSim[m.id][code];
        if (e && e.ps > bestPs) {
          bestPs = e.ps;
          bestId = m.id;
        }
      });
      return bestId;
    }

    function renderInspector() {
      const rubric = rubricsByCode[activeTask];
      if (!rubric) return;

      const demo = DEMO_MAP[activeTask] || {};
      const opts = [];
      MODEL_ORDER.forEach(m => {
        const e = evalSim[m.id] && evalSim[m.id][activeTask];
        if (e && e.video) {
          opts.push({
            id: m.id,
            label: m.label,
            full: m.full,
            video: e.video,
            sr: e.sr,
            ps: e.ps,
            episodes: e.episodes || 20,
            stage_rates: e.stage_rates || [],
          });
        }
      });
      opts.sort((a, b) => (b.ps - a.ps) || (b.sr - a.sr));
      if (demo.video) {
        opts.push({
          id: 'demo',
          label: 'Demo',
          full: 'Reference Teleop Demonstration',
          video: demo.video,
          isDemo: true,
        });
      }

      if (!activeSource || !opts.some(o => o.id === activeSource)) {
        activeSource = getBestPolicyId(activeTask);
      }
      const cur = opts.find(o => o.id === activeSource) || opts[0];
      if (!cur) return;

      // Update task tabs
      $$('[data-hclip]').forEach(b => b.classList.toggle('active', b.dataset.hclip === activeTask));

      // Render policy pills
      if (policyPills) {
        policyPills.innerHTML = opts
          .map(
            o => `<button class="halo-lane-btn ${o.id === cur.id ? 'active' : ''}" data-hpol="${o.id}" type="button">${o.label}${
              o.isDemo ? '' : ` · ${o.ps.toFixed(1)}`
            }</button>`
          )
          .join('');
        $$('[data-hpol]', policyPills).forEach(btn => {
          btn.addEventListener('click', () => {
            activeSource = btn.dataset.hpol;
            renderInspector();
          });
        });
      }

      // Update video
      const nextSrc = asset(cur.video);
      if (vid.dataset.loadedSrc !== nextSrc) {
        vid.dataset.loadedSrc = nextSrc;
        vid.poster = asset(demo.poster || '');
        vid.src = nextSrc;
        vid.playbackRate = speed;
        vid.load();
        if (!paused) vid.play().catch(() => {});
      }

      if (taskBadge) taskBadge.textContent = `${rubric.code} · ${rubric.diff}`;
      if (promptText) promptText.textContent = rubric.desc;

      if (cur.isDemo) {
        if (statusText) statusText.textContent = 'Reference Demo · Full Trajectory';
        if (kpiBadge) kpiBadge.textContent = `Reference Rubric · ${rubric.stages.length} Stages · 100.0 pts`;
      } else {
        if (statusText) statusText.textContent = `${cur.label} · ${cur.ps.toFixed(1)} PS · ${cur.sr.toFixed(1)}% SR`;
        if (kpiBadge) kpiBadge.textContent = `PS ${cur.ps.toFixed(1)} / 100 · SR ${cur.sr.toFixed(1)}% (${cur.episodes} ep)`;
      }

      if (weightBar) {
        weightBar.innerHTML = rubric.stages
          .map(
            (st, i) =>
              `<div class="halo-weight-seg" style="width:${st.pts}%;background:${STAGE_COLORS[i % STAGE_COLORS.length]};" title="Stage ${st.s}: ${st.pts.toFixed(2)} pts"></div>`
          )
          .join('');
      }

      stageList.innerHTML = rubric.stages
        .map((st, i) => {
          const color = STAGE_COLORS[i % STAGE_COLORS.length];
          const hasRate = !cur.isDemo && Array.isArray(cur.stage_rates) && typeof cur.stage_rates[i] === 'number';
          const rate = hasRate ? cur.stage_rates[i] : null;
          const rCol = hasRate ? rateColor(rate) : color;
          return `
            <div class="halo-stage-row">
              <div class="halo-st-tag"><span class="halo-st-dot" style="background:${color};"></span>S${st.s}</div>
              <div class="halo-st-body">
                <div class="halo-st-crit">${st.criterion}</div>
                <div class="halo-st-meta">dᵢ = ${st.d} · kᵢ = ${st.k} · Weight ${st.pts.toFixed(2)} pts</div>
              </div>
              <div class="halo-st-rate">
                ${
                  hasRate
                    ? `<span style="color:${rCol};">${rate.toFixed(0)}% pass</span>
                       <div class="halo-st-bar-track"><div class="halo-st-bar-fill" style="width:${rate}%;background:${rCol};"></div></div>`
                    : `<span style="color:#7de0ff;">+${st.pts.toFixed(1)} pts</span>
                       <div class="halo-st-bar-track"><div class="halo-st-bar-fill" style="width:${st.pts}%;background:${color};"></div></div>`
                }
              </div>
            </div>`;
        })
        .join('');
    }

    // Task switcher
    $$('[data-hclip]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTask = btn.dataset.hclip;
        activeSource = getBestPolicyId(activeTask);
        renderInspector();
      });
    });

    if (playBtn) {
      playBtn.addEventListener('click', () => {
        paused = !paused;
        if (paused) vid.pause();
        else vid.play().catch(() => {});
        playBtn.textContent = paused ? '▶' : '❚❚';
        playBtn.setAttribute('aria-label', paused ? 'Play video' : 'Pause video');
      });
    }

    $$('[data-hspeed]', card).forEach(btn => {
      btn.addEventListener('click', () => {
        speed = Number(btn.dataset.hspeed) || 1;
        vid.playbackRate = speed;
        $$('[data-hspeed]', card).forEach(b => b.classList.toggle('active', b === btn));
      });
    });

    // Smooth real video playback bar (no synthetic waves)
    vid.addEventListener('timeupdate', () => {
      if (progFill && vid.duration && isFinite(vid.duration) && vid.duration > 0) {
        progFill.style.width = `${((vid.currentTime / vid.duration) * 100).toFixed(1)}%`;
      }
    });

    renderInspector();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initScrollChoreography();
    initRealStageInspector();
  });
})();
