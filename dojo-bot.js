/**
 * HumanoidDojo Animated IP Mascot — <dojo-bot>
 * Zero-dependency Web Component (Shadow DOM + SVG + Organic Soft-Glow Physics)
 *
 * Usage:
 *   <script src="/dojo-bot.js"></script>
 *   <dojo-bot size="190"></dojo-bot>
 *   <dojo-bot size="98" floating></dojo-bot>
 */

(function () {
  const EXPRESSIONS = [
    'idle',
    'happy',
    'curious',
    'thinking',
    'excited',
    'surprised',
    'sleepy',
  ];

  const DEFAULT_MESSAGES = [
    'Hi! I am DojoBot 👋',
    'Click me to switch expressions ✨',
    'My eyes follow your cursor 👀',
    'Explore embodied humanoid AI 🤖',
  ];

  const TROPHY_MESSAGES = [
    'Champion Leaderboard! 🏆',
    'Click to celebrate! ✨',
    '56 Tasks · 4 Suites · Open Eval 🚀',
    'Aim for 100% Daybreak! 🌟',
  ];

  let instanceCounter = 0;

  function buildSoftOrbPath(cx, cy, rx, ry, t, squashX, squashY) {
    const n = 8;
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const organic =
        1 +
        Math.sin(a * 2 + t * 1.2) * 0.014 +
        Math.cos(a * 3 - t * 0.9) * 0.011;
      pts.push({
        x: cx + Math.cos(a) * rx * squashX * organic,
        y: cy + Math.sin(a) * ry * squashY * organic,
      });
    }

    let d = '';
    for (let i = 0; i < n; i++) {
      const curr = pts[i];
      const next = pts[(i + 1) % n];
      const midX = (curr.x + next.x) / 2;
      const midY = (curr.y + next.y) / 2;
      if (i === 0) {
        const prev = pts[n - 1];
        d += `M ${((prev.x + curr.x) / 2).toFixed(2)} ${((prev.y + curr.y) / 2).toFixed(2)} `;
      }
      d += `Q ${curr.x.toFixed(2)} ${curr.y.toFixed(2)} ${midX.toFixed(2)} ${midY.toFixed(2)} `;
    }
    return d + 'Z';
  }

  class DojoBot extends HTMLElement {
    static get observedAttributes() {
      return [
        'size',
        'expression',
        'greeting',
        'interactive',
        'track-mouse',
        'bubble',
        'floating',
        'trophy',
      ];
    }

    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._uid = `db-${++instanceCounter}`;

      this._size = 190;
      this._expression = 'idle';
      this._interactive = true;
      this._trackMouse = true;
      this._showBubble = true;
      this._messages = DEFAULT_MESSAGES;
      this._isTrophy = false;
      this._trophyBoost = 0;
      this._confetti = [];
      this._msgIndex = 0;

      this._rafId = null;
      this._time = Math.random() * 10;
      this._mouseX = 0;
      this._mouseY = 0;
      this._lookX = 0;
      this._lookY = 0;
      this._bounce = 0;
      this._bounceVel = 0;
      this._squash = 0;
      this._squashVel = 0;
      this._blinkProgress = 0;
      this._nextBlinkTime = 2.0 + Math.random() * 2.4;
      this._dotMorphTimer = 0;
      this._nextDotMorph = 3.8 + Math.random() * 3.0;
      this._isHovered = false;
      this._bubbleTimeout = null;
      this._autoRevertTimeout = null;

      this._onPointerMove = this._handlePointerMove.bind(this);
      this._onPointerLeave = this._handlePointerLeave.bind(this);
    }

    connectedCallback() {
      this._syncAttributes();
      this._render();
      this._bindEvents();
      this._startLoop();

      const greeting = this.getAttribute('greeting');
      if (greeting && this._showBubble) {
        setTimeout(() => this.say(greeting, 3400), 450);
      }
    }

    disconnectedCallback() {
      if (this._rafId) cancelAnimationFrame(this._rafId);
      window.removeEventListener('pointermove', this._onPointerMove);
      document.removeEventListener('mouseleave', this._onPointerLeave);
      clearTimeout(this._bubbleTimeout);
      clearTimeout(this._autoRevertTimeout);
    }

    attributeChangedCallback(name, oldVal, newVal) {
      if (oldVal === newVal) return;
      this._syncAttributes();
      if (this.shadowRoot && this.shadowRoot.firstChild) {
        if (name === 'size' || name === 'floating' || name === 'trophy') {
          this._render();
          this._bindEvents();
        } else if (name === 'expression') {
          this._applyExpressionDOM();
        }
      }
    }

    _syncAttributes() {
      this._size = Math.max(64, parseInt(this.getAttribute('size') || '190', 10) || 190);
      const expr = this.getAttribute('expression');
      if (expr && EXPRESSIONS.includes(expr)) {
        this._expression = expr;
      }
      this._isTrophy = this.hasAttribute('trophy') && this.getAttribute('trophy') !== 'false';
      if (this._isTrophy && !this.getAttribute('expression')) {
        this._expression = 'happy';
      }
      if (this._isTrophy && this._messages === DEFAULT_MESSAGES) {
        this._messages = [...TROPHY_MESSAGES];
      }
      this._interactive = this.getAttribute('interactive') !== 'false';
      this._trackMouse = this.getAttribute('track-mouse') !== 'false';
      this._showBubble = this.getAttribute('bubble') !== 'false';
    }

    // Public API
    setExpression(expr, durationMs = 0) {
      if (!EXPRESSIONS.includes(expr)) return;
      this._expression = expr;
      clearTimeout(this._autoRevertTimeout);
      this._applyExpressionDOM();
      if (expr === 'happy' || expr === 'excited' || expr === 'surprised') {
        this.hop(1);
      }
      if (durationMs > 0) {
        this._autoRevertTimeout = setTimeout(() => {
          this._expression = this._isTrophy ? 'happy' : 'idle';
          this._applyExpressionDOM();
        }, durationMs);
      }
    }

    hop(strength = 1) {
      this._bounceVel = -11.5 * strength;
      this._squashVel = 2.8 * strength;
    }

    _spawnConfetti() {
      const colors = ['#FBBF24', '#FDE68A', '#42E0A6', '#38BDF8', '#F59E0B', '#A78BFA'];
      const layer = this.shadowRoot && this.shadowRoot.querySelector('.db-confetti-layer');
      if (!layer) return;
      for (let i = 0; i < 14; i++) {
        const ang = (-Math.PI * 0.92) + (i / 13) * (Math.PI * 0.95) + (Math.random() - 0.5) * 0.25;
        const spd = 68 + Math.random() * 68;
        const el = document.createElementNS('http://www.w3.org/2000/svg', i % 2 === 0 ? 'rect' : 'circle');
        const col = colors[i % colors.length];
        el.setAttribute('fill', col);
        if (i % 2 === 0) {
          el.setAttribute('width', '5.5');
          el.setAttribute('height', '3.5');
          el.setAttribute('rx', '1.2');
        } else {
          el.setAttribute('r', '2.6');
        }
        layer.appendChild(el);
        this._confetti.push({
          el,
          x: 184,
          y: 62,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 22,
          rot: Math.random() * 360,
          vrot: (Math.random() - 0.5) * 520,
          life: 0,
          maxLife: 0.75 + Math.random() * 0.35,
        });
      }
    }

    say(text, durationMs = 3200) {
      if (!this._showBubble) return;
      const bubble = this.shadowRoot.querySelector('.db-bubble');
      if (!bubble) return;
      bubble.textContent = text;
      bubble.classList.add('visible');
      clearTimeout(this._bubbleTimeout);
      this._bubbleTimeout = setTimeout(() => {
        bubble.classList.remove('visible');
      }, durationMs);
    }

    setMessages(arr) {
      if (Array.isArray(arr) && arr.length) {
        this._messages = arr;
        this._msgIndex = 0;
      }
    }

    _handlePointerMove(e) {
      if (!this._trackMouse) return;
      const rect = this.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / Math.max(240, window.innerWidth * 0.34);
      const dy = (e.clientY - cy) / Math.max(200, window.innerHeight * 0.34);
      this._mouseX = Math.max(-1, Math.min(1, dx));
      this._mouseY = Math.max(-1, Math.min(1, dy));
    }

    _handlePointerLeave() {
      this._mouseX = 0;
      this._mouseY = 0;
    }

    _bindEvents() {
      window.removeEventListener('pointermove', this._onPointerMove);
      document.removeEventListener('mouseleave', this._onPointerLeave);
      window.addEventListener('pointermove', this._onPointerMove, { passive: true });
      document.addEventListener('mouseleave', this._onPointerLeave);

      const stage = this.shadowRoot.querySelector('.db-stage');
      if (!stage) return;

      stage.addEventListener('pointerenter', () => {
        this._isHovered = true;
        if (this._interactive) {
          this._squashVel += 1.4;
        }
      });

      stage.addEventListener('pointerleave', () => {
        this._isHovered = false;
      });

      stage.addEventListener('click', () => {
        if (!this._interactive) return;
        const clickReactions = this._isTrophy
          ? ['excited', 'happy', 'excited', 'surprised']
          : ['happy', 'excited', 'curious', 'surprised'];
        const next = clickReactions[this._msgIndex % clickReactions.length];
        this.setExpression(next, this._isTrophy ? 2800 : 2400);
        this.hop(this._isTrophy ? 1.25 : 1.1);
        if (this._isTrophy) {
          this._trophyBoost = 1.0;
          this._spawnConfetti();
        }
        if (this._showBubble) {
          this.say(this._messages[this._msgIndex % this._messages.length], 2800);
        }
        this._msgIndex++;
        this.dispatchEvent(
          new CustomEvent('bot-click', {
            detail: { expression: next },
            bubbles: true,
            composed: true,
          })
        );
      });
    }

    _render() {
      const uid = this._uid;
      const size = this._size;
      const isFloating = this.hasAttribute('floating');
      const initialPath = buildSoftOrbPath(110, 97, 56, 54, 0, 1, 1);

      this.shadowRoot.innerHTML = `
        <style>
          :host {
            display: inline-block;
            position: relative;
            user-select: none;
            -webkit-tap-highlight-color: transparent;
            ${
              isFloating
                ? `
              position: fixed;
              right: 26px;
              bottom: 24px;
              z-index: 95;
            `
                : ''
            }
          }

          .db-wrap {
            position: relative;
            display: inline-flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
          }

          .db-bubble {
            position: absolute;
            bottom: calc(100% - 8px);
            ${isFloating ? 'right: 0; left: auto; transform: translateY(8px) scale(0.94);' : 'left: 50%; transform: translateX(-50%) translateY(8px) scale(0.94);'}
            background: rgba(255, 255, 255, 0.96);
            color: #0F172A;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
            font-size: 13px;
            font-weight: 500;
            line-height: 1.4;
            padding: 8px 14px;
            border-radius: 999px;
            border: 1px solid rgba(15, 23, 42, 0.08);
            box-shadow: 0 10px 28px -6px rgba(15, 23, 42, 0.12), 0 2px 6px rgba(15, 23, 42, 0.04);
            white-space: nowrap;
            pointer-events: none;
            opacity: 0;
            transition: opacity 0.28s cubic-bezier(0.22, 1, 0.36, 1),
                        transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
            backdrop-filter: blur(10px);
            z-index: 12;
          }

          .db-bubble::after {
            content: '';
            position: absolute;
            top: 100%;
            ${isFloating ? 'right: 38px; left: auto;' : 'left: 50%; transform: translateX(-50%);'}
            border: 6px solid transparent;
            border-top-color: rgba(255, 255, 255, 0.96);
          }

          .db-bubble.visible {
            opacity: 1;
            ${isFloating ? 'transform: translateY(0) scale(1);' : 'transform: translateX(-50%) translateY(0) scale(1);'}
          }

          .db-stage {
            width: ${size}px;
            height: ${size}px;
            cursor: ${this._interactive ? 'pointer' : 'default'};
          }

          svg {
            width: 100%;
            height: 100%;
            overflow: visible;
            display: block;
          }

          .db-expr {
            opacity: 0;
            transition: opacity 0.16s ease;
          }

          .db-expr.active {
            opacity: 1;
          }

          .db-zzz,
          .db-sparkle {
            opacity: 0;
            transition: opacity 0.25s ease;
          }

          .db-zzz.active,
          .db-sparkle.active {
            opacity: 1;
          }

          @keyframes zzzFloat {
            0% { transform: translate(0, 0) scale(0.8); opacity: 0; }
            25% { opacity: 0.85; }
            100% { transform: translate(12px, -22px) scale(1.15); opacity: 0; }
          }

          .db-zzz.active .z1 { animation: zzzFloat 2.4s ease-out infinite; }
          .db-zzz.active .z2 { animation: zzzFloat 2.4s ease-out 0.8s infinite; }

          @keyframes sparkleFloat {
            0%, 100% { transform: translateY(0) scale(0.9); opacity: 0.78; }
            50% { transform: translateY(-4px) scale(1.14); opacity: 1; }
          }

          .db-sparkle.active .sp1 { animation: sparkleFloat 1.5s ease-in-out infinite; }
          .db-sparkle.active .sp2 { animation: sparkleFloat 1.5s ease-in-out 0.45s infinite; }

          @keyframes thinkingSweep {
            0% { transform: translateX(-14px); opacity: 0.4; }
            50% { transform: translateX(14px); opacity: 1; }
            100% { transform: translateX(-14px); opacity: 0.4; }
          }

          .db-think-dot {
            animation: thinkingSweep 1.3s ease-in-out infinite;
          }
          @keyframes trophySheen {
            0%, 34% { transform: translateX(-52px) skewX(-20deg); opacity: 0; }
            50% { opacity: 0.95; }
            72%, 100% { transform: translateX(62px) skewX(-20deg); opacity: 0; }
          }
          .db-trophy-sheen {
            animation: trophySheen 3.0s ease-in-out infinite;
          }
        </style>

        <div class="db-wrap">
          <div class="db-bubble" role="status" aria-live="polite"></div>
          <div class="db-stage">
            <svg viewBox="${this._isTrophy ? '0 0 256 224' : '0 0 220 220'}" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="${uid}-dojo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#42E0A6" />
                  <stop offset="52%" stop-color="#2BB5E8" />
                  <stop offset="100%" stop-color="#2563EB" />
                </linearGradient>

                <radialGradient id="${uid}-soft-ink" cx="44%" cy="38%" r="64%">
                  <stop offset="0%" stop-color="#252932" />
                  <stop offset="58%" stop-color="#171A21" />
                  <stop offset="100%" stop-color="#111319" />
                </radialGradient>

                <filter id="${uid}-outer-aura" x="-45%" y="-45%" width="190%" height="190%">
                  <feGaussianBlur stdDeviation="11" />
                </filter>

                <filter id="${uid}-soft-edge" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="1.6" />
                </filter>

                <filter id="${uid}-visor-bloom" x="-25%" y="-25%" width="150%" height="150%">
                  <feGaussianBlur stdDeviation="2.4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                <linearGradient id="${uid}-trophy-gold" x1="12%" y1="0%" x2="88%" y2="100%">
                  <stop offset="0%" stop-color="#FFF7C2" />
                  <stop offset="32%" stop-color="#FCD34D" />
                  <stop offset="68%" stop-color="#F59E0B" />
                  <stop offset="100%" stop-color="#B45309" />
                </linearGradient>
                <linearGradient id="${uid}-trophy-dark" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#F59E0B" />
                  <stop offset="100%" stop-color="#92400E" />
                </linearGradient>
                <linearGradient id="${uid}-trophy-sheen" x1="0%" y1="0%" x2="100%" y2="25%">
                  <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0" />
                  <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.85" />
                  <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0" />
                </linearGradient>
                <radialGradient id="${uid}-trophy-halo" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#FDE68A" stop-opacity="0.65" />
                  <stop offset="62%" stop-color="#F59E0B" stop-opacity="0.18" />
                  <stop offset="100%" stop-color="#F59E0B" stop-opacity="0" />
                </radialGradient>
                <clipPath id="${uid}-cup-clip">
                  <path d="M 164 38 H 210 V 58 C 210 75 199 87 187 89 C 175 87 164 75 164 58 Z" />
                </clipPath>
              </defs>

              ${this.hasAttribute('no-shadow') ? '' : `<ellipse
                class="db-floor-shadow"
                cx="110"
                cy="184"
                rx="48"
                ry="11"
                fill="#E2E8F0"
                opacity="0.88"
              />`}

              <g class="db-float-root">
                <g class="db-head-group">
                  <path
                    class="db-orb-aura"
                    d="${initialPath}"
                    fill="#1E2430"
                    opacity="0.36"
                    filter="url(#${uid}-outer-aura)"
                  />

                  <path
                    class="db-orb-body"
                    d="${initialPath}"
                    fill="url(#${uid}-soft-ink)"
                    filter="url(#${uid}-soft-edge)"
                  />

                  <g class="db-visor-group">
                    <rect
                      x="67"
                      y="75"
                      width="86"
                      height="44"
                      rx="22"
                      ry="22"
                      fill="#FFFFFF"
                      filter="url(#${uid}-visor-bloom)"
                    />

                    <g class="db-eyes-group">
                      <g class="db-expr db-expr-idle active">
                        <rect class="db-eye-l" x="88.5" y="85.5" width="12" height="23" rx="6" ry="6" fill="#12151C" />
                        <rect class="db-eye-r" x="119.5" y="85.5" width="12" height="23" rx="6" ry="6" fill="#12151C" />
                      </g>

                      <g class="db-expr db-expr-happy">
                        <path d="M 85 100 Q 94.5 85 104 100" fill="none" stroke="#12151C" stroke-width="5" stroke-linecap="round" />
                        <path d="M 116 100 Q 125.5 85 135 100" fill="none" stroke="#12151C" stroke-width="5" stroke-linecap="round" />
                        <ellipse cx="81" cy="107" rx="5.5" ry="2.8" fill="#38D39F" opacity="0.62" />
                        <ellipse cx="139" cy="107" rx="5.5" ry="2.8" fill="#38D39F" opacity="0.62" />
                      </g>

                      <g class="db-expr db-expr-curious">
                        <rect x="88" y="84" width="13" height="25" rx="6.5" fill="#12151C" />
                        <circle cx="126" cy="97" r="6.2" fill="#12151C" />
                      </g>

                      <g class="db-expr db-expr-thinking">
                        <circle cx="95" cy="91" r="5.5" fill="#12151C" />
                        <circle cx="127" cy="91" r="5.5" fill="#12151C" />
                        <rect class="db-think-dot" x="101" y="106" width="18" height="4" rx="2" fill="url(#${uid}-dojo-grad)" />
                      </g>

                      <g class="db-expr db-expr-excited">
                        <path d="M 94.5 84 L 97.4 92.6 L 106 95.5 L 97.4 98.4 L 94.5 107 L 91.6 98.4 L 83 95.5 L 91.6 92.6 Z" fill="url(#${uid}-dojo-grad)" />
                        <path d="M 125.5 84 L 128.4 92.6 L 137 95.5 L 128.4 98.4 L 125.5 107 L 122.6 98.4 L 114 95.5 L 122.6 92.6 Z" fill="url(#${uid}-dojo-grad)" />
                      </g>

                      <g class="db-expr db-expr-surprised">
                        <circle cx="94" cy="97" r="9.5" fill="#12151C" />
                        <circle cx="126" cy="97" r="9.5" fill="#12151C" />
                        <circle cx="91.5" cy="94" r="2.6" fill="#FFFFFF" opacity="0.92" />
                        <circle cx="123.5" cy="94" r="2.6" fill="#FFFFFF" opacity="0.92" />
                      </g>

                      <g class="db-expr db-expr-sleepy">
                        <path d="M 85 98 Q 94.5 104 104 98" fill="none" stroke="#12151C" stroke-width="4.5" stroke-linecap="round" opacity="0.86" />
                        <path d="M 116 98 Q 125.5 104 135 98" fill="none" stroke="#12151C" stroke-width="4.5" stroke-linecap="round" opacity="0.86" />
                      </g>
                    </g>
                  </g>

                  <g class="db-zzz">
                    <text class="z1" x="160" y="62" font-family="system-ui, sans-serif" font-weight="700" font-size="14" fill="#64748B">z</text>
                    <text class="z2" x="171" y="48" font-family="system-ui, sans-serif" font-weight="700" font-size="18" fill="#2563EB">Z</text>
                  </g>

                  <g class="db-sparkle">
                    <path class="sp1" d="M ${this._isTrophy ? 228 : 180} ${this._isTrophy ? 24 : 38} l 2.2 7.8 l 7.8 2.2 l -7.8 2.2 l -2.2 7.8 l -2.2 -7.8 l -7.8 -2.2 l 7.8 -2.2 Z" fill="${this._isTrophy ? '#FBBF24' : `url(#${uid}-dojo-grad)`}" />
                    <path class="sp2" d="M 36 52 L 37.6 57.4 L 43 59 L 37.6 60.6 L 36 66 L 34.4 60.6 L 29 59 L 34.4 57.4 Z" fill="#42E0A6" />
                  </g>
                </g>

                ${this._isTrophy ? `
                <!-- Left cheering magnetic paw -->
                <g class="db-paw-left">
                  <ellipse cx="44" cy="96" rx="10" ry="8" transform="rotate(-24 44 96)" fill="url(#${uid}-soft-ink)" />
                  <ellipse cx="42" cy="93.5" rx="3.8" ry="1.8" transform="rotate(-24 42 93.5)" fill="#FFFFFF" opacity="0.24" />
                </g>

                <!-- Hoisted Golden Championship Trophy + Right Magnetic Paw -->
                <g class="db-trophy-group">
                  <circle class="db-trophy-halo" cx="187" cy="66" r="44" fill="url(#${uid}-trophy-halo)" />
                  <path d="M 165 45 C 151 45 150 67 166 71" fill="none" stroke="url(#${uid}-trophy-dark)" stroke-width="5" stroke-linecap="round" />
                  <path d="M 209 45 C 223 45 224 67 208 71" fill="none" stroke="url(#${uid}-trophy-dark)" stroke-width="5" stroke-linecap="round" />
                  <rect x="182.5" y="87" width="9" height="16" rx="3" fill="url(#${uid}-trophy-dark)" />
                  <ellipse cx="187" cy="89" rx="9.5" ry="3.2" fill="#FDE68A" />
                  <path d="M 173 103 H 201 L 204 109 H 170 Z" fill="url(#${uid}-trophy-gold)" />
                  <rect x="167" y="108" width="40" height="10.5" rx="3.2" fill="#151922" stroke="#FDE68A" stroke-opacity="0.35" stroke-width="0.8" />
                  <rect x="176.5" y="111.5" width="21" height="3.6" rx="1.5" fill="url(#${uid}-trophy-gold)" />
                  <path d="M 164 38 H 210 V 58 C 210 75 199 87 187 89 C 175 87 164 75 164 58 Z" fill="url(#${uid}-trophy-gold)" />
                  <path d="M 170 43 V 57 C 170 69 175.5 77.5 182 82.5" fill="none" stroke="#FFFBEB" stroke-width="3" stroke-linecap="round" opacity="0.8" />
                  <rect x="161.5" y="34.5" width="51" height="5.8" rx="2.9" fill="#FEF08A" stroke="#F59E0B" stroke-width="0.9" />
                  <path d="M 187 48.5 L 189.7 55.2 L 197 55.8 L 191.4 60.5 L 193.1 67.6 L 187 63.8 L 180.9 67.6 L 182.6 60.5 L 177 55.8 L 184.3 55.2 Z" fill="#FFFBEB" />
                  <g clip-path="url(#${uid}-cup-clip)">
                    <rect class="db-trophy-sheen" x="160" y="32" width="19" height="62" fill="url(#${uid}-trophy-sheen)" />
                  </g>
                  <ellipse cx="163" cy="109" rx="10.5" ry="8.2" transform="rotate(-16 163 109)" fill="url(#${uid}-soft-ink)" />
                  <ellipse cx="161" cy="106.5" rx="4" ry="1.9" transform="rotate(-16 161 106.5)" fill="#FFFFFF" opacity="0.26" />
                </g>
                <g class="db-confetti-layer"></g>
                ` : ''}
              </g>
            </svg>
          </div>
        </div>
      `;

      this._cacheRefs();
      this._applyExpressionDOM();
    }

    _cacheRefs() {
      const sr = this.shadowRoot;
      this._elFloatRoot = sr.querySelector('.db-float-root');
      this._elFloorShadow = sr.querySelector('.db-floor-shadow');
      this._elHeadGroup = sr.querySelector('.db-head-group');
      this._elOrbAura = sr.querySelector('.db-orb-aura');
      this._elOrbBody = sr.querySelector('.db-orb-body');
      this._elVisorGroup = sr.querySelector('.db-visor-group');
      this._elEyesGroup = sr.querySelector('.db-eyes-group');
      this._elEyeL = sr.querySelector('.db-eye-l');
      this._elEyeR = sr.querySelector('.db-eye-r');
      this._elZzz = sr.querySelector('.db-zzz');
      this._elSparkle = sr.querySelector('.db-sparkle');
      this._elTrophyGroup = sr.querySelector('.db-trophy-group');
      this._elPawLeft = sr.querySelector('.db-paw-left');
    }

    _applyExpressionDOM() {
      const sr = this.shadowRoot;
      if (!sr) return;
      sr.querySelectorAll('.db-expr').forEach((el) => el.classList.remove('active'));
      const active = sr.querySelector(`.db-expr-${this._expression}`);
      if (active) active.classList.add('active');

      if (this._elZzz) {
        this._elZzz.classList.toggle('active', this._expression === 'sleepy');
      }
      if (this._elSparkle) {
        this._elSparkle.classList.toggle(
          'active',
          this._isTrophy || this._expression === 'excited' || this._expression === 'happy'
        );
      }
    }

    _startLoop() {
      this._lastTs = performance.now();
      const step = (ts) => {
        const dt = Math.min(0.05, (ts - this._lastTs) / 1000);
        this._lastTs = ts;
        this._loop(dt);
        this._rafId = requestAnimationFrame(step);
      };
      this._rafId = requestAnimationFrame(step);
    }

    _loop(dt) {
      this._time += dt;

      const targetX = this._expression === 'sleepy' ? 0 : this._mouseX;
      const targetY = this._expression === 'sleepy' ? 0.25 : this._mouseY;
      const lerpFactor = 1 - Math.exp(-8.5 * dt);
      this._lookX += (targetX - this._lookX) * lerpFactor;
      this._lookY += (targetY - this._lookY) * lerpFactor;

      const force = -170 * this._bounce - 12.5 * this._bounceVel;
      this._bounceVel += force * dt;
      this._bounce += this._bounceVel * dt;

      const sqForce = -135 * this._squash - 10 * this._squashVel;
      this._squashVel += sqForce * dt;
      this._squash += this._squashVel * dt;

      const floatSpeed = this._expression === 'sleepy' ? 1.25 : 2.05;
      const floatAmp = this._expression === 'sleepy' ? 3.5 : 6.0;
      const floatY = Math.sin(this._time * floatSpeed) * floatAmp + this._bounce;

      if (this._elFloatRoot) {
        this._elFloatRoot.setAttribute('transform', `translate(0, ${floatY.toFixed(2)})`);
      }

      if (this._elFloorShadow) {
        const heightNorm = Math.max(-1, Math.min(1, -floatY / 14));
        const rx = 48 * (1 - heightNorm * 0.14);
        const op = Math.max(0.55, Math.min(0.95, 0.85 - heightNorm * 0.18));
        this._elFloorShadow.setAttribute('rx', rx.toFixed(2));
        this._elFloorShadow.setAttribute('opacity', op.toFixed(2));
      }

      const breath = Math.sin(this._time * 2.1) * 0.015;
      const sx = 1 + this._squash * 0.13 + breath;
      const sy = 1 - this._squash * 0.13 - breath * 0.6;
      const orbPath = buildSoftOrbPath(110, 97, 56, 54, this._time, sx, sy);

      if (this._elOrbBody && this._elOrbAura) {
        this._elOrbBody.setAttribute('d', orbPath);
        this._elOrbAura.setAttribute('d', orbPath);
        const hoverBoost = this._isHovered ? 0.14 : 0;
        const auraOp = 0.36 + hoverBoost + Math.sin(this._time * 2.1) * 0.05;
        this._elOrbAura.setAttribute('opacity', auraOp.toFixed(2));
      }

      const curiousTilt = this._expression === 'curious' ? -9 : 0;
      const headRot = this._lookX * 6.5 + curiousTilt + Math.sin(this._time * 1.0) * 1.4;
      const headTx = this._lookX * 4.5;
      const headTy = this._lookY * 3.0;

      if (this._elHeadGroup) {
        this._elHeadGroup.setAttribute(
          'transform',
          `translate(${headTx.toFixed(2)}, ${headTy.toFixed(2)}) rotate(${headRot.toFixed(2)} 110 97)`
        );
      }

      if (this._elVisorGroup) {
        this._elVisorGroup.setAttribute(
          'transform',
          `translate(${(this._lookX * 7.0).toFixed(2)}, ${(this._lookY * 5.0).toFixed(2)})`
        );
      }

      if (this._elEyesGroup) {
        this._elEyesGroup.setAttribute(
          'transform',
          `translate(${(this._lookX * 5.4).toFixed(2)}, ${(this._lookY * 4.0).toFixed(2)})`
        );
      }

      if (this._expression === 'idle' && this._elEyeL && this._elEyeR) {
        this._nextBlinkTime -= dt;
        if (this._nextBlinkTime <= 0) {
          this._blinkProgress = 1;
          this._nextBlinkTime = 2.6 + Math.random() * 3.2;
        }
        if (this._blinkProgress > 0) {
          this._blinkProgress = Math.max(0, this._blinkProgress - dt * 7.5);
        }

        this._nextDotMorph -= dt;
        if (this._nextDotMorph <= 0) {
          this._dotMorphTimer = 1.15;
          this._nextDotMorph = 4.2 + Math.random() * 3.5;
        }
        if (this._dotMorphTimer > 0) {
          this._dotMorphTimer = Math.max(0, this._dotMorphTimer - dt);
        }

        const isDot = this._dotMorphTimer > 0;
        const baseH = isDot ? 12 : 23;
        const blinkCurve = Math.sin(this._blinkProgress * Math.PI);
        const eyeH = Math.max(2.6, baseH * (1 - blinkCurve * 0.9));
        const eyeY = 97 - eyeH / 2;

        this._elEyeL.setAttribute('height', eyeH.toFixed(2));
        this._elEyeL.setAttribute('y', eyeY.toFixed(2));
        this._elEyeR.setAttribute('height', eyeH.toFixed(2));
        this._elEyeR.setAttribute('y', eyeY.toFixed(2));
      }

      if (this._isTrophy && this._elTrophyGroup) {
        this._trophyBoost = Math.max(0, this._trophyBoost - dt * 1.9);
        const hoverLift = this._isHovered ? -5.5 : 0;
        const boostLift = -Math.sin(this._trophyBoost * Math.PI) * 12;
        const ty = Math.sin(this._time * 2.35 - 0.5) * 4.2 + hoverLift + boostLift;
        const trot = Math.sin(this._time * 2.35 - 0.2) * 3.2 + (this._isHovered ? 4.0 : 0);
        this._elTrophyGroup.setAttribute(
          'transform',
          `translate(${(this._lookX * 2.6).toFixed(2)}, ${ty.toFixed(2)}) rotate(${trot.toFixed(2)} 187 78)`
        );
        if (this._elPawLeft) {
          const py = Math.sin(this._time * 2.35 + 0.4) * 3.2 + hoverLift * 0.6;
          this._elPawLeft.setAttribute('transform', `translate(0, ${py.toFixed(2)})`);
        }
      }

      if (this._confetti.length) {
        for (let i = this._confetti.length - 1; i >= 0; i--) {
          const p = this._confetti[i];
          p.life += dt;
          if (p.life >= p.maxLife) {
            p.el.remove();
            this._confetti.splice(i, 1);
            continue;
          }
          p.vy += 210 * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.rot += p.vrot * dt;
          const op = Math.max(0, 1 - Math.pow(p.life / p.maxLife, 1.6));
          if (p.el.tagName === 'circle') {
            p.el.setAttribute('cx', p.x.toFixed(1));
            p.el.setAttribute('cy', p.y.toFixed(1));
          } else {
            p.el.setAttribute('x', p.x.toFixed(1));
            p.el.setAttribute('y', p.y.toFixed(1));
            p.el.setAttribute('transform', `rotate(${p.rot.toFixed(1)} ${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
          }
          p.el.setAttribute('opacity', op.toFixed(2));
        }
      }
    }
  }

  if (!customElements.get('dojo-bot')) {
    customElements.define('dojo-bot', DojoBot);
  }

  window.DojoBot = DojoBot;
})();
