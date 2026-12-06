/* ============================================================================
   HumanoidDojo — Pure Static 2D "Escape the Horizon -> Daybreak" Leaderboard
   - 100% STATIC (zero requestAnimationFrame, zero Canvas animation, zero lag)
   - Scheme 1 IMAX Gargantua Black Hole anchored in bottom-left corner
   - Black Hole Event Horizon radius dynamically = Best Agent score (GPT-6-Astra)
   - Bold luminous diagonal Escape Line connecting Black Hole (0%) -> Sun (100%)
   - Every model's REAL official organization logo sits DIRECTLY ON THE LINE,
     with crisp collision-free labels alternating cleanly above/below the beam.
   Exports window.Solar3DStage for drop-in compatibility with app.js.
   ============================================================================ */
(function () {
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const BASE = window.ASSET_BASE || '../';

  // Exact pixel-calibrated coordinates on 1000x500 (2:1) daybreak-imax-bg.jpg
  // Singularity Center (0%) = (75, 465); Top-Right Sun Core (100%) = (955, 22)
  // At score = 15.0 (Best Agent GPT-6-Astra), point is (207, 398.5) — dead-on the Black Hole photon ring!
  const VB_W = 1000;
  const VB_H = 500;
  const P0 = { x: 75, y: 465 };
  const P100 = { x: 955, y: 22 };
  const DX = P100.x - P0.x;
  const DY = P100.y - P0.y;
  const BEAM_LEN = Math.hypot(DX, DY);
  const TX = DX / BEAM_LEN;
  const TY = DY / BEAM_LEN;
  const NX = TY;   // Up-left unit normal (< 0)
  const NY = -TX;  // Up-left unit normal (< 0)

  function beamPoint(score) {
    const t = Math.max(0, Math.min(1, score / 100));
    return {
      t,
      x: P0.x + DX * t,
      y: P0.y + DY * t,
    };
  }

  class StaticDaybreak2DStage {
    constructor(stageEl, canvasEl, pinsEl, opts = {}) {
      this.stage = stageEl;
      this.pinsEl = pinsEl;
      this.opts = opts;
      this.models = [];
      this.pinEls = new Map();
      this.labelEls = new Map();
      this.metric = 'score';
      this.hoveredId = null;

      // Hide legacy canvas completely (zero animation!)
      if (canvasEl) canvasEl.style.display = 'none';

      // Mount static 2:1 IMAX background artwork + crisp static SVG overlay
      if (this.stage) {
        let bg = this.stage.querySelector('.db2d-bg');
        if (!bg) {
          bg = document.createElement('img');
          bg.className = 'db2d-bg';
          bg.alt = '';
          bg.src = BASE + 'assets/daybreak-imax-bg.jpg?v=20261206n';
          this.stage.prepend(bg);
        }

        let svg = this.stage.querySelector('.db2d-svg');
        if (!svg) {
          svg = document.createElementNS(SVG_NS, 'svg');
          svg.setAttribute('class', 'db2d-svg');
          svg.setAttribute('viewBox', `0 0 ${VB_W} ${VB_H}`);
          svg.setAttribute('preserveAspectRatio', 'none');
          this.stage.insertBefore(svg, this.pinsEl || null);
        }
        this.svg = svg;
      }
    }

    setData(sortedRows, metric, getLogoFn) {
      this.metric = metric;
      this.models = sortedRows.map((row, idx) => {
        const val = Number(row[metric]) || 0;
        const pt = beamPoint(val);
        const rad = idx === 0 ? 25 : idx <= 2 ? 19 : 16;
        return {
          row,
          rank: idx + 1,
          val,
          logo: getLogoFn ? getLogoFn(row.id) : '',
          rad,
          rawDist: pt.t * BEAM_LEN,
          visDist: pt.t * BEAM_LEN,
          bx: pt.x,
          by: pt.y,
          lx: pt.x,
          ly: pt.y,
          side: idx % 2 === 0 ? 1 : -1, // #1 above-left, #2 below-right, #3 above-left...
        };
      });

      this.separateLogosAlongBeam();
      this.computeNonOverlappingLabels();
      this.renderStaticSVG();
      this.renderPinsAndLabels();
    }

    // Guarantee EVERY logo sits strictly ON the luminous diagonal beam with clear visual separation
    // even when scores are very close (e.g. Tac 29.0 vs 27.7, or Main 38.1 vs 35.9).
    separateLogosAlongBeam() {
      if (this.models.length < 2) return;
      const minD = 42;
      const maxD = BEAM_LEN - 54;

      // Iterative 1D repulsion strictly along the diagonal beam axis (preserves exact rank ordering!)
      for (let iter = 0; iter < 30; iter++) {
        for (let i = 0; i < this.models.length - 1; i++) {
          const hi = this.models[i];     // higher-ranked (further up-right)
          const lo = this.models[i + 1]; // lower-ranked (closer to black hole)
          const minGap = hi.rad + lo.rad + 14;
          const gap = hi.visDist - lo.visDist;
          if (gap < minGap) {
            const need = minGap - gap;
            // Anchor Agent strictly on its horizon rim if possible, and keep #1 close to its exact score
            const hiShare = i === 0 ? 0.28 : (hi.row.type === 'Agent' ? 0.0 : 0.42);
            const loShare = lo.row.type === 'Agent' ? 0.0 : (1 - hiShare);
            const totalShare = hiShare + loShare || 1;
            hi.visDist = Math.min(maxD, hi.visDist + need * (hiShare / totalShare));
            lo.visDist = Math.max(minD, lo.visDist - need * (loShare / totalShare));
          }
        }
      }

      this.models.forEach(m => {
        m.bx = P0.x + TX * m.visDist;
        m.by = P0.y + TY * m.visDist;
      });
    }

    // All LOGO circles stay DIRECTLY ON THE BEAM (bx, by).
    // Only the clean text caption pills are offset slightly above/below & relaxed for 0 overlap.
    computeNonOverlappingLabels() {
      if (!this.models.length) return;

      this.models.forEach((m, idx) => {
        const side = idx % 2 === 0 ? 1 : -1;
        m.side = side;
        const dist = idx === 0 ? 52 : idx <= 2 ? 50 : 44;
        const tangentBias = idx === 0 ? 12 : (side === 1 ? -14 : 18);
        m.lx = m.bx + NX * dist * side + TX * tangentBias;
        m.ly = m.by + NY * dist * side + TY * tangentBias;
      });

      // Iterative repulsion on caption boxes (in 1000x500 SVG coordinate units)
      const padX = 148;
      const padY = 34;
      for (let iter = 0; iter < 40; iter++) {
        for (let i = 0; i < this.models.length; i++) {
          for (let j = i + 1; j < this.models.length; j++) {
            const a = this.models[i];
            const b = this.models[j];
            const dx = b.lx - a.lx;
            const dy = b.ly - a.ly;
            const ox = padX - Math.abs(dx);
            const oy = padY - Math.abs(dy);
            if (ox > 0 && oy > 0) {
              const aw = i === 0 ? 0.1 : 0.45;
              const bw = 1 - aw;
              if (oy <= ox * 0.45) {
                const sgn = dy >= 0 ? 1 : -1;
                a.ly -= sgn * oy * aw * 0.6;
                b.ly += sgn * oy * bw * 0.6;
              } else {
                const sgn = dx >= 0 ? 1 : -1;
                a.lx -= sgn * ox * aw * 0.5;
                b.lx += sgn * ox * bw * 0.5;
              }
            }
          }
          const m = this.models[i];
          // Keep label clear of all logo dots on the beam
          for (const other of this.models) {
            const ddx = m.lx - other.bx;
            const ddy = m.ly - other.by;
            const dist = Math.hypot(ddx, ddy);
            const minClear = other.rank === 1 ? 44 : 34;
            if (dist < minClear && dist > 0.1) {
              const push = (minClear - dist) * 0.65;
              m.lx += (ddx / dist) * push;
              m.ly += (ddy / dist) * push;
            }
          }
          m.lx = Math.max(92, Math.min(VB_W - 100, m.lx));
          m.ly = Math.max(36, Math.min(VB_H - 28, m.ly));
        }
      }
    }

    renderStaticSVG() {
      if (!this.svg) return;
      const topVal = this.models.length ? this.models[0].val : 0;
      const pTop = beamPoint(topVal);

      // Best Agent capability radius -> Black Hole Event Horizon!
      const agents = this.models.filter(m => m.row.type === 'Agent');
      const bestAgent = agents.length ? agents[0] : null;
      const agentRadius = bestAgent ? Math.max(36, (bestAgent.val / 100) * BEAM_LEN) : 0.15 * BEAM_LEN;
      const agentLabel = bestAgent
        ? `AGENT HORIZON · ${bestAgent.row.model} (${this.metric === 'sr' ? bestAgent.val.toFixed(1) + '%' : bestAgent.val.toFixed(1)})`
        : 'EVENT HORIZON';

      const angleDeg = (Math.atan2(DY, DX) * 180) / Math.PI;
      const midFrontier = beamPoint(Math.min(72, (topVal + 100) * 0.48));
      const remain = Math.max(0, 100 - topVal).toFixed(1);

      // Short subtle stems connecting each ON-BEAM logo to its alternating caption pill
      const stemsSvg = this.models
        .map(m => {
          const stroke = m.rank === 1 ? 'rgba(255,236,184,0.82)' : 'rgba(245,198,118,0.48)';
          const sw = m.rank === 1 ? '1.5' : '1.05';
          return `<line x1="${m.bx.toFixed(1)}" y1="${m.by.toFixed(1)}" x2="${m.lx.toFixed(1)}" y2="${m.ly.toFixed(1)}" stroke="${stroke}" stroke-width="${sw}" />`;
        })
        .join('');

      // Label along top edge of Agent Event Horizon
      const arcLabelX = P0.x + agentRadius * 0.25;
      const arcLabelY = Math.max(54, P0.y - agentRadius - 10);

      this.svg.innerHTML = `
        <defs>
          <linearGradient id="db-beam-solid" x1="${P0.x}" y1="${P0.y}" x2="${P100.x}" y2="${P100.y}" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#9a3412" stop-opacity="0.78" />
            <stop offset="18%" stop-color="#d9671e" stop-opacity="0.92" />
            <stop offset="44%" stop-color="#f7c04a" stop-opacity="0.98" />
            <stop offset="74%" stop-color="#fef08a" stop-opacity="1" />
            <stop offset="100%" stop-color="#ffffff" stop-opacity="1" />
          </linearGradient>
          <linearGradient id="db-beam-glow" x1="${P0.x}" y1="${P0.y}" x2="${P100.x}" y2="${P100.y}" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#9a3412" stop-opacity="0.24" />
            <stop offset="35%" stop-color="#ea580c" stop-opacity="0.48" />
            <stop offset="68%" stop-color="#fbbf24" stop-opacity="0.70" />
            <stop offset="100%" stop-color="#ffffff" stop-opacity="0.95" />
          </linearGradient>
          <linearGradient id="db-horizon-comet" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fffbeb" stop-opacity="1" />
            <stop offset="38%" stop-color="#f59e0b" stop-opacity="0.88" />
            <stop offset="75%" stop-color="#c2410c" stop-opacity="0.28" />
            <stop offset="100%" stop-color="#7c2d12" stop-opacity="0" />
          </linearGradient>
          <filter id="db-soft-blur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" />
          </filter>
          <filter id="db-ring-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.6" />
          </filter>
        </defs>

        <!-- Dynamic Black Hole Event Horizon = Best Agent Capability Radius (Flowing Relativistic Light Ring) -->
        <circle cx="${P0.x}" cy="${P0.y}" r="${agentRadius.toFixed(1)}"
          fill="none" stroke="rgba(245,158,66,0.28)" stroke-width="1.2" />
        <g class="db2d-horizon-spin" style="transform-origin:${P0.x}px ${P0.y}px;">
          <circle cx="${P0.x}" cy="${P0.y}" r="${agentRadius.toFixed(1)}"
            fill="none" stroke="url(#db-horizon-comet)" stroke-width="5.5" stroke-linecap="round"
            pathLength="100" stroke-dasharray="36 64" filter="url(#db-ring-glow)" opacity="0.72" />
          <circle cx="${P0.x}" cy="${P0.y}" r="${agentRadius.toFixed(1)}"
            fill="none" stroke="url(#db-horizon-comet)" stroke-width="2" stroke-linecap="round"
            pathLength="100" stroke-dasharray="34 66" />
        </g>
        <g class="db2d-horizon-spin-slow" style="transform-origin:${P0.x}px ${P0.y}px;">
          <circle cx="${P0.x}" cy="${P0.y}" r="${agentRadius.toFixed(1)}"
            fill="none" stroke="url(#db-horizon-comet)" stroke-width="1.5" stroke-linecap="round"
            pathLength="100" stroke-dasharray="22 78" opacity="0.65" />
        </g>
        <text x="${arcLabelX.toFixed(1)}" y="${arcLabelY.toFixed(1)}"
          fill="rgba(255,212,148,0.9)" font-family="Roboto Mono, monospace" font-size="10" font-weight="700" letter-spacing="0.06em">
          ${agentLabel}
        </text>

        <!-- Continuous Luminous Diagonal Escape Beam with Flowing Light Stream (Black Hole -> Daybreak Sun, zero dashes) -->
        <line x1="${P0.x}" y1="${P0.y}" x2="${P100.x}" y2="${P100.y}"
          stroke="url(#db-beam-glow)" stroke-width="8.5" stroke-linecap="round" filter="url(#db-soft-blur)" />
        <line x1="${P0.x}" y1="${P0.y}" x2="${P100.x}" y2="${P100.y}"
          stroke="url(#db-beam-solid)" stroke-width="2.4" stroke-linecap="round" />
        <line class="db2d-beam-flow" x1="${P0.x}" y1="${P0.y}" x2="${P100.x}" y2="${P100.y}"
          stroke="#fffbeb" stroke-width="3.2" stroke-linecap="round"
          pathLength="100" stroke-dasharray="18 82" filter="url(#db-ring-glow)" opacity="0.82" />

        ${
          topVal < 95
            ? `<text x="${(midFrontier.x + NX * 20).toFixed(1)}" y="${(midFrontier.y + NY * 20).toFixed(1)}"
                 transform="rotate(${angleDeg.toFixed(2)} ${(midFrontier.x + NX * 20).toFixed(1)} ${(midFrontier.y + NY * 20).toFixed(1)})"
                 fill="rgba(255,244,212,0.92)" font-family="Roboto Mono, monospace" font-size="11" font-weight="700" letter-spacing="0.07em" text-anchor="middle">
                 ${remain}% TO DAYBREAK
               </text>`
            : ''
        }

        <!-- Corner Labels -->
        <text x="20" y="26" fill="rgba(250,222,166,0.85)" font-family="Roboto Mono, monospace" font-size="10.5" font-weight="700" letter-spacing="0.08em">
          HUMANOIDDOJO · ESCAPE THE BLACK HOLE
        </text>
        <text x="978" y="88" fill="#fffaf0" stroke="rgba(18,10,2,0.58)" stroke-width="3" paint-order="stroke" font-family="Roboto Mono, monospace" font-size="11.5" font-weight="700" text-anchor="end">
          100% DAYBREAK
        </text>

        <!-- Stems connecting ON-BEAM Logos to Captions -->
        ${stemsSvg}
      `;
    }

    renderPinsAndLabels() {
      if (!this.pinsEl) return;
      this.pinsEl.innerHTML = '';
      this.pinEls.clear();
      this.labelEls.clear();

      // Render lowest rank first so #1 / #2 / #3 logos naturally layer cleanly on top
      const ordered = [...this.models].reverse();
      ordered.forEach(m => {
        const isTop = m.rank === 1;
        const isPodium = m.rank <= 3;
        const scoreStr = this.metric === 'sr' ? `${m.val.toFixed(1)}%` : m.val.toFixed(1);
        const logoInner = m.logo
          ? `<img class="db2d-logo-img" src="${m.logo}" alt="${m.row.model}" />`
          : `<span class="db2d-logo-fallback">${m.row.model.slice(0, 2)}</span>`;

        // 1. Official Logo Medallion centered DIRECTLY ON THE LUMINOUS BEAM (bx, by)
        const pin = document.createElement('button');
        pin.type = 'button';
        pin.className = `db2d-pin rank-${m.rank} ${isTop ? 'is-leader' : isPodium ? 'is-podium' : 'is-trapped'}`;
        pin.dataset.id = m.row.id;
        pin.style.left = `${(m.bx / VB_W) * 100}%`;
        pin.style.top = `${(m.by / VB_H) * 100}%`;
        pin.style.zIndex = String(isTop ? 35 : 30 - m.rank);
        pin.setAttribute('aria-label', `#${m.rank} ${m.row.model} (${scoreStr})`);
        pin.innerHTML = `
          <div class="db2d-medallion">
            ${isPodium ? `<span class="db2d-rank-badge">#${m.rank}</span>` : ''}
            <div class="db2d-logo-ring">${logoInner}</div>
          </div>`;

        // 2. Clean non-overlapping Caption Pill beside the logo at (lx, ly)
        const lbl = document.createElement('button');
        lbl.type = 'button';
        lbl.className = `db2d-caption-btn ${isTop ? 'is-leader' : isPodium ? 'is-podium' : ''}`;
        lbl.dataset.id = m.row.id;
        lbl.style.left = `${(m.lx / VB_W) * 100}%`;
        lbl.style.top = `${(m.ly / VB_H) * 100}%`;
        lbl.style.zIndex = String(isTop ? 36 : 20 - m.rank);
        lbl.innerHTML = `<span class="db2d-name">${m.row.model}</span><span class="db2d-score">${scoreStr}</span>`;

        const onEnter = () => {
          this.setHovered(m.row.id);
          if (this.opts.onHover) {
            this.opts.onHover(m.row, m.rank, (m.bx / VB_W) * 100, (m.by / VB_H) * 100);
          }
        };
        const onLeave = () => {
          this.setHovered(null);
          if (this.opts.onLeave) {
            const top = this.models.length ? this.models[0].val : 0;
            this.opts.onLeave(top);
          }
        };
        const onClick = () => {
          if (this.opts.onClick) this.opts.onClick(m.row);
        };

        [pin, lbl].forEach(el => {
          el.addEventListener('mouseenter', onEnter);
          el.addEventListener('mouseleave', onLeave);
          el.addEventListener('click', onClick);
        });

        this.pinsEl.appendChild(pin);
        this.pinsEl.appendChild(lbl);
        this.pinEls.set(m.row.id, pin);
        this.labelEls.set(m.row.id, lbl);
      });
    }

    setHovered(id) {
      this.hoveredId = id || null;
      this.pinEls.forEach((el, key) => {
        el.classList.toggle('is-hovered', key === this.hoveredId);
        el.classList.toggle('is-dimmed', Boolean(this.hoveredId && key !== this.hoveredId));
      });
      this.labelEls.forEach((el, key) => {
        el.classList.toggle('is-hovered', key === this.hoveredId);
        el.classList.toggle('is-dimmed', Boolean(this.hoveredId && key !== this.hoveredId));
      });
      // Sync highlight back to table rows when hovering directly on the stage
      document.querySelectorAll('#lb-tbody tr[data-row-id]').forEach(tr => {
        tr.classList.toggle('row-stage-hover', Boolean(this.hoveredId && tr.dataset.rowId === this.hoveredId));
      });
    }

    // Called by app.js when hovering any row in the leaderboard table
    setExternalHover(id) {
      this.setHovered(id);
    }

    resetView() {}
    zoomBy() {}
  }

  window.Solar3DStage = StaticDaybreak2DStage;
})();
