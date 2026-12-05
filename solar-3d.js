/* ============================================================================
   HumanoidDojo — GPU WebGL 3D Cinema Sun & Non-Linear Daybreak Universe
   - Ray-marched 3D boiling-plasma Sun (domain-warped FBM granulation,
     physical limb darkening, fiery chromosphere rim, volumetric corona &
     anamorphic lens bloom).
   - Non-linear difficulty radial scale (r(s) = 0.92 + (1 - (s/100)^1.85)*5.35):
     0% sits far out in pitch-black midnight, 50->75->90->100% opens into a
     vast, progressively brighter golden-white Daybreak expanse.
   - Full 360° drag-to-rotate + pitch tilt + smooth scroll/button 3D zoom.
   ============================================================================ */
(function () {
  const DIFF_EXP = 1.85;
  const R_MIN = 0.92;
  const R_SPAN = 5.35; // 0% at r = 6.27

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
    uniform float u_zoom;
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
        p = p * 2.04 + vec3(13.1, 7.7, 5.3);
        a *= 0.5;
      }
      return v;
    }

    mat2 rot2(float a) {
      float c = cos(a), s = sin(a);
      return mat2(c, -s, s, c);
    }

    float scoreR(float u) {
      return 0.92 + (1.0 - pow(u, 1.85)) * 5.35;
    }

    void main() {
      vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;

      float camDist = 8.4 / max(0.45, u_zoom);
      vec3 target = vec3(-2.15 * cos(u_yaw), 0.0, -2.15 * sin(u_yaw));
      vec3 camOffset = vec3(
        camDist * cos(u_pitch) * sin(u_yaw),
        camDist * sin(u_pitch),
        camDist * cos(u_pitch) * cos(u_yaw)
      );
      vec3 ro = target + camOffset;

      vec3 fwd = normalize(target - ro);
      vec3 right = normalize(cross(fwd, vec3(0.0, 1.0, 0.0)));
      vec3 up = cross(right, fwd);
      vec3 rd = normalize(fwd * 1.42 + right * uv.x + up * uv.y);

      // 1. Pure Velvety Obsidian Black Deep Space (ZERO blue!) + Warm Champagne-Gold & Silver Stardust Nebula
      vec3 col = vec3(0.008, 0.007, 0.009);
      float band = exp(-pow(rd.y * 2.1 + rd.x * 0.34, 2.0) * 2.5);
      vec3 q = vec3(
        fbm(rd * 2.4 + vec3(0.0, u_time * 0.005, 0.0)),
        fbm(rd * 2.4 + vec3(5.2, 1.3, 2.8)),
        fbm(rd * 2.4 + vec3(1.7, 9.2, -3.1))
      );
      float nebCore = fbm(rd * 3.2 + 1.45 * q + vec3(0.0, 0.0, u_time * 0.004));
      float nebFil = pow(fbm(rd * 6.4 + 0.85 * q), 2.3);
      // Interstellar / Gargantua luxury palette: warm smoked bronze -> champagne gold -> subtle platinum silver dust
      vec3 cSmoke  = vec3(0.11, 0.085, 0.070);
      vec3 cBronze = vec3(0.24, 0.145, 0.075);
      vec3 cSilver = vec3(0.16, 0.155, 0.150);
      vec3 nebCol = mix(cSmoke, cBronze, smoothstep(0.30, 0.76, q.x));
      nebCol = mix(nebCol, cSilver, smoothstep(0.58, 0.90, q.y) * 0.45);
      col += nebCol * pow(nebCore, 1.85) * (0.25 + 0.85 * band) * 0.72;
      col += vec3(0.26, 0.20, 0.13) * nebFil * band * 0.36;

      // Crisp warm-white & silver pinpoint 3D starfield (zero blue wash)
      vec3 sGrid1 = floor(rd * 195.0);
      float sHash1 = hash31(sGrid1);
      if (sHash1 > 0.985) {
        float d = length(fract(rd * 195.0) - 0.5);
        float br = smoothstep(0.32, 0.02, d) * pow((sHash1 - 0.985) / 0.015, 1.5);
        vec3 sTint = mix(vec3(0.96, 0.95, 0.92), vec3(1.0, 0.86, 0.62), fract(sHash1 * 91.7));
        col += sTint * br * 1.25;
      }
      vec3 sGrid2 = floor(rd * 340.0 + 19.7);
      float sHash2 = hash31(sGrid2);
      if (sHash2 > 0.992) {
        float d2 = length(fract(rd * 340.0 + 19.7) - 0.5);
        col += vec3(0.92, 0.90, 0.86) * smoothstep(0.35, 0.05, d2) * 0.48;
      }

      // 2. Ray-sphere intersection with Cinema 3D Sun at origin (0,0,0), radius = 0.64
      float sunR = 0.64;
      float b = dot(ro, rd);
      float c = dot(ro, ro) - sunR * sunR;
      float h = b * b - c;
      float tSun = (h > 0.0) ? (-b - sqrt(h)) : 1e5;

      float tClosest = max(0.0, -b);
      vec3 closestPt = ro + rd * tClosest;
      float dSun = length(closestPt);

      // 3. Ecliptic 3D Orbital Plane (y = 0) with Radial Daybreak Luminance (Midnight 0% -> Blazing Sun 100%)
      if (abs(rd.y) > 0.001) {
        float tPlane = -ro.y / rd.y;
        if (tPlane > 0.0 && tPlane < tSun) {
          vec3 hp = ro + rd * tPlane;
          float r = length(hp.xz);
          if (r > sunR * 1.02 && r < 6.65) {
            // Pure Black-to-Gold-to-White Daybreak radiance flooding outward from the blazing 100% Sun (ZERO blue!)
            float dawnGlow = exp(-pow((r - 0.55) * 0.30, 1.45));
            float innerBlaze = exp(-pow((r - 0.50) * 0.62, 1.45));
            vec3 dawnCol = mix(vec3(0.28, 0.18, 0.10), vec3(1.00, 0.74, 0.34), smoothstep(4.5, 1.4, r));
            dawnCol = mix(dawnCol, vec3(1.0, 0.97, 0.88), smoothstep(2.3, 0.85, r));
            col += dawnCol * dawnGlow * 0.72 + vec3(1.0, 0.95, 0.80) * innerBlaze * 0.92;

            float r90 = scoreR(0.90);
            float r75 = scoreR(0.75);
            float r50 = scoreR(0.50);
            float r25 = scoreR(0.25);
            float r00 = scoreR(0.00);

            float w = 0.014 * (1.0 + tPlane * 0.07);
            float m90 = exp(-pow((r - r90) / (w * 1.25), 2.0));
            float m75 = exp(-pow((r - r75) / (w * 1.2), 2.0));
            float m50 = exp(-pow((r - r50) / (w * 1.2), 2.0));
            float m25 = exp(-pow((r - r25) / w, 2.0));
            float m00 = exp(-pow((r - r00) / w, 2.0));

            float ang = atan(hp.z, hp.x);
            float dash = smoothstep(-0.1, 0.2, sin(ang * 64.0));

            // Rings transition smoothly: charcoal silver (0%) -> platinum (50%) -> champagne gold (75%) -> incandescent white-gold (90%)
            vec3 ringCol = vec3(0.0);
            ringCol += vec3(1.00, 0.96, 0.84) * m90 * 0.86;
            ringCol += vec3(1.00, 0.80, 0.44) * m75 * 0.66;
            ringCol += vec3(0.86, 0.83, 0.78) * m50 * 0.44;
            ringCol += vec3(0.54, 0.50, 0.46) * m25 * (0.16 + 0.14 * dash);
            ringCol += vec3(0.38, 0.36, 0.34) * m00 * (0.10 + 0.12 * dash);

            if (u_hoverR > 0.6) {
              float mh = exp(-pow((r - u_hoverR) / (w * 1.9), 2.0));
              ringCol += vec3(1.0, 0.90, 0.48) * mh * 1.38;
            }
            col += ringCol;
          }
        }
      }

      // 4. Blazing HDR Multi-Layer Volumetric Solar Corona, Prominence Streamers & Cinema Anamorphic Flare
      float angSun = atan(closestPt.y, closestPt.x);
      float streamer = 0.74 + 0.26 * sin(angSun * 7.0 + u_time * 0.25) * cos(angSun * 11.0 - u_time * 0.18);
      float fineRay  = 0.84 + 0.16 * sin(angSun * 19.0 - u_time * 0.4);
      float dEdge = max(0.0, dSun - sunR * 0.88);

      float cHot   = exp(-dEdge * 2.2);
      float cGold  = exp(-dEdge * 0.95) * streamer * fineRay;
      float cOuter = exp(-dSun * 0.36);

      col += vec3(1.00, 0.99, 0.92) * cHot * 2.85;
      col += vec3(1.00, 0.72, 0.24) * cGold * 1.38;
      col += vec3(0.95, 0.46, 0.12) * cOuter * 0.42;

      // Radiant cinema anamorphic horizontal lens flare
      vec3 sunDir = normalize(-ro);
      float sunAlign = dot(rd, sunDir);
      if (sunAlign > 0.0) {
        vec3 diff = rd - sunDir * sunAlign;
        float horiz = dot(diff, right);
        float vert = dot(diff, up);
        float streak = exp(-abs(vert) * 90.0) * exp(-abs(horiz) * 1.75);
        col += vec3(1.00, 0.94, 0.72) * streak * 1.15;
      }

      // 5. Blazing HDR Ray-Marched 3D Boiling Solar Photosphere (True Incandescent White-Gold Core!)
      if (h > 0.0 && tSun > 0.0) {
        vec3 sp = ro + rd * tSun;
        vec3 n = normalize(sp);
        vec3 rn = n;
        rn.xz = rot2(u_time * 0.10) * rn.xz;

        vec3 warp = vec3(
          fbm(rn * 4.2 + vec3(u_time * 0.07, 0.0, 0.0)),
          fbm(rn * 4.2 + vec3(0.0, -u_time * 0.06, 3.7)),
          fbm(rn * 4.2 + vec3(2.1, 4.4, u_time * 0.05))
        );
        float granA = fbm(rn * 6.5 + warp * 1.35 + vec3(u_time * 0.05));
        float granB = fbm(rn * 14.0 - warp * 0.9);
        float plasma = granA * 0.68 + granB * 0.32;

        float ndv = max(0.0, dot(n, -rd));
        float limb = pow(ndv, 0.38);

        vec3 cSpot  = vec3(0.95, 0.34, 0.04);
        vec3 cFlame = vec3(1.00, 0.72, 0.16);
        vec3 cGoldP = vec3(1.00, 0.94, 0.62);
        vec3 cWhite = vec3(1.00, 1.00, 0.98);

        float heat = clamp(limb * 0.92 + (plasma - 0.30) * 0.75, 0.0, 1.0);
        vec3 sunCol = mix(cSpot, cFlame, smoothstep(0.04, 0.32, heat));
        sunCol = mix(sunCol, cGoldP, smoothstep(0.28, 0.62, heat));
        sunCol = mix(sunCol, cWhite, smoothstep(0.54, 0.90, heat));

        // Blazing incandescent Fresnel chromosphere rim
        float fresnel = pow(1.0 - ndv, 2.2);
        sunCol += vec3(1.00, 0.88, 0.45) * fresnel * 1.85;
        col = sunCol * 3.8;
      }

      // Filmic HDR rolloff: Sun hits pure blazing #FFFFFF while preserving velvety dark outer rim
      col = 1.0 - exp(-col * 1.45);
      col = pow(max(col, 0.0), vec3(0.95));
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  class Solar3DStage {
    constructor(stageEl, canvasEl, pinsEl, callbacks) {
      this.stage = stageEl;
      this.canvas = canvasEl;
      this.pinsEl = pinsEl;
      this.cb = callbacks || {};

      this.hudCanvas = document.createElement('canvas');
      this.hudCanvas.className = 'solar-3d-canvas';
      this.hudCanvas.style.pointerEvents = 'none';
      this.stage.insertBefore(this.hudCanvas, this.pinsEl);
      this.hudCtx = this.hudCanvas.getContext('2d');

      this.defaultCam = { yaw: 0.14, pitch: 0.40, zoom: 1.0 };
      this.cam = { ...this.defaultCam };
      this.targetZoom = 1.0;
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
        zoom: gl.getUniformLocation(prog, 'u_zoom'),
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

      // Ctrl/Cmd + Wheel zooms 3D without hijacking normal vertical page scroll!
      this.stage.addEventListener('wheel', e => {
        if (!e.ctrlKey && !e.metaKey) return;
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.1 : 0.91;
        this.targetZoom = Math.max(0.55, Math.min(2.25, this.targetZoom * factor));
      }, { passive: false });
    }

    setExternalHover(id) {
      this.hoveredId = id || null;
      this.paused = Boolean(id);
    }

    zoomBy(factor) {
      this.targetZoom = Math.max(0.55, Math.min(2.25, this.targetZoom * factor));
    }

    resetView() {
      this.cam = { ...this.defaultCam };
      this.targetZoom = 1.0;
      this.vel = { yaw: 0, pitch: 0 };
    }

    setTheme() {}

    setData(sortedRows, metric, getLogoFn) {
      this.metric = metric;
      this.topScore = sortedRows.length ? sortedRows[0][metric] : 0;

      const initAngles = [Math.PI * 1.00, Math.PI * 0.87, Math.PI * 1.14, Math.PI * 0.76, Math.PI * 1.24, Math.PI * 0.94, Math.PI * 1.07, Math.PI * 0.68];

      this.models = sortedRows.map((row, idx) => {
        const val = Math.max(0, Math.min(100, Number(row[metric]) || 0));
        const r = scoreToRadius(val);
        const speed = 0.016 + (val / 100) * 0.026;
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
      const camDist = 8.4 / Math.max(0.45, this.cam.zoom);
      const cy = Math.cos(this.cam.yaw), sy = Math.sin(this.cam.yaw);
      const cp = Math.cos(this.cam.pitch), sp = Math.sin(this.cam.pitch);
      const tx = -2.15 * cy, ty = 0, tz = -2.15 * sy;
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
      const fov = 1.42;
      const sx = 0.5 * this.w + ((x / z) * fov) * this.h;
      const sy = 0.5 * this.h - ((y / z) * fov) * this.h;
      return { x: sx, y: sy, z, scale: (8.4 / z) };
    }

    drawHUD(basis, sunP) {
      const ctx = this.hudCtx;
      ctx.clearRect(0, 0, this.w, this.h);

      const ticks = [
        { s: 0, txt: '0%', col: 'rgba(168,162,158,0.62)' },
        { s: 25, txt: '25%', col: 'rgba(214,206,196,0.74)' },
        { s: 50, txt: '50%', col: 'rgba(245,240,232,0.88)' },
        { s: 75, txt: '75%', col: 'rgba(253,224,71,0.92)' },
        { s: 90, txt: '90%', col: '#fef9c3' }
      ];
      ctx.font = '600 10px "Roboto Mono", monospace';
      ctx.textAlign = 'center';
      for (const tk of ticks) {
        const p = this.project3D(-scoreToRadius(tk.s), 0, 0, basis);
        if (!p || p.x < 18 || p.x > this.w - 18 || p.y < 18 || p.y > this.h - 18) continue;
        ctx.fillStyle = tk.col;
        ctx.fillText(tk.txt, p.x, p.y - 6);
      }

      if (sunP && sunP.x > 0 && sunP.x < this.w && sunP.y > 0 && sunP.y < this.h) {
        ctx.font = '700 10.5px "Roboto Mono", monospace';
        ctx.fillStyle = '#fef08a';
        ctx.fillText('100% · DAYBREAK SUN ☀', sunP.x, sunP.y + 62 * Math.min(1.4, sunP.scale));
      }

      for (const m of this.models) {
        const isHov = this.hoveredId === m.row.id;
        ctx.beginPath();
        let moved = false;
        for (let k = 0; k <= 18; k++) {
          const a = m.angle - (k / 18) * 0.22;
          const p = this.project3D(m.r * Math.cos(a), 0, m.r * Math.sin(a), basis);
          if (!p) continue;
          if (!moved) { ctx.moveTo(p.x, p.y); moved = true; }
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = isHov ? 'rgba(253,224,71,0.95)' : 'rgba(245,222,179,0.34)';
        ctx.lineWidth = isHov ? 2.4 : 1.25;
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

      const progressPct = Math.round(Math.pow(Math.max(0, Math.min(1, this.topScore / 100)), DIFF_EXP) * 100);
      const remainPct = 100 - progressPct;
      const unit = this.metric === 'sr' ? '% SR' : ' PS';
      const label = `Top ${this.topScore.toFixed(1)}${unit} · Non-linear scale: ${remainPct}% of the frontier still unconquered`;
      ctx.font = '600 10.5px "Roboto Mono", monospace';
      const tw = ctx.measureText(label).width + 24;
      const bx = this.w - tw - 14;
      const by = this.h - 36;
      ctx.fillStyle = 'rgba(8, 12, 24, 0.78)';
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.45)';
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

      this.cam.zoom += (this.targetZoom - this.cam.zoom) * 0.14;

      if (!this.dragging) {
        this.cam.yaw += this.vel.yaw;
        this.cam.pitch = Math.max(0.10, Math.min(1.28, this.cam.pitch + this.vel.pitch));
        this.vel.yaw *= 0.92;
        this.vel.pitch *= 0.92;
      }

      if (!this.paused) {
        for (const m of this.models) m.angle += m.speed * dt;
      }

      if (this.gl) {
        const gl = this.gl;
        const hovModel = this.hoveredId ? this.models.find(x => x.row.id === this.hoveredId) : null;
        const leadR = this.models.length ? this.models[0].r : 0.0;
        gl.uniform2f(this.u.res, this.canvas.width, this.canvas.height);
        gl.uniform1f(this.u.time, this.time);
        gl.uniform1f(this.u.yaw, this.cam.yaw);
        gl.uniform1f(this.u.pitch, this.cam.pitch);
        gl.uniform1f(this.u.zoom, this.cam.zoom);
        gl.uniform1f(this.u.hoverR, hovModel ? hovModel.r : 0.0);
        gl.uniform1f(this.u.leadR, leadR);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }

      const basis = this.getCameraBasis();
      const sunP = this.project3D(0, 0, 0, basis);
      const sunZ = sunP ? sunP.z : 8.4;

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

        const depthScale = Math.max(0.68, Math.min(1.18, p.scale * 0.88));
        const isHov = this.hoveredId === m.row.id;
        const zIdx = isHov ? 50 : Math.max(2, Math.round(35 - p.z * 2.0));
        const lumBoost = 0.78 + (m.val / 100) * 0.35;
        const op = isHov ? 1 : (p.z > sunZ + 1.8 ? 0.68 : 1);

        el.style.left = `${p.x.toFixed(1)}px`;
        el.style.top = `${p.y.toFixed(1)}px`;
        el.style.zIndex = String(zIdx);
        el.style.opacity = String(op);
        el.style.filter = isHov ? 'brightness(1.12)' : `brightness(${lumBoost.toFixed(2)})`;
        el.style.transform = `translate(-50%, -19px) scale(${(isHov ? depthScale * 1.15 : depthScale).toFixed(3)})`;
      }

      this.drawHUD(basis, sunP);
      requestAnimationFrame(this.loop);
    }
  }

  window.Solar3DStage = Solar3DStage;
})();
