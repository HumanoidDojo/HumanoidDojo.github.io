/* ============================================================================
   HumanoidDojo — GPU WebGL 3D Orbital Universe (Non-Linear Difficulty Scale)
   - Non-linear difficulty radial mapping: r(s) = rMin + (1 - (s/100)^1.85) * rSpan
     Reflects true robotics difficulty: 0->50% is only ~28% of the journey, while
     50->75->90->100% spans the vast, exponentially harder inner sanctum!
   - Official HumanoidDojo IP levitates at the luminous 100% gravitational core,
     surrounded by GPU-rendered volumetric Mint/Sky/Cobalt energy corona & rings.
   - Full 360° drag-to-rotate + pitch tilt + inertia + hover orbit highlight.
   ============================================================================ */
(function () {
  const DIFF_EXP = 1.85;
  const R_MIN = 0.62;
  const R_SPAN = 3.90;

  function scoreToRadius(score) {
    const u = Math.max(0, Math.min(1, (Number(score) || 0) / 100));
    return R_MIN + (1 - Math.pow(u, DIFF_EXP)) * R_SPAN;
  }

  const VERT_SRC = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const FRAG_SRC = `
    precision highp float;
    varying vec2 v_uv;

    uniform vec2 u_res;
    uniform float u_time;
    uniform float u_yaw;
    uniform float u_pitch;
    uniform float u_hoverR;
    uniform float u_leadR;

    float hash31(vec3 p) {
      p = fract(p * 0.1031);
      p += dot(p, p.yzx + 33.33);
      return fract((p.x + p.y) * p.z);
    }

    float noise3(vec3 p) {
      vec3 i = floor(p);
      vec3 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float n000 = hash31(i + vec3(0,0,0));
      float n100 = hash31(i + vec3(1,0,0));
      float n010 = hash31(i + vec3(0,1,0));
      float n110 = hash31(i + vec3(1,1,0));
      float n001 = hash31(i + vec3(0,0,1));
      float n101 = hash31(i + vec3(1,0,1));
      float n011 = hash31(i + vec3(0,1,1));
      float n111 = hash31(i + vec3(1,1,1));
      return mix(
        mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
        mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
        f.z
      );
    }

    float fbm(vec3 p) {
      float v = 0.0;
      float a = 0.5;
      for (int i = 0; i < 4; i++) {
        v += a * noise3(p);
        p = p * 2.03 + vec3(13.1, 7.7, 5.3);
        a *= 0.5;
      }
      return v;
    }

    float scoreR(float u) {
      return 0.62 + (1.0 - pow(u, 1.85)) * 3.90;
    }

    void main() {
      vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;

      // Camera framing: offset target toward outer left so the luminous 100% IP Core sits majestically toward right
      float camDist = 6.35;
      vec3 target = vec3(-1.30 * cos(u_yaw), 0.0, -1.30 * sin(u_yaw));
      vec3 camOffset = vec3(
        camDist * cos(u_pitch) * sin(u_yaw),
        camDist * sin(u_pitch),
        camDist * cos(u_pitch) * cos(u_yaw)
      );
      vec3 ro = target + camOffset;

      vec3 fwd = normalize(target - ro);
      vec3 right = normalize(cross(fwd, vec3(0.0, 1.0, 0.0)));
      vec3 up = cross(right, fwd);
      vec3 rd = normalize(fwd * 1.48 + right * uv.x + up * uv.y);

      // 1. Deep 3D Space & Volumetric HumanoidDojo Cyan/Cobalt Nebula
      vec3 col = vec3(0.010, 0.016, 0.036);
      float band = exp(-pow(rd.y * 2.3 + rd.x * 0.42, 2.0) * 3.4);
      float neb1 = fbm(rd * 3.2 + vec3(0.0, u_time * 0.008, 0.0));
      float neb2 = fbm(rd * 7.0 + vec3(2.4, -1.1, 0.8));
      vec3 nebCol = mix(vec3(0.05, 0.14, 0.34), vec3(0.14, 0.36, 0.44), smoothstep(0.28, 0.82, neb2));
      col += nebCol * pow(neb1, 2.0) * band * 1.15;
      col += vec3(0.03, 0.08, 0.18) * pow(neb2, 2.4) * 0.45;

      // Dual-layer 3D starfield
      vec3 sGrid1 = floor(rd * 190.0);
      float sHash1 = hash31(sGrid1);
      if (sHash1 > 0.985) {
        float d = length(fract(rd * 190.0) - 0.5);
        float br = smoothstep(0.32, 0.02, d) * pow((sHash1 - 0.985) / 0.015, 1.5);
        vec3 sTint = mix(vec3(0.72, 0.92, 1.0), vec3(1.0, 0.94, 0.78), fract(sHash1 * 91.7));
        col += sTint * br * 1.35;
      }
      vec3 sGrid2 = floor(rd * 340.0 + 17.3);
      float sHash2 = hash31(sGrid2);
      if (sHash2 > 0.992) {
        float d2 = length(fract(rd * 340.0 + 17.3) - 0.5);
        col += vec3(0.82, 0.92, 1.0) * smoothstep(0.35, 0.05, d2) * 0.55;
      }

      // Closest approach of ray to the 100% IP Core at origin (0,0,0)
      float b = dot(ro, rd);
      float tClosest = max(0.0, -b);
      vec3 closestPt = ro + rd * tClosest;
      float dCore = length(closestPt);

      // 2. Ecliptic 3D Orbital Plane (y = 0) with NON-LINEAR difficulty rings
      if (abs(rd.y) > 0.001) {
        float tPlane = -ro.y / rd.y;
        if (tPlane > 0.0) {
          vec3 hp = ro + rd * tPlane;
          float r = length(hp.xz);
          if (r > 0.35 && r < 4.78) {
            // Subtle luminous energy disc radiating from the IP Core
            float dust = exp(-pow((r - 0.95) * 0.52, 2.0)) * 0.07;
            float outerFade = smoothstep(4.78, 3.7, r);
            vec3 dustCol = mix(vec3(0.30, 0.78, 0.94), vec3(0.18, 0.36, 0.85), smoothstep(0.6, 3.8, r));
            col += dustCol * dust * outerFade;

            // Non-linear difficulty rings: 90%, 75%, 50%, 25%, 0%
            // Notice how 50%->75%->90%->100% expands into a vast luminous inner sanctum!
            float r90 = scoreR(0.90);
            float r75 = scoreR(0.75);
            float r50 = scoreR(0.50);
            float r25 = scoreR(0.25);
            float r00 = scoreR(0.00);

            float w = 0.011 * (1.0 + tPlane * 0.08);
            float m90 = exp(-pow((r - r90) / w, 2.0));
            float m75 = exp(-pow((r - r75) / (w * 1.1), 2.0));
            float m50 = exp(-pow((r - r50) / (w * 1.3), 2.0));
            float m25 = exp(-pow((r - r25) / w, 2.0));
            float m00 = exp(-pow((r - r00) / w, 2.0));
            float mCore = exp(-pow((r - 0.62) / (w * 1.5), 2.0));

            float ang = atan(hp.z, hp.x);
            float dash = smoothstep(-0.1, 0.2, sin(ang * 52.0));
            float innerPulse = 0.55 + 0.45 * sin(ang * 6.0 - u_time * 1.2);

            vec3 ringCol = vec3(0.0);
            ringCol += vec3(0.45, 0.92, 0.98) * mCore * (0.65 + 0.35 * innerPulse);
            ringCol += vec3(0.35, 0.86, 0.96) * m90 * 0.52;
            ringCol += vec3(0.26, 0.72, 0.98) * m75 * 0.54;
            ringCol += vec3(0.55, 0.78, 1.00) * m50 * 0.52;
            ringCol += vec3(0.38, 0.58, 0.92) * m25 * (0.24 + 0.22 * dash);
            ringCol += vec3(0.32, 0.46, 0.78) * m00 * (0.16 + 0.18 * dash);

            // Subtle energy waves rippling through the vast UNCONQUERED inner sanctum between top model and 100% IP!
            if (u_leadR > 0.62 && r < u_leadR && r > 0.62) {
              float wave = 0.5 + 0.5 * sin(r * 5.2 - u_time * 1.5);
              col += vec3(0.24, 0.70, 0.96) * (0.024 + 0.016 * wave) * smoothstep(u_leadR, 0.62, r);
            }

            // Highlight hovered model's exact 3D orbit ring in radiant cyan-gold!
            if (u_hoverR > 0.5) {
              float mh = exp(-pow((r - u_hoverR) / (w * 1.85), 2.0));
              ringCol += vec3(0.55, 0.96, 1.0) * mh * 1.4;
            }

            col += ringCol;
          }
        }
      }

      // 3. Volumetric HumanoidDojo Mint-Sky-Cobalt Energy Corona behind the floating IP
      float angCore = atan(closestPt.y, closestPt.x);
      float rays = 0.74 + 0.26 * sin(angCore * 6.0 + u_time * 0.35) * cos(angCore * 9.0 - u_time * 0.22);
      float cInner = exp(-dCore * 3.1);
      float cMid = exp(-dCore * 1.45) * rays;
      float cOuter = exp(-dCore * 0.58);

      col += vec3(0.82, 0.97, 1.00) * cInner * 1.15;
      col += vec3(0.23, 0.68, 0.96) * cMid * 0.62;
      col += vec3(0.18, 0.38, 0.85) * cOuter * 0.26;

      // Subtle horizontal sci-fi lens flare through the IP Core
      vec3 coreDir = normalize(-ro);
      float coreAlign = dot(rd, coreDir);
      if (coreAlign > 0.0) {
        vec3 diff = rd - coreDir * coreAlign;
        float horiz = dot(diff, right);
        float vert = dot(diff, up);
        float streak = exp(-abs(vert) * 110.0) * exp(-abs(horiz) * 2.8);
        col += vec3(0.45, 0.88, 1.0) * streak * 0.55;
      }

      // Filmic tone-mapping
      col = 1.0 - exp(-col * 1.35);
      col = pow(max(col, 0.0), vec3(0.96));
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  class Solar3DStage {
    constructor(stageEl, canvasEl, pinsEl, callbacks) {
      this.stage = stageEl;
      this.canvas = canvasEl;
      this.pinsEl = pinsEl;
      this.cb = callbacks || {};

      // Overlay 2D HUD canvas for crisp labels, wake trails & hover distance beam
      this.hudCanvas = document.createElement('canvas');
      this.hudCanvas.className = 'solar-3d-canvas';
      this.hudCanvas.style.pointerEvents = 'none';
      this.stage.insertBefore(this.hudCanvas, this.pinsEl);
      this.hudCtx = this.hudCanvas.getContext('2d');

      // Live floating <dojo-bot> orb at the 100% gravitational center (blinks, tracks mouse, levitates!)
      this.ipEl = document.createElement('div');
      this.ipEl.className = 'solar-ip-core';
      this.ipEl.innerHTML = `
        <div class="solar-ip-ring"></div>
        <dojo-bot size="86" expression="happy" track-mouse="true" interactive="true"></dojo-bot>
        <div class="solar-ip-tag">100% · DOJO CORE</div>`;
      this.stage.appendChild(this.ipEl);

      this.defaultCam = { yaw: 0.18, pitch: 0.44 };
      this.cam = { ...this.defaultCam };
      this.vel = { yaw: 0, pitch: 0 };
      this.dragging = false;
      this.lastPtr = { x: 0, y: 0 };
      this.hoveredId = null;
      this.paused = false;
      this.time = 0;

      this.models = [];
      this.metric = 'score';
      this.topScore = 44.0;
      this.pinEls = new Map();

      this.initWebGL();
      this.resize();
      this.bindEvents();
      this.lastFrame = performance.now();
      this.loop = this.loop.bind(this);
      requestAnimationFrame(this.loop);
    }

    initWebGL() {
      const gl = this.canvas.getContext('webgl', { antialias: true, alpha: false, powerPreference: 'high-performance' });
      this.gl = gl;
      if (!gl) return;

      const compile = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return s;
      };
      const prog = gl.createProgram();
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT_SRC));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG_SRC));
      gl.linkProgram(prog);
      gl.useProgram(prog);
      this.prog = prog;

      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, 'a_pos');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

      this.u = {
        res: gl.getUniformLocation(prog, 'u_res'),
        time: gl.getUniformLocation(prog, 'u_time'),
        yaw: gl.getUniformLocation(prog, 'u_yaw'),
        pitch: gl.getUniformLocation(prog, 'u_pitch'),
        hoverR: gl.getUniformLocation(prog, 'u_hoverR'),
        leadR: gl.getUniformLocation(prog, 'u_leadR')
      };
    }

    resize() {
      const rect = this.stage.getBoundingClientRect();
      this.w = Math.max(320, rect.width);
      this.h = Math.max(320, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      this.canvas.width = Math.round(this.w * dpr);
      this.canvas.height = Math.round(this.h * dpr);
      if (this.gl) this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);

      this.hudCanvas.width = Math.round(this.w * dpr);
      this.hudCanvas.height = Math.round(this.h * dpr);
      this.hudCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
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
        const vy = -dx * 0.0065;
        const vp = dy * 0.0052;
        this.cam.yaw += vy;
        this.cam.pitch = Math.max(0.10, Math.min(1.28, this.cam.pitch + vp));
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
        if (this.dragging && e.touches.length === 1) onMove(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      window.addEventListener('touchend', onUp);
      this.stage.addEventListener('dblclick', () => this.resetView());
    }

    resetView() {
      this.cam = { ...this.defaultCam };
      this.vel = { yaw: 0, pitch: 0 };
    }

    setTheme() {}

    setData(sortedRows, metric, getLogoFn) {
      this.metric = metric;
      this.topScore = sortedRows.length ? sortedRows[0][metric] : 0;

      // Spread models gracefully across the cold outer left hemisphere (-X) on non-linear difficulty radii!
      const initAngles = [Math.PI * 1.01, Math.PI * 0.85, Math.PI * 1.17, Math.PI * 0.72, Math.PI * 1.30, Math.PI * 0.93, Math.PI * 1.09, Math.PI * 0.62];

      this.models = sortedRows.map((row, idx) => {
        const val = Math.max(0, Math.min(100, Number(row[metric]) || 0));
        const r = scoreToRadius(val);
        const speed = 0.020 + (val / 100) * 0.032;
        return {
          row,
          rank: idx + 1,
          val,
          r,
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

    getCameraBasis() {
      const camDist = 6.35;
      const cy = Math.cos(this.cam.yaw), sy = Math.sin(this.cam.yaw);
      const cp = Math.cos(this.cam.pitch), sp = Math.sin(this.cam.pitch);
      const tx = -1.30 * cy, ty = 0, tz = -1.30 * sy;
      const rox = tx + camDist * cp * sy;
      const roy = ty + camDist * sp;
      const roz = tz + camDist * cp * cy;

      const fx = tx - rox, fy = ty - roy, fz = tz - roz;
      const fl = Math.hypot(fx, fy, fz);
      const fwd = [fx / fl, fy / fl, fz / fl];

      let rx = -fwd[2], ry = 0, rz = fwd[0];
      const rl = Math.hypot(rx, ry, rz) || 1;
      const right = [rx / rl, 0, rz / rl];

      const up = [
        right[1] * fwd[2] - right[2] * fwd[1],
        right[2] * fwd[0] - right[0] * fwd[2],
        right[0] * fwd[1] - right[1] * fwd[0]
      ];
      return { ro: [rox, roy, roz], fwd, right, up };
    }

    project3D(wx, wy, wz, basis) {
      const dx = wx - basis.ro[0];
      const dy = wy - basis.ro[1];
      const dz = wz - basis.ro[2];
      const z = dx * basis.fwd[0] + dy * basis.fwd[1] + dz * basis.fwd[2];
      if (z <= 0.2) return null;
      const x = dx * basis.right[0] + dy * basis.right[1] + dz * basis.right[2];
      const y = dx * basis.up[0] + dy * basis.up[1] + dz * basis.up[2];
      const fov = 1.48;
      const sx = 0.5 * this.w + ((x / z) * fov) * this.h;
      const sy = 0.5 * this.h - ((y / z) * fov) * this.h;
      return { x: sx, y: sy, z, scale: (6.35 / z) };
    }

    drawHUD(basis, coreP) {
      const ctx = this.hudCtx;
      ctx.clearRect(0, 0, this.w, this.h);

      // 1. Non-linear difficulty orbital scale ticks (notice the vast expanding gaps 50% -> 75% -> 90% -> 100%!)
      const ticks = [
        { s: 0, txt: '0%', col: 'rgba(148,184,240,0.72)' },
        { s: 25, txt: '25%', col: 'rgba(165,198,250,0.78)' },
        { s: 50, txt: '50%', col: 'rgba(215,232,255,0.88)' },
        { s: 75, txt: '75%', col: 'rgba(125,224,255,0.92)' },
        { s: 90, txt: '90%', col: 'rgba(165,243,252,0.95)' }
      ];
      ctx.font = '600 10px "Roboto Mono", monospace';
      ctx.textAlign = 'center';
      for (const tk of ticks) {
        const p = this.project3D(-scoreToRadius(tk.s), 0, 0, basis);
        if (!p || p.x < 22 || p.x > this.w - 22 || p.y < 18 || p.y > this.h - 18) continue;
        ctx.fillStyle = tk.col;
        ctx.fillText(tk.txt, p.x, p.y - 6);
      }

      // 2. Glowing Keplerian wake trails & hover distance beam straight to the 100% Dojo Core
      for (const m of this.models) {
        const isHov = this.hoveredId === m.row.id;
        ctx.beginPath();
        let moved = false;
        for (let k = 0; k <= 18; k++) {
          const a = m.angle - (k / 18) * 0.28;
          const p = this.project3D(m.r * Math.cos(a), 0, m.r * Math.sin(a), basis);
          if (!p) continue;
          if (!moved) { ctx.moveTo(p.x, p.y); moved = true; }
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = isHov ? 'rgba(125,240,255,0.95)' : 'rgba(147,197,253,0.42)';
        ctx.lineWidth = isHov ? 2.4 : 1.3;
        ctx.stroke();

        if (isHov && coreP && m.proj) {
          ctx.beginPath();
          ctx.moveTo(m.proj.x, m.proj.y);
          ctx.lineTo(coreP.x, coreP.y);
          ctx.strokeStyle = 'rgba(125,240,255,0.9)';
          ctx.lineWidth = 1.6;
          ctx.setLineDash([5, 4]);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }

      // 3. Non-linear difficulty distance telemetry pill
      const progressPct = Math.round(Math.pow(Math.max(0, Math.min(1, this.topScore / 100)), DIFF_EXP) * 100);
      const remainPct = 100 - progressPct;
      const unit = this.metric === 'sr' ? '% SR' : ' PS';
      const label = `Top ${this.topScore.toFixed(1)}${unit} · Non-linear scale: ${remainPct}% of the frontier still unconquered`;
      ctx.font = '600 10.5px "Roboto Mono", monospace';
      const tw = ctx.measureText(label).width + 24;
      const bx = this.w - tw - 14;
      const by = this.h - 36;
      ctx.fillStyle = 'rgba(8, 14, 30, 0.76)';
      ctx.strokeStyle = 'rgba(77, 180, 188, 0.5)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(bx, by, tw, 24, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#bae6fd';
      ctx.textAlign = 'center';
      ctx.fillText(label, bx + tw / 2, by + 15.5);
    }

    loop(now) {
      const dt = Math.min(0.05, (now - this.lastFrame) / 1000);
      this.lastFrame = now;
      this.time += dt;

      if (!this.dragging) {
        this.cam.yaw += this.vel.yaw;
        this.cam.pitch = Math.max(0.10, Math.min(1.28, this.cam.pitch + this.vel.pitch));
        this.vel.yaw *= 0.92;
        this.vel.pitch *= 0.92;
      }

      if (!this.paused) {
        for (const m of this.models) m.angle += m.speed * dt;
      }

      // 1. Render GPU WebGL 3D Nebula, Volumetric Energy Corona & Non-Linear Difficulty Rings
      if (this.gl) {
        const gl = this.gl;
        const hovModel = this.hoveredId ? this.models.find(x => x.row.id === this.hoveredId) : null;
        const leadR = this.models.length ? this.models[0].r : 0.0;
        gl.uniform2f(this.u.res, this.canvas.width, this.canvas.height);
        gl.uniform1f(this.u.time, this.time);
        gl.uniform1f(this.u.yaw, this.cam.yaw);
        gl.uniform1f(this.u.pitch, this.cam.pitch);
        gl.uniform1f(this.u.hoverR, hovModel ? hovModel.r : 0.0);
        gl.uniform1f(this.u.leadR, leadR);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }

      // 2. Project 100% HumanoidDojo IP Core at (0, bob, 0)
      const basis = this.getCameraBasis();
      const bobY = Math.sin(this.time * 2.1) * 0.06;
      const coreP = this.project3D(0, bobY, 0, basis);
      const coreZ = coreP ? coreP.z : 6.35;

      if (coreP && coreP.x > -60 && coreP.x < this.w + 60) {
        const cScale = Math.max(0.65, Math.min(1.3, coreP.scale * 0.96));
        this.ipEl.style.opacity = '1';
        this.ipEl.style.left = `${coreP.x.toFixed(1)}px`;
        this.ipEl.style.top = `${coreP.y.toFixed(1)}px`;
        this.ipEl.style.zIndex = String(Math.max(2, Math.round(35 - coreZ * 2.5)));
        this.ipEl.style.transform = `translate(-50%, -50%) scale(${cScale.toFixed(3)})`;
      } else {
        this.ipEl.style.opacity = '0';
      }

      // 3. Project all 3D models & sync Logo pins with true depth sorting relative to the IP Core
      for (const m of this.models) {
        const p = this.project3D(m.r * Math.cos(m.angle), 0, m.r * Math.sin(m.angle), basis);
        m.proj = p;
        const el = this.pinEls.get(m.row.id);
        if (!el) continue;
        if (!p || p.x < -30 || p.x > this.w + 30 || p.y < -30 || p.y > this.h + 30) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          continue;
        }
        el.style.pointerEvents = 'auto';
        m.screenXPct = (p.x / this.w) * 100;
        m.screenYPct = (p.y / this.h) * 100;

        const depthScale = Math.max(0.68, Math.min(1.24, p.scale * 0.92));
        const isHov = this.hoveredId === m.row.id;
        const zIdx = isHov ? 50 : Math.max(2, Math.round(35 - p.z * 2.5));
        const op = isHov ? 1 : (p.z > coreZ + 1.5 ? 0.72 : 1);

        el.style.left = `${p.x.toFixed(1)}px`;
        el.style.top = `${p.y.toFixed(1)}px`;
        el.style.zIndex = String(zIdx);
        el.style.opacity = String(op);
        el.style.transform = `translate(-50%, -19px) scale(${(isHov ? depthScale * 1.15 : depthScale).toFixed(3)})`;
      }

      this.drawHUD(basis, coreP);
      requestAnimationFrame(this.loop);
    }
  }

  window.Solar3DStage = Solar3DStage;
})();
