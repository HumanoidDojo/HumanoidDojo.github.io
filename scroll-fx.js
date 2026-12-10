/* ============================================================================
   HumanoidDojo — Scroll Choreography & Real Stage-Wise Rollout Inspector
   1. Scroll-triggered [data-reveal] smooth glide animations (IntersectionObserver)
   2. Viewport gating (.is-off) to pause off-screen marquees & videos
   3. Subtle Hero scroll-depth parallax morph
   4. Real Stage-Wise Diagnostics & Policy Rollout Inspector (#architecture)
      - Instant synchronous render from window.HUMANOIDDOJO_RUBRICS (0 ms wait)
      - Defaults to ultra-lightweight Reference Demo (~54 KB) for instant load
      - Hydrates real 20-episode policy rollouts asynchronously in background
   ============================================================================ */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const BASE = window.ASSET_BASE || '';
  const asset = p => (p && !/^https?:|^\//.test(p) ? BASE + p : p);
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  const STAGE_COLORS = ['#4db4bc', '#3ba7f0', '#2d5fd9', '#6366f1', '#8b5cf6', '#ec4899'];
  const MODEL_ORDER = [
    { id: 'xiaomi-r1', label: 'Xiaomi-R1', full: 'Xiaomi-Robotics-1' },
    { id: 'fastwam', label: 'Fast-WAM', full: 'Fast-WAM' },
    { id: 'pi05', label: 'π0.5', full: 'π0.5' },
    { id: 'xr1', label: 'XR-1', full: 'XR-1' },
    { id: 'psi0', label: 'Ψ0', full: 'Ψ0' },
    { id: 'groot17', label: 'GR00T N1.7', full: 'GR00T N1.7' },
  ];
  const POSTER_MAP = {
    R07: 'assets/tasks/r07.jpg',
    H08: 'assets/tasks/h08.jpg',
    H10: 'assets/tasks/h10.jpg',
    I09: 'assets/tasks/i09.jpg',
  };

  // Verified per-stage playback windows (seconds) from real Isaac Sim rollout videos
  const VERIFIED_STAGE_CUES = {
    'R07:xiaomi-r1': [
      { start: 0, end: 15 },
      { start: 15, end: 22 },
      { start: 22, end: 37 },
      { start: 37, end: 49.5 },
    ],
    'H08:fastwam': [
      { start: 0, end: 36 },
      { start: 36, end: 180.5 },
    ],
    'H10:pi05': [
      { start: 0, end: 38 },
      { start: 38, end: 76 },
      { start: 76, end: 144 },
      { start: 144, end: 180.5 },
    ],
    'I09:fastwam': [
      { start: 0, end: 108 },
      { start: 108, end: 180.5 },
    ],
  };

  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function rateColor(pct) {
    if (pct >= 60) return '#22c55e';
    if (pct >= 25) return '#38bdf8';
    if (pct > 0) return '#f59e0b';
    return '#64748b';
  }

  function initRealStageInspector() {
    const card = $('#halo-stack-card');
    const vid = $('#halo-demo-vid');
    const stageList = $('#halo-stage-list');
    if (!card || !vid || !stageList) return;

    const policyPills = $('#halo-policy-pills');
    const statusText = $('#halo-status-text');
    const timePill = $('#halo-time-pill');
    const taskBadge = $('#halo-task-badge');
    const promptText = $('#halo-prompt-text');
    const kpiBadge = $('#halo-kpi-badge');
    const weightBar = $('#halo-weight-bar');
    const progTrack = $('#halo-prog-track') || $('.halo-prog-track', card);
    const progFill = $('#halo-prog-fill');
    const playBtn = $('#halo-play-btn');

    let rubricsByCode = {};
    if (Array.isArray(window.HUMANOIDDOJO_RUBRICS)) {
      window.HUMANOIDDOJO_RUBRICS.forEach(item => { rubricsByCode[item.code] = item; });
    }
    // Instant seed for default R07 Xiaomi-R1 so initial paint matches real rollout before JSON arrives
    let evalSim = {
      'xiaomi-r1': {
        R07: {
          sr: 70.0,
          ps: 85.2,
          episodes: 20,
          stage_rates: [100.0, 95.0, 90.0, 70.0],
          video: 'eval_data/rollouts/xiaomi-r1/R07.mp4',
        },
      },
    };

    let activeTask = 'R07';
    let activeSource = 'xiaomi-r1';
    let paused = false;
    let speed = 2.0;
    let activeCues = null;

    function syncStageHighlight() {
      const t = vid.currentTime || 0;
      const dur = vid.duration && isFinite(vid.duration) && vid.duration > 0 ? vid.duration : 0;
      if (progFill && dur > 0) {
        progFill.style.width = `${Math.min(100, (t / dur) * 100).toFixed(2)}%`;
      }
      if (timePill) {
        timePill.textContent = dur > 0 ? `${fmtTime(t)} / ${fmtTime(dur)}` : fmtTime(t);
      }
      if (!activeCues || !activeCues.length) return;

      let activeIdx = -1;
      for (let i = 0; i < activeCues.length; i++) {
        if (t >= activeCues[i].start && t < activeCues[i].end) {
          activeIdx = i;
          break;
        }
      }
      if (activeIdx < 0 && t >= activeCues[activeCues.length - 1].start) {
        activeIdx = activeCues.length - 1;
      }

      const rows = $$('.halo-stage-row', stageList);
      rows.forEach((row, i) => {
        const isCur = i === activeIdx;
        const isDone = activeIdx > 0 && i < activeIdx;
        row.classList.toggle('is-active', isCur);
        row.classList.toggle('is-done', isDone);
      });
      if (weightBar) {
        $$('.halo-weight-seg', weightBar).forEach((seg, i) => {
          seg.classList.toggle('is-active', i === activeIdx);
          seg.classList.toggle('is-dim', activeIdx >= 0 && i > activeIdx);
        });
      }
    }

    function renderInspector() {
      const rubric = rubricsByCode[activeTask];
      if (!rubric) return;

      const polOpts = [];
      MODEL_ORDER.forEach(m => {
        const e = evalSim[m.id] && evalSim[m.id][activeTask];
        if (e && e.video) {
          polOpts.push({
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
      polOpts.sort((a, b) => (b.ps - a.ps) || (b.sr - a.sr));

      const cur = polOpts.find(o => o.id === activeSource) || polOpts[0];
      if (!cur) return;
      activeSource = cur.id;
      activeCues = VERIFIED_STAGE_CUES[`${activeTask}:${cur.id}`] || null;

      $$('[data-hclip]').forEach(b => b.classList.toggle('active', b.dataset.hclip === activeTask));

      if (policyPills) {
        policyPills.innerHTML = polOpts
          .map(
            o => `<button class="halo-lane-btn ${o.id === cur.id ? 'active' : ''}" data-hpol="${o.id}" type="button">${o.label} · ${o.ps.toFixed(1)}</button>`
          )
          .join('');
        $$('[data-hpol]', policyPills).forEach(btn => {
          btn.addEventListener('click', () => {
            activeSource = btn.dataset.hpol;
            renderInspector();
          });
        });
      }

      const nextSrc = asset(cur.video);
      if (vid.dataset.loadedSrc !== nextSrc) {
        vid.dataset.loadedSrc = nextSrc;
        vid.poster = asset(POSTER_MAP[activeTask] || '');
        vid.src = nextSrc;
        vid.playbackRate = speed;
        vid.load();
        if (!paused) vid.play().catch(() => {});
      } else {
        vid.playbackRate = speed;
      }

      if (taskBadge) taskBadge.textContent = `${rubric.code} · ${rubric.diff}`;
      if (promptText) promptText.textContent = rubric.desc;

      if (statusText) statusText.textContent = `${cur.label} · ${cur.ps.toFixed(1)} PS · ${cur.sr.toFixed(1)}% SR`;
      if (kpiBadge) kpiBadge.textContent = `PS ${cur.ps.toFixed(1)} / 100 · SR ${cur.sr.toFixed(1)}% (${cur.episodes} ep)`;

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
          const hasRate = Array.isArray(cur.stage_rates) && typeof cur.stage_rates[i] === 'number';
          const rate = hasRate ? cur.stage_rates[i] : 0;
          const rCol = rateColor(rate);
          const cue = activeCues && activeCues[i];
          const isZero = hasRate && rate <= 0;
          return `
            <div class="halo-stage-row${cue ? ' is-seekable' : ''}${isZero ? ' is-zero' : ''}" data-stage-idx="${i}"${
              cue ? ` data-seek-sec="${cue.start}" title="Click to jump video to Stage ${st.s} (${fmtTime(cue.start)})"` : ''
            }>
              <div class="halo-st-tag"><span class="halo-st-dot" style="background:${color};"></span>S${st.s}</div>
              <div class="halo-st-body">
                <div class="halo-st-crit">${st.criterion}${
                  cue ? ` <span class="halo-live-chip">LIVE</span>` : ''
                }</div>
                <div class="halo-st-meta">dᵢ = ${st.d} · kᵢ = ${st.k} · Weight ${st.pts.toFixed(2)} pts${
                  cue ? ` · ${fmtTime(cue.start)}–${fmtTime(cue.end)}` : ''
                }</div>
              </div>
              <div class="halo-st-rate">
                <span style="color:${rCol};">${rate.toFixed(0)}% pass</span>
                <div class="halo-st-bar-track"><div class="halo-st-bar-fill" style="width:${rate}%;background:${rCol};"></div></div>
              </div>
            </div>`;
        })
        .join('');

      // Allow clicking any synced stage row to seek directly to that stage in the video!
      $$('.halo-stage-row.is-seekable', stageList).forEach(row => {
        row.addEventListener('click', () => {
          const sec = Number(row.dataset.seekSec);
          if (isFinite(sec)) {
            vid.currentTime = sec;
            if (paused) {
              paused = false;
              if (playBtn) playBtn.textContent = '❚❚';
            }
            vid.play().catch(() => {});
            syncStageHighlight();
          }
        });
      });

      syncStageHighlight();
    }

    $$('[data-hclip]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTask = btn.dataset.hclip;
        activeSource = null; // auto-pick highest-PS real rollout for this task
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
        speed = Number(btn.dataset.hspeed) || 2;
        vid.playbackRate = speed;
        $$('[data-hspeed]', card).forEach(b => b.classList.toggle('active', b === btn));
      });
    });

    if (progTrack) {
      progTrack.addEventListener('click', e => {
        if (!vid.duration || !isFinite(vid.duration) || vid.duration <= 0) return;
        const rect = progTrack.getBoundingClientRect();
        const frac = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        vid.currentTime = frac * vid.duration;
        syncStageHighlight();
      });
    }

    vid.addEventListener('loadedmetadata', () => {
      vid.playbackRate = speed;
      syncStageHighlight();
    });
    vid.addEventListener('timeupdate', syncStageHighlight);
    vid.addEventListener('seeked', syncStageHighlight);

    // 1. Instant render from synchronous rubrics
    if (Object.keys(rubricsByCode).length) {
      renderInspector();
    } else {
      fetch(asset('evaluation/stage_rubrics.json?v=20261206h'))
        .then(r => (r.ok ? r.json() : []))
        .then(list => {
          list.forEach(item => { rubricsByCode[item.code] = item; });
          renderInspector();
        })
        .catch(() => {});
    }

    // 2. Non-blocking background hydration of real 20-episode policy rollouts
    fetch(asset('eval_data/per_task_metrics.json?v=20261206h'))
      .then(r => (r.ok ? r.json() : null))
      .then(payload => {
        if (payload && payload.tracks && payload.tracks.sim) {
          evalSim = payload.tracks.sim;
          renderInspector();
        }
      })
      .catch(() => {});
  }

  document.addEventListener('DOMContentLoaded', () => {
    initScrollChoreography();
    initRealStageInspector();
  });
})();
