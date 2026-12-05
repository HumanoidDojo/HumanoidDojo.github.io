/* ============================================================================
   HumanoidDojo — GPU WebGL GLSL 3D Solar System Leaderboard
   - Real-time GPU Fragment Shader: ray-marched 3D boiling-plasma Sun,
     volumetric Mie corona, 3D Milky Way nebula, multi-layer 3D starfield,
     and perspective-lit 3D orbital plane with dramatic vast distance to 100%.
   - Full 360° drag-to-rotate + pitch tilt + inertia + hover orbit highlight.
   ============================================================================ */
(function () {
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
    uniform float u_hoverR;   // > 0 when hovering a model orbit (normalized radius)
    uniform float u_leadR;    // leading model normalized radius

    // Compact 3D hash & smooth value noise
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

    mat2 rot2(float a) {
      float c = cos(a), s = sin(a);
      return mat2(c, -s, s, c);
    }

    void main() {
      vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;

      // Camera looking at the vast 3D solar system; target offset toward outer left so blazing 100% Sun sits majestically far right!
      float camDist = 6.2;
      vec3 target = vec3(-1.35 * cos(u_yaw), 0.0, -1.35 * sin(u_yaw));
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

      // 1. Deep 3D Space & Volumetric Milky Way Nebula
      vec3 col = vec3(0.012, 0.018, 0.042);
      float band = exp(-pow(rd.y * 2.4 + rd.x * 0.45, 2.0) * 3.5);
      float neb1 = fbm(rd * 3.4 + vec3(0.0, u_time * 0.008, 0.0));
      float neb2 = fbm(rd * 7.2 + vec3(2.4, -1.1, 0.8));
      vec3 nebCol = mix(vec3(0.05, 0.12, 0.28), vec3(0.28, 0.16, 0.10), smoothstep(0.25, 0.85, neb2));
      col += nebCol * pow(neb1, 2.1) * band * 1.15;
      col += vec3(0.04, 0.07, 0.16) * pow(neb2, 2.5) * 0.45;

      // Crisp 3D procedural starfield (two depth layers)
      vec3 sGrid1 = floor(rd * 190.0);
      vec3 sFrac1 = fract(rd * 190.0) - 0.5;
      float sHash1 = hash31(sGrid1);
      if (sHash1 > 0.985) {
        float d = length(sFrac1);
        float br = smoothstep(0.32, 0.02, d) * pow((sHash1 - 0.985) / 0.015, 1.5);
        vec3 sTint = mix(vec3(0.75, 0.88, 1.0), vec3(1.0, 0.88, 0.68), fract(sHash1 * 91.7));
        col += sTint * br * 1.35;
      }
      vec3 sGrid2 = floor(rd * 340.0 + 17.3);
      float sHash2 = hash31(sGrid2);
      if (sHash2 > 0.992) {
        float d2 = length(fract(rd * 340.0 + 17.3) - 0.5);
        col += vec3(0.85, 0.9, 1.0) * smoothstep(0.35, 0.05, d2) * 0.55;
      }

      // 2. Ray-sphere intersection with 3D Sun at origin (0,0,0), radius = 0.44
      float sunR = 0.44;
      float b = dot(ro, rd);
      float c = dot(ro, ro) - sunR * sunR;
      float h = b * b - c;
      float tSun = (h > 0.0) ? (-b - sqrt(h)) : 1e5;

      // Closest approach of ray to Sun center for volumetric corona & Mie scattering
      float tClosest = max(0.0, -b);
      vec3 closestPt = ro + rd * tClosest;
      float dSun = length(closestPt);

      // 3. Ecliptic 3D Orbital Plane (y = 0) with glowing 3D rings & vast unconquered inner-system light falloff
      if (abs(rd.y) > 0.001) {
        float tPlane = -ro.y / rd.y;
        if (tPlane > 0.0 && tPlane < tSun) {
          vec3 hp = ro + rd * tPlane;
          float r = length(hp.xz);
          if (r > sunR * 1.05 && r < 4.75) {
            // Subtle sunlit ecliptic dust disk (warm golden glow near Sun -> icy blue outer rim)
            float dust = exp(-pow((r - 1.1) * 0.52, 2.0)) * 0.065;
            float outerFade = smoothstep(4.75, 3.6, r);
            vec3 dustCol = mix(vec3(1.0, 0.62, 0.18), vec3(0.24, 0.46, 0.88), smoothstep(0.6, 3.8, r));
            col += dustCol * dust * outerFade;

            // Exact score-mapped 3D concentric orbital rings:
            // r = 0.56 (100% corona) -> r = 4.46 (0% outer rim), span = 3.90
            // 90%=0.95, 75%=1.535, 50%=2.51, 25%=3.485, 0%=4.46
            float ringMask = 0.0;
            vec3 ringCol = vec3(0.0);

            float r90 = 0.56 + 0.10 * 3.90;
            float r75 = 0.56 + 0.25 * 3.90;
            float r50 = 0.56 + 0.50 * 3.90;
            float r25 = 0.56 + 0.75 * 3.90;
            float r00 = 0.56 + 1.00 * 3.90;

            float w = 0.011 * (1.0 + tPlane * 0.08);
            float m90 = exp(-pow((r - r90) / w, 2.0));
            float m75 = exp(-pow((r - r75) / w, 2.0));
            float m50 = exp(-pow((r - r50) / (w * 1.35), 2.0));
            float m25 = exp(-pow((r - r25) / w, 2.0));
            float m00 = exp(-pow((r - r00) / w, 2.0));

            // Dashed modulation on outer rings for astronomical precision
            float ang = atan(hp.z, hp.x);
            float dash = smoothstep(-0.1, 0.2, sin(ang * 48.0));

            ringCol += vec3(1.0, 0.78, 0.30) * m90 * 0.42;
            ringCol += vec3(1.0, 0.72, 0.26) * m75 * 0.48;
            ringCol += vec3(0.65, 0.80, 1.00) * m50 * 0.52;
            ringCol += vec3(0.45, 0.64, 0.96) * m25 * (0.24 + 0.22 * dash);
            ringCol += vec3(0.38, 0.52, 0.82) * m00 * (0.16 + 0.18 * dash);

            // Highlight the vast EMPTY UNCONQUERED inner zone between leading model and Sun!
            if (u_leadR > 0.56 && r < u_leadR && r > 0.56) {
              float pulseWave = 0.5 + 0.5 * sin(r * 5.0 - u_time * 1.4);
              col += vec3(1.0, 0.68, 0.22) * (0.025 + 0.015 * pulseWave) * smoothstep(u_leadR, 0.56, r);
            }

            // Highlight hovered model's exact 3D orbit ring in blazing gold!
            if (u_hoverR > 0.5) {
              float mh = exp(-pow((r - u_hoverR) / (w * 1.8), 2.0));
              ringCol += vec3(1.0, 0.86, 0.32) * mh * 1.35;
            }

            col += ringCol;
          }
        }
      }

      // 4. Volumetric 3D Solar Corona, God Rays & Anamorphic Lens Flare
      float angSun = atan(closestPt.y, closestPt.x);
      float rays = 0.72 + 0.28 * sin(angSun * 7.0 + u_time * 0.25) * cos(angSun * 11.0 - u_time * 0.18);
      float cInner = exp(-max(0.0, dSun - sunR * 0.88) * 3.8);
      float cMid = exp(-max(0.0, dSun - sunR * 0.7) * 1.65) * rays;
      float cOuter = exp(-dSun * 0.62);

      col += vec3(1.0, 0.94, 0.76) * cInner * 1.35;
      col += vec3(1.0, 0.56, 0.14) * cMid * 0.68;
      col += vec3(0.85, 0.36, 0.08) * cOuter * 0.22;

      // Subtle cinema horizontal anamorphic streak passing through the projected Sun
      vec3 sunDir = normalize(-ro);
      float sunAlign = dot(rd, sunDir);
      if (sunAlign > 0.0) {
        vec3 sunScreenDiff = rd - sunDir * sunAlign;
        float horiz = dot(sunScreenDiff, right);
        float vert = dot(sunScreenDiff, up);
        float streak = exp(-abs(vert) * 115.0) * exp(-abs(horiz) * 2.8);
        col += vec3(1.0, 0.82, 0.45) * streak * 0.55;
      }

      // 5. Ray-Marched 3D Boiling Plasma Sun Surface
      if (h > 0.0 && tSun > 0.0) {
        vec3 sp = ro + rd * tSun;
        vec3 n = normalize(sp);
        // Slowly rotate solar surface in 3D
        vec3 rotN = n;
        rotN.xz = rot2(u_time * 0.12) * rotN.xz;

        float gran1 = fbm(rotN * 5.2 + vec3(u_time * 0.08, -u_time * 0.05, 0.0));
        float gran2 = fbm(rotN * 11.5 - vec3(0.0, u_time * 0.11, u_time * 0.06));
        float plasma = gran1 * 0.65 + gran2 * 0.35;

        float ndv = max(0.0, dot(n, -rd));
        float limb = pow(ndv, 0.48);

        vec3 hotCore = vec3(1.0, 0.99, 0.92);
        vec3 midFire = vec3(1.0, 0.66, 0.16);
        vec3 darkRim = vec3(0.88, 0.24, 0.04);

        vec3 sunCol = mix(darkRim, midFire, smoothstep(0.15, 0.72, limb + (plasma - 0.5) * 0.35));
        sunCol = mix(sunCol, hotCore, smoothstep(0.55, 0.98, limb + (plasma - 0.45) * 0.32));
        // Fresnel incandescent rim glow
        sunCol += vec3(1.0, 0.78, 0.35) * pow(1.0 - ndv, 2.8) * 0.85;
        col = sunCol * 1.25;
      }

      // Filmic tone-mapping preserving luminous whites & deep velvety blacks
      col = 1.0 - exp(-col * 1.32);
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

      // Overlay 2D canvas for crisp HUD scale labels, orbital wake trails & hover distance vector
      this.hudCanvas = document.createElement('canvas');
      this.hudCanvas.className = 'solar-3d-canvas';
      this.hudCanvas.style.pointerEvents = 'none';
      this.stage.insertBefore(this.hudCanvas, this.pinsEl);
      this.hudCtx = this.hudCanvas.getContext('2d');

      // Camera: dramatic Interstellar 3D angle looking across the vast outer system toward the distant blazing Sun on the right
      this.defaultCam = { yaw: 0.18, pitch: 0.42 };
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

      // Exact world-space 3D orbital radius matching GLSL shader:
      // 100% Sun corona = 0.56, 0% Outer Rim = 4.46 (span = 3.90)
      // Spread initial angles across the left-front hemisphere (-X side) so ALL models start far across the vast chasm from the blazing Sun!
      const initAngles = [Math.PI * 1.02, Math.PI * 0.84, Math.PI * 1.18, Math.PI * 0.72, Math.PI * 1.32, Math.PI * 0.93, Math.PI * 1.11, Math.PI * 0.62];

      this.models = sortedRows.map((row, idx) => {
        const val = Math.max(0, Math.min(100, Number(row[metric]) || 0));
        const r = 0.56 + (1 - val / 100) * 3.90;
        const speed = 0.022 + (val / 100) * 0.036; // serene astronomical orbital drift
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

    // Exact same camera matrix as GLSL fragment shader for pixel-perfect 3D alignment!
    getCameraBasis() {
      const camDist = 6.2;
      const cy = Math.cos(this.cam.yaw), sy = Math.sin(this.cam.yaw);
      const cp = Math.cos(this.cam.pitch), sp = Math.sin(this.cam.pitch);
      const tx = -1.35 * cy, ty = 0, tz = -1.35 * sy;
      const rox = tx + camDist * cp * sy;
      const roy = ty + camDist * sp;
      const roz = tz + camDist * cp * cy;

      const fx = tx - rox, fy = ty - roy, fz = tz - roz;
      const fl = Math.hypot(fx, fy, fz);
      const fwd = [fx / fl, fy / fl, fz / fl];

      // right = normalize(cross(fwd, (0,1,0))) = (-fwd.z, 0, fwd.x)
      let rx = -fwd[2], ry = 0, rz = fwd[0];
      const rl = Math.hypot(rx, ry, rz) || 1;
      const right = [rx / rl, 0, rz / rl];

      // up = cross(right, fwd)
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
      const u = (x / z) * fov;
      const v = (y / z) * fov;
      const sx = 0.5 * this.w + u * this.h;
      const sy = 0.5 * this.h - v * this.h;
      return { x: sx, y: sy, z, scale: (6.2 / z) };
    }

    drawHUD(basis) {
      const ctx = this.hudCtx;
      ctx.clearRect(0, 0, this.w, this.h);

      const sunP = this.project3D(0, 0, 0, basis);

      // 1. Crisp 3D-projected orbital scale ticks along the -X ecliptic axis
      const ticks = [
        { r: 0.56 + 1.00 * 3.90, txt: '0% OUTER RIM', col: 'rgba(186,210,255,0.72)' },
        { r: 0.56 + 0.75 * 3.90, txt: '25%', col: 'rgba(186,210,255,0.78)' },
        { r: 0.56 + 0.50 * 3.90, txt: '50%', col: 'rgba(226,232,240,0.88)' },
        { r: 0.56 + 0.25 * 3.90, txt: '75%', col: 'rgba(253,224,71,0.88)' },
        { r: 0.56 + 0.10 * 3.90, txt: '90%', col: 'rgba(253,224,71,0.92)' }
      ];
      ctx.font = '600 10px "Roboto Mono", monospace';
      ctx.textAlign = 'center';
      for (const tk of ticks) {
        const p = this.project3D(-tk.r, 0, 0, basis);
        if (!p || p.x < 24 || p.x > this.w - 24 || p.y < 18 || p.y > this.h - 18) continue;
        ctx.fillStyle = tk.col;
        ctx.fillText(tk.txt, p.x, p.y - 6);
      }

      if (sunP && sunP.x > 0 && sunP.x < this.w) {
        ctx.font = '700 10.5px "Roboto Mono", monospace';
        ctx.fillStyle = '#fef08a';
        ctx.fillText('100% SUN ☀', sunP.x, sunP.y - 44 * Math.min(1.2, sunP.scale));
      }

      // 2. Glowing Keplerian wake trails & hover distance vector straight to the blazing 100% Sun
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
        ctx.strokeStyle = isHov ? 'rgba(253,224,71,0.95)' : 'rgba(147,197,253,0.42)';
        ctx.lineWidth = isHov ? 2.4 : 1.3;
        ctx.stroke();

        if (isHov && sunP && m.proj) {
          ctx.beginPath();
          ctx.moveTo(m.proj.x, m.proj.y);
          ctx.lineTo(sunP.x, sunP.y);
          ctx.strokeStyle = 'rgba(253,224,71,0.9)';
          ctx.lineWidth = 1.6;
          ctx.setLineDash([5, 4]);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }

      // 3. Unconquered distance telemetry pill at bottom-right
      const gap = (100 - this.topScore).toFixed(1);
      const unit = this.metric === 'sr' ? '% SR' : ' PS';
      const label = `Leading ${this.topScore.toFixed(1)}${unit} · ${gap}${unit} unconquered chasm to 100% Sun`;
      ctx.font = '600 11px "Roboto Mono", monospace';
      const tw = ctx.measureText(label).width + 26;
      const bx = this.w - tw - 14;
      const by = this.h - 36;
      ctx.fillStyle = 'rgba(8, 12, 26, 0.74)';
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.42)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(bx, by, tw, 24, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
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

      // 1. Render GPU WebGL 3D Sun, Volumetric Corona, Milky Way & 3D Orbital Plane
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

      // 2. Project all 3D models using the exact same camera basis & sync Logo pins
      const basis = this.getCameraBasis();
      const sunP = this.project3D(0, 0, 0, basis);
      const sunZ = sunP ? sunP.z : 6.2;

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
        const op = isHov ? 1 : (p.z > sunZ + 1.5 ? 0.72 : 1);

        el.style.left = `${p.x.toFixed(1)}px`;
        el.style.top = `${p.y.toFixed(1)}px`;
        el.style.zIndex = String(zIdx);
        el.style.opacity = String(op);
        el.style.transform = `translate(-50%, -19px) scale(${(isHov ? depthScale * 1.15 : depthScale).toFixed(3)})`;
      }

      this.drawHUD(basis);
      requestAnimationFrame(this.loop);
    }
  }

  window.Solar3DStage = Solar3DStage;
})();
