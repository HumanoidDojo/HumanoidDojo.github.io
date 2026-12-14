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
    'Hi! I am HumanoidDojo 👋',
    'Click me to switch expressions ✨',
    'Move your cursor and my eyes will follow 👀',
    'Explore humanoid loco-manipulation with us 🤖',
  ];

  let instanceCounter = 0;

  // 0 → 1 → 0 with separately timed closing, hold and release.
  function pulse(age, close, hold, release) {
    const t = Math.max(0, Math.min(1, age / close, 1 - (age - close - hold) / release));
    return t * t * (3 - 2 * t);
  }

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
      this._messages = [...DEFAULT_MESSAGES];
      this._msgIndex = 0;

      this._rafId = null;
      this._time = Math.random() * 10;
      this._mouseX = 0;
      this._mouseY = 0;
      this._gazeX = 0;
      this._gazeY = 0;
      this._tilt = 0;
      this._lookX = 0;
      this._lookY = 0;
      this._bounce = 0;
      this._bounceVel = 0;
      this._squash = 0;
      this._squashVel = 0;
      this._blinkAt = this._time + 1.2 + Math.random() * 1.8;
      this._blinkStart = -10;
      this._blinkSpeed = 1;
      this._secondBlink = false;
      this._winkStart = -10;
      this._glanceAt = this._time + 2.6 + Math.random() * 2;
      this._glanceStart = -10;
      this._glanceX = 0;
      this._glanceY = 0;
      this._motion = window.matchMedia('(prefers-reduced-motion: reduce)');
      this._onMotionChange = this._syncMotion.bind(this);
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
      this._motion.addEventListener('change', this._onMotionChange);
      this._syncMotion();

      const greeting = this.getAttribute('greeting');
      if (greeting && this._showBubble) {
        this._greetingTimeout = setTimeout(() => this.say(greeting, 3400), 450);
      }
    }

    disconnectedCallback() {
      if (this._rafId) cancelAnimationFrame(this._rafId);
      this._motion.removeEventListener('change', this._onMotionChange);
      this._events.abort();
      this._handlePointerLeave();
      clearTimeout(this._greetingTimeout);
      if (this._autoRevertTimeout) this._expression = 'idle';
      clearTimeout(this._bubbleTimeout);
      clearTimeout(this._autoRevertTimeout);
    }

    attributeChangedCallback(name, oldVal, newVal) {
      if (oldVal === newVal) return;
      this._syncAttributes();
      if (this.isConnected && this.shadowRoot.firstChild) {
        if (name === 'size' || name === 'floating' || name === 'interactive') {
          this._handlePointerLeave();
          this._render();
          this._bindEvents();
        } else if (name === 'expression') {
          clearTimeout(this._autoRevertTimeout);
          if (!newVal) this._expression = 'idle';
          this._applyExpressionDOM();
        } else if (name === 'track-mouse' && !this._trackMouse) {
          this._handlePointerLeave();
        }
      }
    }

    _syncAttributes() {
      this._size = Math.max(64, parseInt(this.getAttribute('size') || '190', 10) || 190);
      const expr = this.getAttribute('expression');
      if (expr && EXPRESSIONS.includes(expr)) {
        this._expression = expr;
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
        this.hop(expr === 'excited' ? 1.18 : 1);
      }
      if (durationMs > 0) {
        this._autoRevertTimeout = setTimeout(() => {
          this._expression = 'idle';
          this._applyExpressionDOM();
        }, durationMs);
      }
    }

    hop(strength = 1) {
      if (this._motion.matches) return;
      this._bounceVel = -180 * strength;
      this._squashVel = 6 * strength;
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
      if (!this._trackMouse || this._motion.matches || e.pointerType === 'touch') return;
      const rect = this.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dx = e.clientX - rect.left - rect.width / 2;
      const dy = e.clientY - rect.top - rect.height * 0.44;
      this._mouseX = dx / (Math.abs(dx) + 120);
      this._mouseY = dy / (Math.abs(dy) + 95);
      this._glanceStart = -10;
      this._glanceAt = Math.max(this._glanceAt, this._time + 1.6);
    }

    _handlePointerLeave() {
      this._isHovered = false;
      this._mouseX = 0;
      this._mouseY = 0;
      this._glanceStart = -10;
      this._winkStart = -10;
    }

    _bindEvents() {
      this._events?.abort();
      this._events = new AbortController();
      const { signal } = this._events;
      window.addEventListener('pointermove', this._onPointerMove, { passive: true, signal });
      document.addEventListener('mouseleave', this._onPointerLeave, { signal });
      window.addEventListener('blur', this._onPointerLeave, { signal });

      const stage = this.shadowRoot.querySelector('.db-stage');
      stage.addEventListener('pointerenter', event => {
        if (!this._interactive || this._motion.matches || event.pointerType === 'touch') return;
        this._isHovered = true;
        if (this._expression !== 'idle' || this._time - this._winkStart < 1.3) return;
        this._winkStart = this._time + 0.12;
        this._secondBlink = false;
        this._blinkAt = this._time + 2 + Math.random() * 1.5;
      });
      stage.addEventListener('pointerleave', () => {
        this._isHovered = false;
        // A quick pass over the transparent margin shouldn't trigger a wink.
        if (this._time < this._winkStart) this._winkStart = -10;
      });
      stage.addEventListener('pointercancel', this._onPointerLeave);

      stage.addEventListener('click', () => {
        if (!this._interactive) return;
        const clickReactions = ['happy', 'excited', 'curious', 'surprised'];
        const next = clickReactions[this._msgIndex % clickReactions.length];
        this.setExpression(next, 1800);
        if (next === 'curious') this.hop(0.7);
        if (this._showBubble) {
          this.say(this._messages[this._msgIndex % this._messages.length], 2200);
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
            ${isFloating
              ? 'top: 44%; right: 94%; transform: translate(6px,-50%) scale(.96);'
              : 'bottom: calc(100% - 8px); left: 50%; transform: translate(-50%,8px) scale(.96);'}
            background: rgba(255, 255, 255, 0.96);
            color: #0F172A;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
            font-size: 13px;
            font-weight: 500;
            line-height: 1.4;
            padding: 8px 14px;
            border-radius: 16px;
            border: 1px solid rgba(15, 23, 42, 0.08);
            box-shadow: 0 10px 28px -6px rgba(15, 23, 42, 0.12), 0 2px 6px rgba(15, 23, 42, 0.04);
            width: max-content;
            max-width: min(270px, calc(100vw - 145px));
            text-wrap: balance;
            overflow-wrap: anywhere;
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
            ${isFloating
              ? 'top: 50%; left: 100%; transform: translateY(-50%) rotate(-90deg);'
              : 'top: 100%; left: 50%; transform: translateX(-50%);'}
            border: 5px solid transparent;
            border-top-color: rgba(255, 255, 255, 0.96);
          }

          .db-bubble.visible {
            opacity: 1;
            ${isFloating ? 'transform: translate(0,-50%);' : 'transform: translateX(-50%) translateY(0) scale(1);'}
          }

          .db-stage {
            appearance: none;
            display: block;
            padding: 0;
            border: 0;
            background: none;
            position: relative;
            touch-action: manipulation;
            width: ${size}px;
            height: ${size}px;
            cursor: ${this._interactive ? 'pointer' : 'default'};
          }

          .db-stage:focus-visible { outline: none; }
          .db-stage:focus-visible::after {
            content: '';
            position: absolute;
            inset: 14% 20% 26%;
            border-radius: 50%;
            outline: 2px solid #262626;
            box-shadow: inset 0 0 0 2px white;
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

          .db-expr-thinking.active .db-think-dot {
            animation: thinkingSweep 1.3s ease-in-out infinite;
          }
          @media (prefers-reduced-motion: reduce) {
            * { animation: none !important; transition: none !important; }
          }
        </style>

        <div class="db-wrap">
          <div class="db-bubble" role="status" aria-live="polite"></div>
          <button type="button" class="db-stage" aria-label="Change Dojo Bot expression" ${this._interactive ? '' : 'disabled'}>
            <svg aria-hidden="true" viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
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
                        <path class="db-wink" d="M 117 101 Q 125.5 87 134 101" fill="none" stroke="#12151C" stroke-width="5.6" stroke-linecap="round" opacity="0" />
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
                    <path class="sp1" d="M 180 38 L 182.2 45.8 L 190 48 L 182.2 50.2 L 180 58 L 177.8 50.2 L 170 48 L 177.8 45.8 Z" fill="url(#${uid}-dojo-grad)" />
                    <path class="sp2" d="M 40 50 L 41.6 55.4 L 47 57 L 41.6 58.6 L 40 64 L 38.4 58.6 L 33 57 L 38.4 55.4 Z" fill="#42E0A6" />
                  </g>
                </g>
              </g>
            </svg>
          </button>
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
      this._elWink = sr.querySelector('.db-wink');
      this._elZzz = sr.querySelector('.db-zzz');
      this._elSparkle = sr.querySelector('.db-sparkle');
    }

    _applyExpressionDOM() {
      const sr = this.shadowRoot;
      if (!sr) return;
      this._winkStart = this._blinkStart = this._glanceStart = -10;
      this._secondBlink = false;
      this._blinkAt = this._time + 1.4 + Math.random() * 2;
      if (this._elEyeL) this._drawEyes(0, 0, 0);
      sr.querySelectorAll('.db-expr').forEach((el) => el.classList.remove('active'));
      const active = sr.querySelector(`.db-expr-${this._expression}`);
      if (active) active.classList.add('active');

      if (this._elZzz) {
        this._elZzz.classList.toggle('active', this._expression === 'sleepy');
      }
      if (this._elSparkle) {
        this._elSparkle.classList.toggle(
          'active',
          this._expression === 'excited' || this._expression === 'happy'
        );
      }
    }

    _syncMotion() {
      cancelAnimationFrame(this._rafId);
      if (this._motion.matches) {
        this._handlePointerLeave();
        this._bounce = this._bounceVel = this._squash = this._squashVel = 0;
        this._gazeX = this._gazeY = this._lookX = this._lookY = this._tilt = 0;
        this._blinkStart = -10;
        this._drawEyes(0, 0, 0);
        this._loop(0);
        return;
      }
      this._lastTs = performance.now();
      const step = ts => {
        const dt = Math.max(0, Math.min(0.05, (ts - this._lastTs) / 1000));
        this._lastTs = ts;
        this._loop(dt);
        this._rafId = requestAnimationFrame(step);
      };
      this._rafId = requestAnimationFrame(step);
    }

    _drawEyes(left, right, wink) {
      // The upper lid travels farther than the lower lid.
      const setLid = (eye, closed) => {
        const h = 23 - 19 * closed;
        eye.setAttribute('height', h.toFixed(2));
        eye.setAttribute('y', (97 + 3 * closed - h / 2).toFixed(2));
      };
      setLid(this._elEyeL, left);
      setLid(this._elEyeR, Math.max(right, wink));
      const arc = Math.max(0, 2 * wink - 1);
      this._elEyeR.setAttribute('opacity', (1 - arc).toFixed(2));
      this._elWink.setAttribute('opacity', arc.toFixed(2));
    }

    _blink() {
      const t = this._time;
      if (t >= this._blinkAt) {
        this._blinkStart = t;
        this._blinkSpeed = this._secondBlink ? 1.2 : 0.9 + Math.random() * 0.2;
        this._secondBlink = !this._secondBlink && Math.random() < 0.18;
        this._blinkAt = t + (this._secondBlink ? 0.33 + Math.random() * 0.09 : 2.5 + Math.random() * 3.1);
      }
      const age = (t - this._blinkStart) * this._blinkSpeed;
      const wink = pulse(t - this._winkStart, 0.09, 0.25, 0.18);
      if (age > 0.3 && !wink && !this._lidsMoving) return;
      this._lidsMoving = age <= 0.3 || wink > 0;
      this._drawEyes(pulse(age, 0.069, 0.027, 0.147), pulse(age - 0.009, 0.068, 0.024, 0.151), wink);
    }

    _loop(dt) {
      this._time += dt;
      const idle = this._expression === 'idle';
      const sleepy = this._expression === 'sleepy';
      const hover = this._isHovered && idle;
      if (idle && !hover && this._time >= this._glanceAt) {
        this._glanceStart = this._time;
        this._glanceAt = this._time + 4 + Math.random() * 4;
        this._glanceX = this._mouseX < -0.4 ? 0.1 : (Math.random() < 0.6 ? -0.8 : 0.65);
        this._glanceY = Math.random() * 0.9 - 0.7;
      }
      const glance = idle && this._time - this._glanceStart < 0.55;
      const x = sleepy ? 0 : glance ? this._glanceX : this._mouseX;
      const y = sleepy ? 0.25 : glance ? this._glanceY : this._mouseY;
      // Eyes acquire a target first. The head follows with a gentler lag.
      const eyes = 1 - Math.exp(-26 * dt);
      const head = 1 - Math.exp(-7.5 * dt);
      this._gazeX += (x - this._gazeX) * eyes;
      this._gazeY += (y - this._gazeY) * eyes;
      this._lookX += (this._gazeX - this._lookX) * head;
      this._lookY += (this._gazeY - this._lookY) * head;
      const tilt = this._expression === 'curious' ? -11 : hover ? 10 : 0;
      this._tilt += (tilt - this._tilt) * head;

      const force = -170 * this._bounce - 12.5 * this._bounceVel;
      this._bounceVel += force * dt;
      this._bounce += this._bounceVel * dt;

      const sqForce = -135 * this._squash - 10 * this._squashVel;
      this._squashVel += sqForce * dt;
      this._squash += this._squashVel * dt;

      const floatSpeed = sleepy ? 1.25 : 2.05;
      const floatAmp = this._motion.matches ? 0 : sleepy ? 3 : 5;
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

      const headRot = this._lookX * 5 + this._tilt + Math.sin(this._time) * 1.3;
      const headTx = this._lookX * 2;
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
          `translate(${(this._gazeX * 7).toFixed(2)}, ${(this._gazeY * 4.5).toFixed(2)})`
        );
      }

      if (idle && !this._motion.matches) this._blink();
    }
  }

  if (!customElements.get('dojo-bot')) {
    customElements.define('dojo-bot', DojoBot);
  }

  window.DojoBot = DojoBot;
})();
