/* ============================================================================
   HumanoidDojo — Interactive 3D Rotatable Solar System Leaderboard Engine
   - True 3D perspective camera (drag to orbit 360°, tilt pitch, inertia glide)
   - Higher score = strictly closer 3D orbit to the blazing 100% Sun
   - Real-time 3D starfield parallax, depth-sorted orbits, Keplerian trails
   - Synced 60fps 3D-projected official organization Logo pins
   ============================================================================ */
(function () {
  class Solar3DStage {
    constructor(stageEl, canvasEl, pinsEl, callbacks) {
      this.stage = stageEl;
      this.canvas = canvasEl;
      this.ctx = canvasEl.getContext('2d');
      this.pinsEl = pinsEl;
      this.cb = callbacks || {};

      // Camera state (dramatic low-angle Interstellar 3D ecliptic view, Sun offset slightly right to emphasize vast outer distance)
      this.defaultCam = { yaw: -0.32, pitch: 0.34, zoom: 1.0, panX: 0.24 };
      this.cam = { ...this.defaultCam };
      this.vel = { yaw: 0, pitch: 0 };
      this.dragging = false;
      this.lastPtr = { x: 0, y: 0 };
      this.hoveredId = null;
      this.paused = false;
      this.theme = 'interstellar'; // 'interstellar' | 'alabaster' | 'sumi'
      this.time = 0;

      // Data
      this.models = [];
      this.metric = 'score';
      this.topScore = 44.0;
      this.pinEls = new Map();

      // Deterministic 3D spherical starfield (420 stars)
      this.stars = [];
      let s = 20261205;
      const rand = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
      for (let i = 0; i < 420; i++) {
        const u = rand() * 2 - 1;
        const theta = rand() * Math.PI * 2;
        const r = 1150 + rand() * 900;
        const k = Math.sqrt(1 - u * u);
        const tint = rand();
        const color = tint < 0.28 ? [178, 215, 255] : tint < 0.78 ? [255, 252, 245] : [255, 212, 148];
        this.stars.push({
          x: r * k * Math.cos(theta),
          y: r * u,
          z: r * k * Math.sin(theta),
          size: 0.6 + Math.pow(rand(), 3) * 2.1,
          alpha: 0.25 + rand() * 0.75,
          color
        });
      }

      this.resize();
      this.bindEvents();
      this.loop = this.loop.bind(this);
      this.lastFrame = performance.now();
      requestAnimationFrame(this.loop);
    }

    resize() {
      const rect = this.stage.getBoundingClientRect();
      this.w = Math.max(320, rect.width);
      this.h = Math.max(300, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.round(this.w * dpr);
      this.canvas.height = Math.round(this.h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    bindEvents() {
      window.addEventListener('resize', () => this.resize());

      const onDown = (x, y) => {
        this.dragging = true;
        this.lastPtr = { x, y };
        this.vel = { yaw: 0, pitch: 0 };
        this.stage.classList.add('is-dragging');
      };
      const onMove = (x, y) => {
        if (!this.dragging) return;
        const dx = x - this.lastPtr.x;
        const dy = y - this.lastPtr.y;
        this.lastPtr = { x, y };
        const vy = dx * 0.0062;
        const vp = dy * 0.0052;
        this.cam.yaw += vy;
        this.cam.pitch = Math.max(0.08, Math.min(1.22, this.cam.pitch + vp));
        this.vel = { yaw: vy, pitch: vp };
      };
      const onUp = () => {
        this.dragging = false;
        this.stage.classList.remove('is-dragging');
      };

      this.stage.addEventListener('mousedown', e => {
        if (e.target.closest('.mountain-pin')) return;
        onDown(e.clientX, e.clientY);
      });
      window.addEventListener('mousemove', e => onMove(e.clientX, e.clientY));
      window.addEventListener('mouseup', onUp);

      this.stage.addEventListener('touchstart', e => {
        if (e.target.closest('.mountain-pin') || e.touches.length !== 1) return;
        onDown(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      window.addEventListener('touchmove', e => {
        if (this.dragging && e.touches.length === 1) {
          onMove(e.touches[0].clientX, e.touches[0].clientY);
        }
      }, { passive: true });
      window.addEventListener('touchend', onUp);

      this.stage.addEventListener('dblclick', () => this.resetView());
    }

    resetView() {
      this.cam = { ...this.defaultCam };
      this.vel = { yaw: 0, pitch: 0 };
    }

    setTheme(theme) {
      this.theme = theme;
    }

    setData(sortedRows, metric, getLogoFn) {
      this.metric = metric;
      this.topScore = sortedRows.length ? sortedRows[0][metric] : 0;

      // Place models on exact 3D radii: 100% -> R=78 (Sun corona), 0% -> R=520 (Outer Rim)
      // Spread initial angles predominantly across the left hemisphere so the vast empty chasm to the Sun is immediately visible on load,
      // while still orbiting smoothly in full 360° 3D!
      const initAngles = [Math.PI * 0.94, Math.PI * 0.72, Math.PI * 1.18, Math.PI * 0.56, Math.PI * 1.38, Math.PI * 0.84, Math.PI * 1.06, Math.PI * 0.42];

      this.models = sortedRows.map((row, idx) => {
        const val = Math.max(0, Math.min(100, Number(row[metric]) || 0));
        const r = 78 + (1 - val / 100) * 442;
        // Slight realistic orbital inclination so 3D feels truly volumetric
        const incl = ((idx % 3) - 1) * 0.045;
        // Keplerian angular speed (inner orbits slightly faster, calm & readable)
        const speed = 0.045 + (val / 100) * 0.065;
        return {
          row,
          rank: idx + 1,
          val,
          r,
          incl,
          angle: initAngles[idx % initAngles.length],
          speed,
          logo: getLogoFn(row.id)
        };
      });

      this.rebuildPins();
    }

    rebuildPins() {
      this.pinsEl.innerHTML = '';
      this.pinEls.clear();

      this.models.forEach(m => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `mountain-pin solar3d-pin ${m.rank <= 3 ? 'rank-' + m.rank : ''}`;
        btn.dataset.pinId = m.row.id;
        btn.innerHTML = `
          <span class="pin-bubble">${m.logo ? `<img class="pin-logo" src="${m.logo}" alt="${m.row.model}" />` : m.row.short}</span>
          <span class="pin-label">${m.row.model}</span>`;

        btn.addEventListener('mouseenter', () => {
          this.hoveredId = m.row.id;
          this.paused = true;
          if (this.cb.onHover) this.cb.onHover(m.row, m.rank, m.screenXPct, m.screenYPct);
        });
        btn.addEventListener('mouseleave', () => {
          this.hoveredId = null;
          this.paused = false;
          if (this.cb.onLeave) this.cb.onLeave(this.topScore);
        });
        btn.addEventListener('click', () => {
          if (this.cb.onClick) this.cb.onClick(m.row);
        });

        this.pinsEl.appendChild(btn);
        this.pinEls.set(m.row.id, btn);
      });
    }

    // 3D world (x, y, z) -> 2D screen (sx, sy, scale, depth)
    project(x, y, z) {
      const cy = Math.cos(this.cam.yaw);
      const sy = Math.sin(this.cam.yaw);
      const cp = Math.cos(this.cam.pitch);
      const sp = Math.sin(this.cam.pitch);

      // Rotate around Y (yaw)
      const x1 = x * cy - z * sy;
      const z1 = x * sy + z * cy;
      // Rotate around X (pitch)
      const y2 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;

      const camDist = 960 / this.cam.zoom;
      const fov = Math.min(this.w, this.h * 2.15) * 0.92;
      const denom = Math.max(120, camDist + z2);
      const scale = fov / denom;

      // Offset Sun slightly right of center so the vast outer orbits sweep across the frame
      const originX = this.w * (0.5 + this.cam.panX * Math.cos(this.cam.yaw) * 0.85);
      const originY = this.h * 0.51;

      return {
        x: originX + x1 * scale,
        y: originY + y2 * scale,
        scale,
        z: z2
      };
    }

    drawBackground(ctx) {
      const isDark = this.theme === 'interstellar';
      const isAlabaster = this.theme === 'alabaster';

      if (isDark) {
        const grad = ctx.createRadialGradient(this.w * 0.72, this.h * 0.5, 20, this.w * 0.5, this.h * 0.5, this.w * 0.95);
        grad.addColorStop(0, '#1e1b2e');
        grad.addColorStop(0.45, '#0b1124');
        grad.addColorStop(1, '#040712');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, this.w, this.h);
      } else if (isAlabaster) {
        const grad = ctx.createLinearGradient(0, 0, this.w, 0);
        grad.addColorStop(0, '#eef2f7');
        grad.addColorStop(0.55, '#ffffff');
        grad.addColorStop(1, '#fffbeb');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, this.w, this.h);
      } else {
        const grad = ctx.createLinearGradient(0, 0, this.w, 0);
        grad.addColorStop(0, '#e2e8f0');
        grad.addColorStop(0.48, '#f8fafc');
        grad.addColorStop(1, '#ffffff');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, this.w, this.h);
      }

      // 3D parallax starfield
      for (let i = 0; i < this.stars.length; i++) {
        const st = this.stars[i];
        const p = this.project(st.x, st.y, st.z);
        if (p.x < -10 || p.x > this.w + 10 || p.y < -10 || p.y > this.h + 10) continue;
        const r = Math.max(0.4, st.size * p.scale * 0.9);
        if (isDark) {
          ctx.fillStyle = `rgba(${st.color[0]},${st.color[1]},${st.color[2]},${(st.alpha * 0.85).toFixed(2)})`;
        } else {
          ctx.fillStyle = `rgba(15,23,42,${(st.alpha * 0.14).toFixed(2)})`;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    drawOrbitRing(ctx, radius, incl, style, label, isBackHalf) {
      const segs = 96;
      ctx.beginPath();
      let started = false;
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const wx = radius * Math.cos(a);
        const wz = radius * Math.sin(a);
        const wy = radius * Math.sin(a) * Math.sin(incl);
        const p = this.project(wx, wy, wz);
        const inHalf = isBackHalf ? p.z > 0 : p.z <= 0;
        if (inHalf) {
          if (!started) { ctx.moveTo(p.x, p.y); started = true; }
          else ctx.lineTo(p.x, p.y);
        } else {
          started = false;
        }
      }
      ctx.strokeStyle = style.stroke;
      ctx.lineWidth = style.width;
      ctx.setLineDash(style.dash || []);
      ctx.stroke();
      ctx.setLineDash([]);

      if (label && !isBackHalf) {
        // Place scale label on the leftmost front point of the ring
        const lp = this.project(-radius, 0, 0);
        ctx.font = '600 10.5px "Roboto Mono", monospace';
        ctx.fillStyle = style.labelColor;
        ctx.textAlign = 'center';
        ctx.fillText(label, lp.x, lp.y - 7);
      }
    }

    drawSun(ctx) {
      const sp = this.project(0, 0, 0);
      const isDark = this.theme === 'interstellar';
      const isInk = this.theme === 'sumi';
      const pulse = 1 + Math.sin(this.time * 1.8) * 0.035;
      const baseR = 46 * sp.scale * pulse;

      // Wide volumetric corona
      const coronaR = baseR * 4.4;
      const cg = ctx.createRadialGradient(sp.x, sp.y, baseR * 0.3, sp.x, sp.y, coronaR);
      if (isDark) {
        cg.addColorStop(0, 'rgba(255, 255, 245, 0.98)');
        cg.addColorStop(0.18, 'rgba(253, 224, 71, 0.72)');
        cg.addColorStop(0.42, 'rgba(245, 158, 11, 0.28)');
        cg.addColorStop(0.72, 'rgba(217, 119, 6, 0.08)');
        cg.addColorStop(1, 'rgba(217, 119, 6, 0)');
      } else if (isInk) {
        cg.addColorStop(0, 'rgba(15, 23, 42, 0.22)');
        cg.addColorStop(0.45, 'rgba(15, 23, 42, 0.08)');
        cg.addColorStop(1, 'rgba(15, 23, 42, 0)');
      } else {
        cg.addColorStop(0, 'rgba(255, 251, 235, 1)');
        cg.addColorStop(0.25, 'rgba(253, 224, 71, 0.55)');
        cg.addColorStop(0.58, 'rgba(245, 158, 11, 0.16)');
        cg.addColorStop(1, 'rgba(245, 158, 11, 0)');
      }
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, coronaR, 0, Math.PI * 2);
      ctx.fill();

      // Anamorphic horizontal cinema flare (Interstellar & Alabaster)
      if (!isInk) {
        const fw = baseR * 9.5;
        const fg = ctx.createLinearGradient(sp.x - fw, sp.y, sp.x + fw, sp.y);
        fg.addColorStop(0, 'rgba(253, 224, 71, 0)');
        fg.addColorStop(0.44, isDark ? 'rgba(253, 224, 71, 0.22)' : 'rgba(245, 158, 11, 0.16)');
        fg.addColorStop(0.5, isDark ? 'rgba(255, 255, 255, 0.72)' : 'rgba(254, 240, 138, 0.55)');
        fg.addColorStop(0.56, isDark ? 'rgba(253, 224, 71, 0.22)' : 'rgba(245, 158, 11, 0.16)');
        fg.addColorStop(1, 'rgba(253, 224, 71, 0)');
        ctx.fillStyle = fg;
        ctx.fillRect(sp.x - fw, sp.y - Math.max(1.5, baseR * 0.08), fw * 2, Math.max(3, baseR * 0.16));
      }

      // 3D Shaded Solar Photosphere Sphere
      const sg = ctx.createRadialGradient(sp.x - baseR * 0.26, sp.y - baseR * 0.26, baseR * 0.1, sp.x, sp.y, baseR);
      if (isInk) {
        sg.addColorStop(0, '#334155');
        sg.addColorStop(0.65, '#0f172a');
        sg.addColorStop(1, '#020617');
      } else {
        sg.addColorStop(0, '#ffffff');
        sg.addColorStop(0.45, '#fef08a');
        sg.addColorStop(0.82, '#f59e0b');
        sg.addColorStop(1, '#d97706');
      }
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, baseR, 0, Math.PI * 2);
      ctx.fill();

      // Sun Label
      ctx.font = '700 10.5px "Roboto Mono", monospace';
      ctx.fillStyle = isInk ? '#ffffff' : '#78350f';
      ctx.textAlign = 'center';
      ctx.fillText('100%', sp.x, sp.y + 1);
      ctx.font = '700 8px "Roboto Mono", monospace';
      ctx.fillStyle = isInk ? 'rgba(255,255,255,0.75)' : '#92400e';
      ctx.fillText('SUN', sp.x, sp.y + 11);

      return sp;
    }

    drawModelTrailAndRay(ctx, m, sunProj) {
      const isHovered = this.hoveredId === m.row.id;
      const isDark = this.theme === 'interstellar';

      // Glowing Keplerian orbital wake trail behind each model
      const trailSteps = 22;
      ctx.beginPath();
      for (let k = 0; k <= trailSteps; k++) {
        const a = m.angle - (k / trailSteps) * 0.42;
        const wx = m.r * Math.cos(a);
        const wz = m.r * Math.sin(a);
        const wy = m.r * Math.sin(a) * Math.sin(m.incl);
        const p = this.project(wx, wy, wz);
        if (k === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = isHovered
        ? '#fbbf24'
        : isDark ? 'rgba(147, 197, 253, 0.36)' : 'rgba(45, 95, 217, 0.28)';
      ctx.lineWidth = isHovered ? 2.4 : 1.4;
      ctx.stroke();

      // Highlight full 3D orbit + direct gravity vector to 100% Sun on hover
      if (isHovered) {
        const style = { stroke: isDark ? 'rgba(251,191,36,0.75)' : 'rgba(217,119,6,0.72)', width: 1.8, dash: [5, 4] };
        this.drawOrbitRing(ctx, m.r, m.incl, style, null, true);
        this.drawOrbitRing(ctx, m.r, m.incl, style, null, false);

        ctx.beginPath();
        ctx.moveTo(m.proj.x, m.proj.y);
        ctx.lineTo(sunProj.x, sunProj.y);
        ctx.strokeStyle = isDark ? 'rgba(253,224,71,0.85)' : 'rgba(217,119,6,0.8)';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 4]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }

    drawDistanceBanner(ctx) {
      const isDark = this.theme === 'interstellar';
      const gap = (100 - this.topScore).toFixed(1);
      const unit = this.metric === 'sr' ? '% SR' : ' PS';
      const text = `Leading ${this.topScore.toFixed(1)}${unit} · ${gap}${unit} still unconquered to 100% Sun`;
      ctx.font = '600 11px "Roboto Mono", monospace';
      const tw = ctx.measureText(text).width + 26;
      const x = this.w - tw - 16;
      const y = this.h - 36;
      ctx.fillStyle = isDark ? 'rgba(10, 15, 30, 0.72)' : 'rgba(255, 255, 255, 0.88)';
      ctx.strokeStyle = isDark ? 'rgba(251, 191, 36, 0.42)' : 'rgba(180, 83, 9, 0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(x, y, tw, 24, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#fef08a' : '#92400e';
      ctx.textAlign = 'center';
      ctx.fillText(text, x + tw / 2, y + 15.5);
    }

    loop(now) {
      const dt = Math.min(0.05, (now - this.lastFrame) / 1000);
      this.lastFrame = now;
      this.time += dt;

      // Apply smooth camera inertia after drag
      if (!this.dragging) {
        this.cam.yaw += this.vel.yaw;
        this.cam.pitch = Math.max(0.08, Math.min(1.22, this.cam.pitch + this.vel.pitch));
        this.vel.yaw *= 0.92;
        this.vel.pitch *= 0.92;
      }

      // Advance slow Keplerian orbits unless hovered
      if (!this.paused) {
        for (const m of this.models) {
          m.angle += m.speed * dt;
        }
      }

      const ctx = this.ctx;
      this.drawBackground(ctx);

      const isDark = this.theme === 'interstellar';
      const rings = [
        { pct: 0, r: 520, label: '0% OUTER RIM', dash: [2, 6], alpha: isDark ? 0.14 : 0.11 },
        { pct: 25, r: 409.5, label: '25%', dash: [3, 6], alpha: isDark ? 0.18 : 0.13 },
        { pct: 50, r: 299, label: '50%', dash: [5, 5], alpha: isDark ? 0.26 : 0.18 },
        { pct: 75, r: 188.5, label: '75%', dash: [4, 4], alpha: isDark ? 0.36 : 0.26 }
      ];

      const makeStyle = rg => ({
        stroke: rg.pct === 75
          ? (isDark ? `rgba(251,191,36,${rg.alpha})` : `rgba(217,119,6,${rg.alpha})`)
          : (isDark ? `rgba(226,232,240,${rg.alpha})` : `rgba(15,23,42,${rg.alpha})`),
        width: rg.pct === 50 || rg.pct === 75 ? 1.25 : 1,
        dash: rg.dash,
        labelColor: isDark ? 'rgba(226,232,240,0.72)' : 'rgba(71,85,105,0.75)'
      });

      // 1. Draw BACK halves of orbital rings (behind Sun)
      for (const rg of rings) this.drawOrbitRing(ctx, rg.r, 0, makeStyle(rg), null, true);

      // 2. Project all models in 3D
      for (const m of this.models) {
        const wx = m.r * Math.cos(m.angle);
        const wz = m.r * Math.sin(m.angle);
        const wy = m.r * Math.sin(m.angle) * Math.sin(m.incl);
        m.proj = this.project(wx, wy, wz);
        m.screenXPct = (m.proj.x / this.w) * 100;
        m.screenYPct = (m.proj.y / this.h) * 100;
      }

      // 3. Draw trails for models behind Sun, then Sun, then front rings & front trails
      const sunProj = this.project(0, 0, 0);
      for (const m of this.models) {
        if (m.proj.z > 0) this.drawModelTrailAndRay(ctx, m, sunProj);
      }

      this.drawSun(ctx);

      for (const rg of rings) this.drawOrbitRing(ctx, rg.r, 0, makeStyle(rg), rg.label, false);
      for (const m of this.models) {
        if (m.proj.z <= 0) this.drawModelTrailAndRay(ctx, m, sunProj);
      }

      // 4. Sync 3D-projected HTML Logo pins (real depth scale, z-index, atmospheric depth opacity)
      for (const m of this.models) {
        const el = this.pinEls.get(m.row.id);
        if (!el) continue;
        const depthScale = Math.max(0.72, Math.min(1.22, m.proj.scale * 1.02));
        const isHov = this.hoveredId === m.row.id;
        const zIdx = isHov ? 50 : Math.max(1, Math.round(25 - m.proj.z / 30));
        const op = isHov ? 1 : (m.proj.z > 140 ? 0.78 : 1);
        el.style.left = `${m.proj.x.toFixed(1)}px`;
        el.style.top = `${m.proj.y.toFixed(1)}px`;
        el.style.zIndex = String(zIdx);
        el.style.opacity = String(op);
        el.style.transform = `translate(-50%, -19px) scale(${(isHov ? depthScale * 1.15 : depthScale).toFixed(3)})`;
      }

      this.drawDistanceBanner(ctx);
      requestAnimationFrame(this.loop);
    }
  }

  window.Solar3DStage = Solar3DStage;
})();
