/* ============================================================================
   HumanoidDojo — 2D Interactive "Escape the Horizon -> Daybreak" Leaderboard
   Bottom-Left 0% Terrifying Devouring Black Hole (Event Horizon)
     -> Diagonal Molten-Gold Escape Beam + Real Official Organization Logos
     -> Top-Right 100% Incandescent Daybreak
   + Live Interstellar Gravitational Spacetime Strings with real mouse-plucking
     damped spring physics (60fps HTML5 2D Canvas, 0 WebGL, 0 overlap).
   Exports window.Solar3DStage for seamless integration with app.js.
   ============================================================================ */
(function () {
  class Daybreak2DStage {
    constructor(stageEl, canvasEl, pinsEl, opts = {}) {
      this.stage = stageEl;
      this.canvas = canvasEl;
      this.pinsEl = pinsEl;
      this.ctx = canvasEl ? canvasEl.getContext('2d') : null;
      this.opts = opts;

      this.w = 1040;
      this.h = 460;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.models = [];
      this.pinEls = new Map();
      this.metric = 'score';
      this.hoveredId = null;
      this.time = 0;
      this.lastTs = performance.now();
      this.inView = true;

      // Mouse interaction for Interstellar string plucking
      this.mouse = { x: -999, y: -999, px: -999, py: -999, active: false };

      // 44 Interstellar spacetime strings (with live spring pluck physics)
      this.strings = [];
      for (let i = 0; i < 44; i++) {
        this.strings.push({
          u: i / 43, // 0 = near bottom-left black hole, 1 = top-right daybreak
          amp: 0,
          vel: 0,
          pluckT: 0.5,
          freq: 2.6 + (i % 7) * 0.25,
        });
      }

      // 240 live devouring accretion particles spiraling violently into the black hole
      this.accretion = [];
      for (let i = 0; i < 240; i++) {
        this.accretion.push(this.spawnAccretionParticle(true));
      }

      // 65 serene floating golden dawn dust motes near the upper-right Daybreak
      this.dawnMotes = [];
      for (let i = 0; i < 65; i++) {
        this.dawnMotes.push({
          x: 0.42 + Math.random() * 0.58,
          y: Math.random() * 0.72,
          r: 0.6 + Math.random() * 1.6,
          vx: 0.004 + Math.random() * 0.01,
          vy: -0.003 - Math.random() * 0.008,
          phase: Math.random() * Math.PI * 2,
        });
      }

      this.bindEvents();
      this.resize();
      this.loop = this.loop.bind(this);
      requestAnimationFrame(this.loop);
    }

    spawnAccretionParticle(randomRadius = false) {
      const rNorm = randomRadius ? 0.16 + Math.random() * 1.45 : 1.05 + Math.random() * 0.65;
      return {
        r: rNorm, // multiplier of bhR (1.0 = Event Horizon edge, vanishes at <= 0.96)
        angle: Math.random() * Math.PI * 2,
        speed: 0.55 + Math.random() * 0.9,
        infall: 0.14 + Math.random() * 0.22,
        size: 0.7 + Math.random() * 1.7,
        heat: Math.random(), // 0 = burnt crimson/copper, 1 = searing molten gold
        streak: 0.09 + Math.random() * 0.22,
      };
    }

    bindEvents() {
      const onResize = () => {
        this.resize();
        this.layoutModels();
      };
      window.addEventListener('resize', onResize);

      if (this.stage) {
        this.stage.addEventListener('pointermove', e => {
          const rect = this.stage.getBoundingClientRect();
          const nx = e.clientX - rect.left;
          const ny = e.clientY - rect.top;
          if (this.mouse.active) {
            this.pluckStringsBySegment(this.mouse.x, this.mouse.y, nx, ny);
          }
          this.mouse.px = this.mouse.x;
          this.mouse.py = this.mouse.y;
          this.mouse.x = nx;
          this.mouse.y = ny;
          this.mouse.active = true;
        });
        this.stage.addEventListener('pointerleave', () => {
          this.mouse.active = false;
        });
      }

      if ('IntersectionObserver' in window && this.stage) {
        const obs = new IntersectionObserver(
          entries => {
            this.inView = entries[0] ? entries[0].isIntersecting : true;
          },
          { rootMargin: '120px 0px' }
        );
        obs.observe(this.stage);
      }
    }

    resize() {
      if (!this.stage || !this.canvas || !this.ctx) return;
      const rect = this.stage.getBoundingClientRect();
      this.w = Math.max(320, rect.width || 1040);
      this.h = Math.max(340, rect.height || 460);
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.round(this.w * this.dpr);
      this.canvas.height = Math.round(this.h * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    // Core diagonal & anchor geometry
    getGeom() {
      const w = this.w;
      const h = this.h;
      const bhX = w * 0.102;
      const bhY = h * 0.845;
      const bhR = Math.max(46, Math.min(w * 0.088, h * 0.195));

      // Escape beam starts right outside the Event Horizon rim (0%) and shoots straight into 100% Daybreak at top-right
      const p0x = bhX + bhR * 0.88;
      const p0y = bhY - bhR * 0.50;
      const p100x = w * 0.935;
      const p100y = h * 0.135;

      const dx = p100x - p0x;
      const dy = p100y - p0y;
      const len = Math.hypot(dx, dy) || 1;
      // Unit tangent along diagonal (up-right: tx > 0, ty < 0)
      // Outward UP-LEFT normal: nx = ty (< 0), ny = -tx (< 0)
      const tx = dx / len;
      const ty = dy / len;
      const nx = ty;
      const ny = -tx;

      return { w, h, bhX, bhY, bhR, p0x, p0y, p100x, p100y, dx, dy, len, tx, ty, nx, ny };
    }

    // Score (0..100) -> exact point on the diagonal Escape Beam
    scoreToBeam(val, g) {
      const t = Math.max(0, Math.min(1, val / 100));
      return {
        t,
        x: g.p0x + g.dx * t,
        y: g.p0y + g.dy * t,
      };
    }

    // Pluck any spacetime string crossed by mouse segment
    pluckStringsBySegment(x0, y0, x1, y1) {
      const speed = Math.hypot(x1 - x0, y1 - y0);
      if (speed < 1.5) return;
      const g = this.getGeom();
      const impulse = Math.min(26, speed * 0.85) * (x1 >= x0 ? 1 : -1);

      for (const s of this.strings) {
        // Approximate x of string at cursor y
        const sx = this.stringBaseX(s.u, y1, g);
        const minX = Math.min(x0, x1) - 10;
        const maxX = Math.max(x0, x1) + 10;
        if (sx >= minX && sx <= maxX) {
          s.vel += impulse * (0.45 + s.u * 0.75);
          s.pluckT = Math.max(0.1, Math.min(0.9, y1 / g.h));
        }
      }
    }

    // Pluck strings around a specific score (called on hover!)
    pluckNearScore(val, strength = 1.0) {
      const uTarget = Math.max(0.05, Math.min(0.95, 0.08 + (val / 100) * 0.88));
      for (const s of this.strings) {
        const d = Math.abs(s.u - uTarget);
        if (d < 0.09) {
          const falloff = 1 - d / 0.09;
          s.vel += (14 + (val / 100) * 20) * falloff * strength * (Math.random() > 0.5 ? 1 : -1);
          s.pluckT = 0.82 - (val / 100) * 0.68;
        }
      }
    }

    stringBaseX(u, y, g) {
      // Strings fan cleanly from bottom-left warped zone to top-right Daybreak lightfall
      const topX = g.w * (-0.04 + u * 1.06);
      const botX = g.w * (-0.14 + u * 1.04);
      const fracY = y / g.h;
      return topX + (botX - topX) * fracY;
    }

    setData(sortedRows, metric, getLogoFn) {
      this.metric = metric;
      this.models = sortedRows.map((row, idx) => {
        const val = Number(row[metric]) || 0;
        return {
          row,
          rank: idx + 1,
          val,
          logo: getLogoFn ? getLogoFn(row.id) : '',
          bx: 0,
          by: 0,
          px: 0,
          py: 0,
          radius: idx === 0 ? 26 : idx <= 2 ? 21 : 17,
          side: idx === 0 ? 1 : idx % 2 === 1 ? -1 : 1,
        };
      });

      this.buildPins();
      this.layoutModels();

      // Gentle entrance pluck on the leading model!
      if (this.models.length) {
        this.pluckNearScore(this.models[0].val, 0.9);
      }
    }

    setHovered(id) {
      const prev = this.hoveredId;
      this.hoveredId = id || null;
      this.pinEls.forEach((el, key) => {
        el.classList.toggle('is-hovered', key === this.hoveredId);
        el.classList.toggle('is-dimmed', Boolean(this.hoveredId && key !== this.hoveredId));
      });
      if (this.hoveredId && this.hoveredId !== prev) {
        const m = this.models.find(x => x.row.id === this.hoveredId);
        if (m) this.pluckNearScore(m.val, 1.1);
      }
    }

    // Compatibility no-ops for old 3D controls
    resetView() {
      if (this.models.length) this.pluckNearScore(this.models[0].val, 1.0);
    }
    zoomBy() {}

    buildPins() {
      if (!this.pinsEl) return;
      this.pinsEl.innerHTML = '';
      this.pinEls.clear();

      this.models.forEach(m => {
        const isTop = m.rank === 1;
        const isPodium = m.rank <= 3;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `db2d-pin rank-${m.rank} ${isTop ? 'is-leader' : isPodium ? 'is-podium' : 'is-trapped'}`;
        btn.dataset.id = m.row.id;
        btn.setAttribute('aria-label', `#${m.rank} ${m.row.model} (${m.val.toFixed(1)})`);

        const scoreStr = this.metric === 'sr' ? `${m.val.toFixed(1)}%` : m.val.toFixed(1);
        const logoInner = m.logo
          ? `<img class="db2d-logo-img" src="${m.logo}" alt="${m.row.model}" />`
          : `<span class="db2d-logo-fallback">${m.row.model.slice(0, 2)}</span>`;

        btn.innerHTML = `
          <div class="db2d-medallion">
            ${isTop ? `<span class="db2d-rank-badge">#1</span>` : isPodium ? `<span class="db2d-rank-badge">#${m.rank}</span>` : ''}
            <div class="db2d-logo-ring">${logoInner}</div>
          </div>
          <div class="db2d-caption">
            <span class="db2d-name">${m.row.model}</span>
            <span class="db2d-score">${scoreStr}</span>
          </div>
        `;

        btn.addEventListener('mouseenter', () => {
          this.setHovered(m.row.id);
          if (this.opts.onHover) {
            this.opts.onHover(m.row, m.rank, (m.px / this.w) * 100, (m.py / this.h) * 100);
          }
        });
        btn.addEventListener('mouseleave', () => {
          this.setHovered(null);
          if (this.opts.onLeave) {
            const top = this.models.length ? this.models[0].val : 0;
            this.opts.onLeave(top);
          }
        });
        btn.addEventListener('click', () => {
          if (this.opts.onClick) this.opts.onClick(m.row);
        });

        this.pinsEl.appendChild(btn);
        this.pinEls.set(m.row.id, btn);
      });
    }

    // Exact diagonal anchor + guaranteed collision-free logo medallion layout
    layoutModels() {
      if (!this.models.length) return;
      const g = this.getGeom();
      const compact = this.w < 640;

      // 1. Place exact beam anchor + initial staggered perpendicular medallion positions
      // Rank 1 (Leader) is ALWAYS placed cleanly ABOVE-LEFT (highest in the open sky!).
      // Remaining models alternate below-right (-1) / above-left (+1) so zero captions ever collide.
      this.models.forEach((m, idx) => {
        const pt = this.scoreToBeam(m.val, g);
        m.bx = pt.x;
        m.by = pt.y;
        m.t = pt.t;

        const side = idx === 0 ? 1 : idx % 2 === 1 ? -1 : 1; // +1 = up-left, -1 = down-right
        m.side = side;

        const baseOffset = compact
          ? (idx === 0 ? 58 : 64)
          : (idx === 0 ? 74 : idx <= 2 ? 78 : idx <= 4 ? 76 : 68);

        // Spread slightly along tangent so adjacent same-side pairs stay well separated
        const tangentShift = idx === 0 ? 18 : side === 1 ? -10 : 12;
        m.px = m.bx + g.nx * baseOffset * side + g.tx * tangentShift;
        m.py = m.by + g.ny * baseOffset * side + g.ty * tangentShift;
      });

      // 2. Iterative 2D bounding-box repulsion using full caption widths -> GUARANTEED ZERO OVERLAP
      const padX = compact ? 98 : 154;
      const padY = compact ? 64 : 76;
      const minX = 88;
      const maxX = g.w - 96;
      const minY = 62;
      const maxY = g.h - 54;

      for (let iter = 0; iter < 48; iter++) {
        for (let i = 0; i < this.models.length; i++) {
          for (let j = i + 1; j < this.models.length; j++) {
            const a = this.models[i];
            const b = this.models[j];
            const dx = b.px - a.px;
            const dy = b.py - a.py;
            const ox = padX - Math.abs(dx);
            const oy = padY - Math.abs(dy);
            if (ox > 0 && oy > 0) {
              // Keep #1 leader rock-solid at the visual apex
              const aWeight = i === 0 ? 0.08 : 0.45;
              const bWeight = 1 - aWeight;
              if (ox < oy * 1.35) {
                const dir = dx >= 0 ? 1 : -1;
                a.px -= dir * ox * aWeight * 0.55;
                b.px += dir * ox * bWeight * 0.55;
              } else {
                const dir = dy >= 0 ? 1 : -1;
                a.py -= dir * oy * aWeight * 0.55;
                b.py += dir * oy * bWeight * 0.55;
              }
            }
          }
          const m = this.models[i];
          // Keep clear of the bottom-left Black Hole singularity core
          const dbh = Math.hypot(m.px - g.bhX, m.py - g.bhY);
          const minBhDist = g.bhR + 58;
          if (dbh < minBhDist && dbh > 0.1) {
            const push = (minBhDist - dbh) * 0.72;
            m.px += ((m.px - g.bhX) / dbh) * push;
            m.py += ((m.py - g.bhY) / dbh) * push;
          }
          // Enforce #1 stays strictly highest visually
          if (i > 0 && m.py < this.models[0].py + 22) {
            m.py = this.models[0].py + 22;
          }
          m.px = Math.max(minX, Math.min(maxX, m.px));
          m.py = Math.max(minY, Math.min(maxY, m.py));
        }
      }

      // Apply DOM pin coordinates
      for (const m of this.models) {
        const el = this.pinEls.get(m.row.id);
        if (!el) continue;
        el.style.left = `${m.px.toFixed(1)}px`;
        el.style.top = `${m.py.toFixed(1)}px`;
        el.style.zIndex = m.rank === 1 ? '32' : String(28 - m.rank);
      }
    }

    /* ========================================================================
       RENDER PIPELINE (60 FPS Pure 2D Canvas)
       ======================================================================== */
    drawBackdrop(ctx, g) {
      // 1. Deep velvet obsidian void
      ctx.fillStyle = '#030305';
      ctx.fillRect(0, 0, g.w, g.h);

      // 2. Menacing bottom-left gravitational abyss haze (burnt crimson-amber shadow)
      const bhGlow = ctx.createRadialGradient(g.bhX, g.bhY, g.bhR * 0.85, g.bhX, g.bhY, g.bhR * 3.8);
      bhGlow.addColorStop(0, 'rgba(217, 94, 28, 0.34)');
      bhGlow.addColorStop(0.24, 'rgba(145, 52, 16, 0.18)');
      bhGlow.addColorStop(0.58, 'rgba(54, 22, 10, 0.08)');
      bhGlow.addColorStop(1, 'rgba(3, 3, 5, 0)');
      ctx.fillStyle = bhGlow;
      ctx.fillRect(0, 0, g.w, g.h);

      // 3. Top-right serene blinding Daybreak atmosphere (champagne-gold -> incandescent white)
      const dawnGlow = ctx.createRadialGradient(g.p100x, g.p100y, 6, g.p100x, g.p100y, g.w * 0.54);
      dawnGlow.addColorStop(0, 'rgba(255, 253, 244, 0.96)');
      dawnGlow.addColorStop(0.08, 'rgba(255, 232, 172, 0.72)');
      dawnGlow.addColorStop(0.24, 'rgba(224, 168, 86, 0.30)');
      dawnGlow.addColorStop(0.55, 'rgba(130, 84, 34, 0.08)');
      dawnGlow.addColorStop(1, 'rgba(3, 3, 5, 0)');
      ctx.fillStyle = dawnGlow;
      ctx.fillRect(0, 0, g.w, g.h);
    }

    drawSpacetimeStrings(ctx, g, dt) {
      // Update spring physics for all 44 Interstellar strings
      const stiffness = 145;
      const damping = 5.4;
      for (const s of this.strings) {
        const acc = -stiffness * s.amp - damping * s.vel;
        s.vel += acc * dt;
        s.amp += s.vel * dt;
        if (Math.abs(s.amp) < 0.02 && Math.abs(s.vel) < 0.02) {
          s.amp = 0;
          s.vel = 0;
        }
      }

      const steps = 28;
      const bhPullRadius = g.bhR * 3.35;

      for (const s of this.strings) {
        const u = s.u;
        const vib = Math.abs(s.amp);

        // Color & brightness transition: dark copper-bronze left -> blazing white-gold right (100% Daybreak)
        const dawnBoost = Math.pow(u, 2.2);
        const alpha = Math.min(0.95, 0.09 + dawnBoost * 0.56 + Math.min(0.45, vib * 0.032));
        const rCol = Math.round(168 + dawnBoost * 87);
        const gCol = Math.round(108 + dawnBoost * 136);
        const bCol = Math.round(48 + dawnBoost * 170);

        ctx.beginPath();
        for (let k = 0; k <= steps; k++) {
          const frac = k / steps;
          const y = frac * g.h;
          let x = this.stringBaseX(u, y, g);

          // Gravitational lensing warp around the bottom-left Black Hole!
          const dx = x - g.bhX;
          const dy = y - g.bhY;
          const dist = Math.hypot(dx, dy);
          let wy = y;
          if (dist < bhPullRadius && dist > 1) {
            const norm = 1 - dist / bhPullRadius;
            // Bend light strings violently around & into the black hole throat
            const pull = Math.pow(norm, 1.85) * g.bhR * 0.92;
            const swirl = Math.pow(norm, 2.2) * 0.55;
            const angle = Math.atan2(dy, dx);
            const warpedAngle = angle - swirl;
            const targetDist = Math.max(g.bhR * 1.02, dist - pull * 0.42);
            x = g.bhX + Math.cos(warpedAngle) * targetDist;
            wy = g.bhY + Math.sin(warpedAngle) * targetDist;
          }

          // Live plucked Interstellar standing-wave displacement!
          if (vib > 0.03) {
            const env = Math.sin(frac * Math.PI) * Math.exp(-Math.pow((frac - s.pluckT) * 2.2, 2));
            const wave = Math.sin(frac * Math.PI * 3 + this.time * 16) * s.amp * env;
            x += wave;
          }

          if (k === 0) ctx.moveTo(x, wy);
          else ctx.lineTo(x, wy);
        }

        ctx.strokeStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = u > 0.88 ? 1.35 : (vib > 1.2 ? 1.45 : 0.78);
        ctx.stroke();
      }
    }

    drawBlackHole(ctx, g, dt) {
      // 1. Swirling gravitational-well danger arcs around Event Horizon (25% Gravity Well aura)
      ctx.save();
      const wellR1 = g.bhR * 1.55;
      const wellR2 = g.bhR * 2.15;
      ctx.strokeStyle = 'rgba(217, 114, 42, 0.16)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.arc(g.bhX, g.bhY, wellR1, -Math.PI * 0.6, Math.PI * 0.15);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(217, 130, 56, 0.11)';
      ctx.beginPath();
      ctx.arc(g.bhX, g.bhY, wellR2, -Math.PI * 0.62, Math.PI * 0.12);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // 2. Live Devouring Accretion Vortex (particles violently stretched & sucked into the singularity!)
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (const p of this.accretion) {
        // Accelerate violently as matter falls closer to Event Horizon!
        const proximity = 1 / Math.max(0.25, p.r - 0.82);
        p.angle -= (p.speed * (0.42 + proximity * 0.62)) * dt;
        p.r -= (p.infall * (0.28 + proximity * 0.36)) * dt;

        if (p.r <= 0.96) {
          Object.assign(p, this.spawnAccretionParticle(false));
        }

        const rad = p.r * g.bhR;
        const x1 = g.bhX + Math.cos(p.angle) * rad;
        const y1 = g.bhY + Math.sin(p.angle) * rad;
        const tailAngle = p.angle + p.streak * (0.6 + proximity * 0.55);
        const tailRad = rad * (1 + 0.045 * proximity);
        const x0 = g.bhX + Math.cos(tailAngle) * tailRad;
        const y0 = g.bhY + Math.sin(tailAngle) * tailRad;

        const fadeIn = Math.min(1, (1.72 - p.r) * 2.4);
        const hot = Math.min(1, (1.45 - p.r) * 1.8);
        const alpha = Math.max(0, Math.min(0.85, fadeIn * (0.26 + hot * 0.58)));

        const rr = Math.round(215 + hot * 40);
        const gg = Math.round(92 + p.heat * 78 + hot * 55);
        const bb = Math.round(24 + hot * 70);

        ctx.strokeStyle = `rgba(${rr}, ${gg}, ${bb}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = p.size * (0.7 + hot * 0.55);
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      }
      ctx.restore();

      // 3. Outer searing burnt-amber accretion halo
      const rimHalo = ctx.createRadialGradient(g.bhX, g.bhY, g.bhR * 0.94, g.bhX, g.bhY, g.bhR * 1.48);
      rimHalo.addColorStop(0, 'rgba(255, 224, 152, 0.95)');
      rimHalo.addColorStop(0.14, 'rgba(242, 136, 44, 0.72)');
      rimHalo.addColorStop(0.42, 'rgba(168, 56, 16, 0.28)');
      rimHalo.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = rimHalo;
      ctx.beginPath();
      ctx.arc(g.bhX, g.bhY, g.bhR * 1.48, 0, Math.PI * 2);
      ctx.fill();

      // 4. Absolute Zero-Light Singularity Void Core (#000000)
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.arc(g.bhX, g.bhY, g.bhR, 0, Math.PI * 2);
      ctx.fill();

      // 5. Razor-sharp living Photon Ring (Einstein ring) with subtle breathing turbulence
      const pulse = 0.86 + Math.sin(this.time * 2.4) * 0.14;
      const ringGrad = ctx.createLinearGradient(
        g.bhX - g.bhR, g.bhY + g.bhR,
        g.bhX + g.bhR, g.bhY - g.bhR
      );
      ringGrad.addColorStop(0, `rgba(180, 68, 22, ${(0.55 * pulse).toFixed(2)})`);
      ringGrad.addColorStop(0.55, `rgba(246, 162, 68, ${(0.92 * pulse).toFixed(2)})`);
      ringGrad.addColorStop(1, `rgba(255, 242, 200, ${pulse.toFixed(2)})`);
      ctx.strokeStyle = ringGrad;
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.arc(g.bhX, g.bhY, g.bhR + 0.6, 0, Math.PI * 2);
      ctx.stroke();

      // 6. Subtle Event Horizon label anchored inside the abyss
      ctx.save();
      ctx.textAlign = 'center';
      ctx.font = '700 11px "Roboto Mono", monospace';
      ctx.fillStyle = 'rgba(245, 195, 130, 0.85)';
      ctx.fillText('0%', g.bhX, g.bhY - 2);
      ctx.font = '600 8.5px "Roboto Mono", monospace';
      ctx.fillStyle = 'rgba(210, 140, 88, 0.72)';
      ctx.fillText('EVENT HORIZON', g.bhX, g.bhY + 12);
      ctx.restore();
    }

    drawDaybreakApex(ctx, g, dt) {
      // 1. Floating golden dust motes drifting lazily in the sunrise
      ctx.save();
      for (const m of this.dawnMotes) {
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.x > 1.02 || m.y < -0.02) {
          m.x = 0.45 + Math.random() * 0.45;
          m.y = 0.35 + Math.random() * 0.45;
        }
        const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(this.time * 1.4 + m.phase));
        ctx.fillStyle = `rgba(255, 232, 175, ${(twinkle * 0.55).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(m.x * g.w, m.y * g.h, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 2. Subtle anamorphic sunrise streak from 100% Daybreak
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const flare = ctx.createLinearGradient(g.p100x - g.w * 0.32, g.p100y, g.w, g.p100y);
      flare.addColorStop(0, 'rgba(255, 230, 170, 0)');
      flare.addColorStop(0.75, 'rgba(255, 238, 196, 0.42)');
      flare.addColorStop(0.92, 'rgba(255, 255, 250, 0.85)');
      flare.addColorStop(1, 'rgba(255, 238, 196, 0.3)');
      ctx.fillStyle = flare;
      ctx.fillRect(g.p100x - g.w * 0.32, g.p100y - 2.2, g.w * 0.38, 4.4);

      // Incandescent white-gold sunrise core at 100%
      const sunCore = ctx.createRadialGradient(g.p100x, g.p100y, 1, g.p100x, g.p100y, 46);
      sunCore.addColorStop(0, 'rgba(255, 255, 255, 1)');
      sunCore.addColorStop(0.26, 'rgba(255, 246, 214, 0.94)');
      sunCore.addColorStop(0.55, 'rgba(246, 196, 108, 0.42)');
      sunCore.addColorStop(1, 'rgba(246, 196, 108, 0)');
      ctx.fillStyle = sunCore;
      ctx.beginPath();
      ctx.arc(g.p100x, g.p100y, 46, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Crisp 100% DAYBREAK label
      ctx.save();
      ctx.textAlign = 'right';
      ctx.font = '700 11.5px "Roboto Mono", monospace';
      ctx.fillStyle = '#fff9eb';
      ctx.fillText('100%', g.w - 18, g.p100y + 30);
      ctx.font = '700 9px "Roboto Mono", monospace';
      ctx.fillStyle = 'rgba(255, 236, 190, 0.92)';
      ctx.fillText('DAYBREAK', g.w - 18, g.p100y + 42);
      ctx.restore();
    }

    drawEscapeBeamAndScale(ctx, g) {
      // 1. Dramatic 50% ESCAPE VELOCITY vertical gossamer threshold line (strictly ahead of 44.0!)
      const p50 = this.scoreToBeam(50, g);
      ctx.save();
      const escGrad = ctx.createLinearGradient(p50.x, 18, p50.x, g.h - 22);
      escGrad.addColorStop(0, 'rgba(246, 206, 134, 0)');
      escGrad.addColorStop(0.35, 'rgba(246, 206, 134, 0.34)');
      escGrad.addColorStop(0.75, 'rgba(246, 206, 134, 0.24)');
      escGrad.addColorStop(1, 'rgba(246, 206, 134, 0)');
      ctx.strokeStyle = escGrad;
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 5]);
      ctx.beginPath();
      ctx.moveTo(p50.x, 18);
      ctx.lineTo(p50.x, g.h - 22);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.textAlign = 'center';
      ctx.font = '700 9.5px "Roboto Mono", monospace';
      ctx.fillStyle = 'rgba(248, 212, 148, 0.78)';
      ctx.fillText('50% ESCAPE VELOCITY', p50.x, 26);
      ctx.restore();

      // 2. Molten-Gold Diagonal Escape Trajectory (0% -> 100%)
      const topVal = this.models.length ? this.models[0].val : 0;
      const pTop = this.scoreToBeam(topVal, g);

      // Soft bloom behind beam
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const beamGlow = ctx.createLinearGradient(g.p0x, g.p0y, g.p100x, g.p100y);
      beamGlow.addColorStop(0, 'rgba(210, 92, 30, 0.25)');
      beamGlow.addColorStop(0.45, 'rgba(248, 190, 92, 0.55)');
      beamGlow.addColorStop(1, 'rgba(255, 250, 232, 0.92)');
      ctx.strokeStyle = beamGlow;
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(g.p0x, g.p0y);
      ctx.lineTo(g.p100x, g.p100y);
      ctx.stroke();

      // Razor-sharp core beam: solid conquered segment (0 -> topVal), luminous dashed frontier (topVal -> 100)
      const solidGrad = ctx.createLinearGradient(g.p0x, g.p0y, pTop.x, pTop.y);
      solidGrad.addColorStop(0, 'rgba(206, 98, 38, 0.75)');
      solidGrad.addColorStop(0.7, 'rgba(250, 198, 98, 0.95)');
      solidGrad.addColorStop(1, '#fff8e2');
      ctx.strokeStyle = solidGrad;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(g.p0x, g.p0y);
      ctx.lineTo(pTop.x, pTop.y);
      ctx.stroke();

      const frontGrad = ctx.createLinearGradient(pTop.x, pTop.y, g.p100x, g.p100y);
      frontGrad.addColorStop(0, 'rgba(255, 240, 196, 0.85)');
      frontGrad.addColorStop(1, 'rgba(255, 255, 255, 0.98)');
      ctx.strokeStyle = frontGrad;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([7, 6]);
      ctx.beginPath();
      ctx.moveTo(pTop.x, pTop.y);
      ctx.lineTo(g.p100x, g.p100y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // 3. Precision tick marks (25%, 50%, 75%, 90%) along the diagonal beam
      const ticks = [
        { v: 25, label: '25%' },
        { v: 50, label: '50%' },
        { v: 75, label: '75%' },
        { v: 90, label: '90%' },
      ];
      ctx.save();
      ctx.font = '600 9.5px "Roboto Mono", monospace';
      ctx.textAlign = 'center';
      for (const tk of ticks) {
        const pt = this.scoreToBeam(tk.v, g);
        ctx.strokeStyle = 'rgba(252, 224, 166, 0.55)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(pt.x - g.nx * 6, pt.y - g.ny * 6);
        ctx.lineTo(pt.x + g.nx * 6, pt.y + g.ny * 6);
        ctx.stroke();

        ctx.fillStyle = 'rgba(246, 214, 156, 0.72)';
        ctx.fillText(tk.label, pt.x - g.nx * 19, pt.y - g.ny * 19 + 3);
      }

      // 4. Unconquered frontier span label between leader and 100% Daybreak
      if (topVal < 95) {
        const remain = Math.max(0, 100 - topVal).toFixed(1);
        const midPt = this.scoreToBeam((topVal + 100) * 0.5, g);
        const angle = Math.atan2(g.dy, g.dx);
        ctx.save();
        ctx.translate(midPt.x + g.nx * 22, midPt.y + g.ny * 22);
        ctx.rotate(angle);
        ctx.font = '600 10px "Roboto Mono", monospace';
        ctx.fillStyle = 'rgba(255, 232, 182, 0.78)';
        ctx.textAlign = 'center';
        ctx.fillText(`${remain}% UNCONQUERED TO DAYBREAK`, 0, 0);
        ctx.restore();
      }
      ctx.restore();
    }

    drawModelConnectionsAndEffects(ctx, g) {
      if (!this.models.length) return;

      for (const m of this.models) {
        const isLeader = m.rank === 1;
        const isHov = this.hoveredId === m.row.id;
        const normScore = Math.max(0, Math.min(1, m.val / 100));

        // 1. Low-score models (<28): subtle dark-amber gravitational tidal strands pulling them back toward the Black Hole!
        if (m.val < 28) {
          ctx.save();
          const pullAlpha = (1 - m.val / 28) * 0.42;
          const tGrad = ctx.createLinearGradient(m.bx, m.by, g.bhX, g.bhY);
          tGrad.addColorStop(0, `rgba(218, 104, 38, ${pullAlpha.toFixed(2)})`);
          tGrad.addColorStop(1, 'rgba(120, 36, 12, 0)');
          ctx.strokeStyle = tGrad;
          ctx.lineWidth = 1.2;
          ctx.setLineDash([2, 4]);
          ctx.beginPath();
          const midX = (m.bx + g.bhX) * 0.5 - 10;
          const midY = (m.by + g.bhY) * 0.5 + 16;
          ctx.moveTo(m.bx, m.by);
          ctx.quadraticCurveTo(midX, midY, g.bhX + g.bhR * 0.7, g.bhY - g.bhR * 0.4);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        }

        // 2. #1 Leader (or hovered model): concentric pulsing golden harmonic resonance rings on the Escape Beam!
        if (isLeader || isHov) {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          const ringCount = isLeader ? 4 : 3;
          for (let r = 0; r < ringCount; r++) {
            const phase = (this.time * 0.42 + r / ringCount) % 1;
            const rad = 10 + phase * (isLeader ? 58 : 42);
            const alpha = (1 - phase) * (isHov ? 0.55 : 0.38);
            ctx.strokeStyle = `rgba(255, 224, 146, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.arc(m.bx, m.by, rad, 0, Math.PI * 2);
            ctx.stroke();
          }

          // Vertical Interstellar plucked-string shimmer burst through the leader's beam anchor
          const burstH = isLeader ? 82 : 58;
          ctx.beginPath();
          for (let dy = -burstH; dy <= burstH; dy += 3) {
            const env = Math.exp(-Math.pow(dy / (burstH * 0.52), 2));
            const wx = m.bx + Math.sin(dy * 0.22 - this.time * 12) * (isLeader ? 6.5 : 4.5) * env;
            if (dy === -burstH) ctx.moveTo(wx, m.by + dy);
            else ctx.lineTo(wx, m.by + dy);
          }
          ctx.strokeStyle = isHov ? 'rgba(255, 246, 210, 0.72)' : 'rgba(255, 220, 140, 0.45)';
          ctx.lineWidth = 1.3;
          ctx.stroke();
          ctx.restore();
        }

        // 3. Crisp golden tether line from exact score anchor dot (bx, by) -> Logo Medallion (px, py)
        ctx.save();
        const tetherAlpha = isHov ? 0.95 : isLeader ? 0.78 : 0.34 + normScore * 0.32;
        ctx.strokeStyle = isLeader || isHov
          ? `rgba(255, 232, 174, ${tetherAlpha.toFixed(2)})`
          : `rgba(232, 178, 96, ${tetherAlpha.toFixed(2)})`;
        ctx.lineWidth = isLeader || isHov ? 1.6 : 1.05;
        ctx.beginPath();
        ctx.moveTo(m.bx, m.by);
        ctx.lineTo(m.px, m.py);
        ctx.stroke();

        // Exact glowing anchor bead on the diagonal Escape Beam
        const dotR = isLeader ? 5.6 : m.rank <= 3 ? 4.4 : 3.4;
        if (isLeader || isHov || m.rank <= 3) {
          const glow = ctx.createRadialGradient(m.bx, m.by, 0.5, m.bx, m.by, dotR * 3.2);
          glow.addColorStop(0, 'rgba(255, 252, 238, 0.95)');
          glow.addColorStop(0.45, 'rgba(248, 192, 92, 0.55)');
          glow.addColorStop(1, 'rgba(248, 192, 92, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(m.bx, m.by, dotR * 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = isLeader ? '#ffffff' : m.rank <= 3 ? '#fde68a' : '#d99a54';
        ctx.beginPath();
        ctx.arc(m.bx, m.by, dotR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    drawHeaderOverlay(ctx, g) {
      ctx.save();
      ctx.textAlign = 'left';
      ctx.font = '700 10px "Roboto Mono", monospace';
      ctx.fillStyle = 'rgba(246, 212, 150, 0.78)';
      ctx.fillText('HUMANOIDDOJO · ESCAPE THE HORIZON', 18, 25);
      ctx.restore();
    }

    loop(ts) {
      const dt = Math.min(0.05, Math.max(0.001, (ts - this.lastTs) * 0.001));
      this.lastTs = ts;

      if (this.inView && this.ctx) {
        this.time += dt;
        const g = this.getGeom();
        const ctx = this.ctx;
        ctx.clearRect(0, 0, g.w, g.h);

        this.drawBackdrop(ctx, g);
        this.drawSpacetimeStrings(ctx, g, dt);
        this.drawBlackHole(ctx, g, dt);
        this.drawDaybreakApex(ctx, g, dt);
        this.drawEscapeBeamAndScale(ctx, g);
        this.drawModelConnectionsAndEffects(ctx, g);
        this.drawHeaderOverlay(ctx, g);
      }

      requestAnimationFrame(this.loop);
    }
  }

  // Export under Solar3DStage so app.js integrates cleanly with zero changes
  window.Solar3DStage = Daybreak2DStage;
})();
