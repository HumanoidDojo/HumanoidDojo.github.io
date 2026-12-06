/* ============================================================================
   HumanoidDojo — Apple ML-HALO Inspired Scroll Choreography & Live "Time River"
   1. Scroll-triggered [data-reveal] smooth glide animations (IntersectionObserver)
   2. Viewport gating (.is-off) to pause off-screen marquees & canvases
   3. Subtle Hero scroll-depth parallax morph
   4. Live Video-Synced HumanoidDojo Autonomy & Stage-Scoring Stack ("Time River")
      - Synchronized 1:1 to video.currentTime with Pause/Play + 1x / 0.5x speed
      - Interactive clickable lanes (A: Vision/TacMap, B: Policy, C: SONIC 50Hz, D: Stage PS)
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

    // Pause heavy off-screen sections (marquees & canvases) when out of viewport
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
     2. Live Video-Synced "Time River" Autonomy & Stage-Scoring Stack
     -------------------------------------------------------------------------- */
  const STACK_CLIPS = [
    {
      id: 'i09',
      label: 'I09 · Pack & Push Cart',
      prompt: '"Pack 3 parts into bin and transport cart"',
      video: 'assets/videos/i09.mp4',
      poster: 'assets/tasks/i09.jpg',
      stages: ['Approach', 'Pack Parts', 'Lift Bin', 'Load Cart', 'Push Cart', 'Park Goal'],
      stageTimes: [0.08, 0.25, 0.44, 0.62, 0.80, 0.93]
    },
    {
      id: 'h08',
      label: 'H08 · Fridge & Apple',
      prompt: '"Open refrigerator, grasp apple, place in sink"',
      video: 'assets/videos/h08.mp4',
      poster: 'assets/tasks/h08.jpg',
      stages: ['Open Fridge', 'Grasp Apple', 'Carry to Sink', 'Stable Release'],
      stageTimes: [0.16, 0.42, 0.72, 0.90]
    },
    {
      id: 'r07',
      label: 'R07 · Squat Basket Lift',
      prompt: '"Squat to lift floor basket onto checkout counter"',
      video: 'assets/videos/r07.mp4',
      poster: 'assets/tasks/r07.jpg',
      stages: ['Squat Grasp', 'Rise Clear', 'Carry Basket', 'Counter Hold'],
      stageTimes: [0.18, 0.42, 0.68, 0.88]
    },
    {
      id: 'h10',
      label: 'H10 · Pack Toy & Bin',
      prompt: '"Pack teddy bear in bin and carry to desk"',
      video: 'assets/videos/h10.mp4',
      poster: 'assets/tasks/h10.jpg',
      stages: ['Grasp Toy', 'Pack in Bin', 'Bimanual Carry', 'Desk Release'],
      stageTimes: [0.15, 0.38, 0.68, 0.90]
    }
  ];

  function initTimeRiverStack() {
    const card = $('#halo-stack-card');
    const vid = $('#halo-demo-vid');
    const cv = $('#halo-river-cv');
    if (!card || !vid || !cv) return;

    const ctx = cv.getContext('2d');
    const progBar = $('#halo-prog-fill');
    const promptEl = $('#halo-prompt-text');
    const stageStrip = $('#halo-stage-pills');
    const playBtn = $('#halo-play-btn');

    let clipIdx = 0;
    let activeLane = null; // null | 'A' | 'B' | 'C' | 'D'
    let paused = false;
    let speed = 1.0;
    let w = 640, h = 360;

    function resize() {
      const rect = cv.getBoundingClientRect();
      w = Math.max(320, rect.width);
      h = Math.max(260, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    function loadClip(idx) {
      clipIdx = idx;
      const c = STACK_CLIPS[clipIdx];
      $$('[data-hclip]', card).forEach((b, i) => b.classList.toggle('active', i === clipIdx));
      if (promptEl) promptEl.textContent = c.prompt;
      vid.poster = asset(c.poster);
      vid.src = asset(c.video);
      vid.playbackRate = speed;
      vid.load();
      if (!paused) vid.play().catch(() => {});
      if (stageStrip) {
        stageStrip.innerHTML = c.stages
          .map((st, i) => `<span class="halo-st-pill" data-st-idx="${i}">S${i + 1} · ${st}</span>`)
          .join('');
      }
    }

    // Controls
    $$('[data-hclip]', card).forEach((btn, idx) => btn.addEventListener('click', () => loadClip(idx)));

    if (playBtn) {
      playBtn.addEventListener('click', () => {
        paused = !paused;
        if (paused) vid.pause();
        else vid.play().catch(() => {});
        playBtn.textContent = paused ? '▶' : '❚❚';
        playBtn.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation');
      });
    }

    $$('[data-hspeed]', card).forEach(btn => {
      btn.addEventListener('click', () => {
        speed = Number(btn.dataset.hspeed) || 1;
        vid.playbackRate = speed;
        $$('[data-hspeed]', card).forEach(b => b.classList.toggle('active', b === btn));
      });
    });

    $$('[data-hlane]', card).forEach(btn => {
      btn.addEventListener('click', () => {
        const lane = btn.dataset.hlane;
        activeLane = activeLane === lane ? null : lane;
        $$('[data-hlane]', card).forEach(b => b.classList.toggle('active', b.dataset.hlane === activeLane));
      });
    });

    loadClip(0);

    // Real-time DPR Canvas synchronized 1:1 to video.currentTime
    function draw(now) {
      if (!card.classList.contains('is-off')) {
        const dur = vid.duration && isFinite(vid.duration) && vid.duration > 0 ? vid.duration : 8.0;
        const t = vid.currentTime || ((now * 0.001 * speed) % dur);
        const frac = Math.max(0, Math.min(1, t / dur));
        const clip = STACK_CLIPS[clipIdx];

        if (progBar) progBar.style.width = `${(frac * 100).toFixed(1)}%`;

        // Update live stage pills as robot crosses each stage timestamp
        let completedCount = 0;
        clip.stageTimes.forEach((st, i) => {
          const done = frac >= st;
          if (done) completedCount++;
          const pill = stageStrip && stageStrip.querySelector(`[data-st-idx="${i}"]`);
          if (pill) pill.classList.toggle('done', done);
        });
        const livePS = Math.round((completedCount / clip.stages.length) * 100);

        ctx.clearRect(0, 0, w, h);

        // Timeline playhead X at 52%
        const nowX = w * 0.52;
        const leftX = 18;
        const rightX = w - 18;

        // Vertical time-axis gridlines (-3s, -2s, -1s, Now, +1s, +2s, +3s)
        const secPx = (rightX - leftX) / 6.8;
        ctx.font = '500 10px "Roboto Mono", monospace';
        ctx.textAlign = 'center';
        for (let s = -3; s <= 3; s++) {
          const x = nowX + s * secPx;
          if (x < leftX || x > rightX) continue;
          ctx.strokeStyle = s === 0 ? 'rgba(125, 224, 255, 0.45)' : 'rgba(148, 163, 184, 0.11)';
          ctx.lineWidth = s === 0 ? 1.5 : 1;
          ctx.beginPath();
          ctx.moveTo(x, 22);
          ctx.lineTo(x, h - 14);
          ctx.stroke();
          ctx.fillStyle = s === 0 ? '#7de0ff' : 'rgba(148, 163, 184, 0.55)';
          ctx.fillText(s === 0 ? 'NOW' : `${s > 0 ? '+' : ''}${s}s`, x, 13);
        }

        // Glow column behind NOW playhead
        const playGlow = ctx.createLinearGradient(nowX - 24, 0, nowX + 24, 0);
        playGlow.addColorStop(0, 'rgba(59, 167, 240, 0)');
        playGlow.addColorStop(0.5, 'rgba(59, 167, 240, 0.12)');
        playGlow.addColorStop(1, 'rgba(59, 167, 240, 0)');
        ctx.fillStyle = playGlow;
        ctx.fillRect(nowX - 24, 22, 48, h - 36);

        const laneAlpha = id => (!activeLane || activeLane === id ? 1.0 : 0.22);

        // ---- LANE A (y ~ 22%): Vision + Contact-Depth TacMap Pulse ----
        const yA = h * 0.22;
        ctx.save();
        ctx.globalAlpha = laneAlpha('A');
        ctx.strokeStyle = 'rgba(77, 180, 188, 0.22)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(leftX, yA); ctx.lineTo(rightX, yA); ctx.stroke();

        // Mini 8x4 tactile contact-depth matrix pulsing smoothly near playhead
        const cols = 8, rows = 4, cell = 6, gap = 2;
        const gx0 = nowX - (cols * (cell + gap)) - 14;
        const gy0 = yA - (rows * (cell + gap)) / 2;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const wave = Math.sin(t * 2.8 + c * 0.7 + r * 0.9 + clipIdx) * 0.5 + 0.5;
            const contact = wave > 0.55 ? (wave - 0.55) / 0.45 : 0;
            ctx.fillStyle = contact > 0.35
              ? `rgba(251, 191, 36, ${(0.35 + contact * 0.65).toFixed(2)})`
              : `rgba(77, 180, 188, ${(0.12 + wave * 0.22).toFixed(2)})`;
            ctx.fillRect(gx0 + c * (cell + gap), gy0 + r * (cell + gap), cell, cell);
          }
        }
        // Tactile observation ticks along timeline
        for (let k = -8; k <= 8; k++) {
          const tx = nowX + k * 28 - ((t * 48) % 28);
          if (tx < leftX || tx > rightX) continue;
          ctx.fillStyle = tx <= nowX ? 'rgba(77, 180, 188, 0.7)' : 'rgba(77, 180, 188, 0.22)';
          ctx.beginPath(); ctx.arc(tx, yA, 2.2, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#4db4bc';
        ctx.beginPath(); ctx.arc(nowX, yA, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        // ---- LANE B (y ~ 48%): Policy Action Chunk (Executed Amber -> Planned Cyan) ----
        const yB = h * 0.48;
        ctx.save();
        ctx.globalAlpha = laneAlpha('B');
        // Executed curve (left of nowX)
        ctx.beginPath();
        for (let x = leftX; x <= nowX; x += 3) {
          const dt = (x - nowX) / secPx;
          const phase = (t + dt) * 2.1 + clipIdx * 1.4;
          const y = yB + Math.sin(phase) * 16 + Math.cos(phase * 0.55) * 9;
          if (x === leftX) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2.2;
        ctx.stroke();

        // Predicted horizon chunk (right of nowX, dashed cyan)
        ctx.beginPath();
        const horizonEnd = Math.min(rightX, nowX + secPx * 2.2);
        for (let x = nowX; x <= horizonEnd; x += 3) {
          const dt = (x - nowX) / secPx;
          const phase = (t + dt) * 2.1 + clipIdx * 1.4;
          const y = yB + Math.sin(phase) * 16 + Math.cos(phase * 0.55) * 9;
          if (x === nowX) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Now dot on Lane B
        const nowYB = yB + Math.sin(t * 2.1 + clipIdx * 1.4) * 16 + Math.cos(t * 2.1 * 0.55 + clipIdx * 1.4 * 0.55) * 9;
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.arc(nowX, nowYB, 5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();

        // ---- LANE C (y ~ 76%): SONIC Whole-Body 50Hz 29-DoF Joint Streams ----
        const yC = h * 0.76;
        const joints = ['shoulder', 'elbow', 'waist', 'knee', 'ankle'];
        ctx.save();
        ctx.globalAlpha = laneAlpha('C');
        joints.forEach((jName, ji) => {
          const baseY = yC + (ji - 2) * 12;
          ctx.beginPath();
          for (let x = leftX; x <= rightX; x += 4) {
            const dt = (x - nowX) / secPx;
            const ph = (t + dt) * (3.2 + ji * 0.45) + ji * 1.1 + clipIdx;
            const amp = x <= nowX ? 4.8 : 3.2;
            const y = baseY + Math.sin(ph) * amp;
            if (x === leftX) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = ji === 2 ? 'rgba(96, 165, 250, 0.85)' : 'rgba(59, 167, 240, 0.45)';
          ctx.lineWidth = ji === 2 ? 1.7 : 1.15;
          ctx.stroke();

          ctx.font = '500 9px "Roboto Mono", monospace';
          ctx.fillStyle = 'rgba(148, 163, 184, 0.65)';
          ctx.textAlign = 'right';
          ctx.fillText(jName, nowX - 10, baseY + 3);
        });
        ctx.fillStyle = '#3ba7f0';
        ctx.beginPath(); ctx.arc(nowX, yC, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        // ---- Live Progress Score Badge (top-right corner of canvas) ----
        ctx.save();
        ctx.globalAlpha = laneAlpha('D');
        const psText = `PS ${livePS}/100 · S${completedCount}/${clip.stages.length}`;
        ctx.font = '700 11px "Roboto Mono", monospace';
        const tw = ctx.measureText(psText).width + 20;
        const bx = rightX - tw;
        const by = 26;
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.strokeStyle = 'rgba(77, 180, 188, 0.55)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.roundRect(bx, by, tw, 24, 12); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#7de0ff';
        ctx.textAlign = 'center';
        ctx.fillText(psText, bx + tw / 2, by + 15.5);
        ctx.restore();
      }
      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initScrollChoreography();
    initTimeRiverStack();
  });
})();
