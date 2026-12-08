/* ==========================================================================
   HumanoidDojo — Before Daybreak · 4-Route Obsidian Peak Stage
   --------------------------------------------------------------------------
   - 5-stage strictly monotonic 16:9 obsidian-gold mountain plates
     (0 pure black -> 22 deep indigo -> 44 first light -> 72 twilight -> 100 dawn)
   - Screen-masked rotating fractal Milky Way + 460 orbiting stars (星河天明)
   - 4 distinct geological rock-hugging ascent ridges sharing 100 · FIRST LIGHT:
       * sim  (Main): West Arête          (outer-left sunlit skyline ridge)
       * dex  (Dex):  SW Central Buttress (inner-left golden spine)
       * tac  (Tac):  SE Obsidian Spur    (inner-right shadowed buttress)
       * real (Real): East Skyline Ridge  (outer-right silhouette ridge)
   - Unified champagne/molten-gold palette across ALL 4 routes (differentiated
     strictly by luminance & opacity: active ridge 100% radiant gold, inactive
     3 ridges quiet dimmed gold with clickable base-camp route badges)
   - 3D foreshortened elliptical radar rings + tapered vertical light pillars +
     60fps asynchronously twinkling climber headlamp star-beacons
   ========================================================================== */

(function () {
  const W = 1600;
  const H = 900;
  const CW = 1920;
  const CH = 1080;
  const SX = CW / W;
  const SY = CH / H;
  const APEX_X = 794.6;
  const APEX_Y = 272.5;
  const KEY_SCORES = [0, 22, 44, 72, 100];

  const ROUTES = {
    sim: {
      key: 'sim',
      short: 'MAIN',
      ridgeName: 'WEST ARÊTE',
      suiteName: 'HumanoidDojo-Main',
      badgeOffset: [0, 34],
      labelMode: 'split',
      tickSide: 'left',
      pts: [
        [0.0000,183.3,742.2],[0.0188,197.5,738.2],[0.0389,211.8,731.4],[0.0598,226.0,723.1],
        [0.0814,240.2,714.0],[0.1034,254.4,704.2],[0.1256,268.6,694.0],[0.1477,282.8,684.1],
        [0.1690,297.1,675.3],[0.1889,311.3,668.8],[0.2078,325.5,664.6],[0.2266,339.7,660.8],
        [0.2462,353.9,654.9],[0.2673,368.1,646.4],[0.2893,382.3,636.5],[0.3113,396.6,626.7],
        [0.3330,410.8,617.4],[0.3544,425.0,608.5],[0.3752,439.2,600.5],[0.3952,453.4,593.7],
        [0.4149,467.6,587.6],[0.4354,481.9,580.2],[0.4574,496.1,570.4],[0.4803,510.3,559.4],
        [0.5027,524.5,549.0],[0.5243,538.7,539.7],[0.5463,552.9,529.9],[0.5700,567.1,517.9],
        [0.5958,581.4,503.5],[0.6235,595.6,487.1],[0.6526,609.8,469.2],[0.6818,624.0,451.2],
        [0.7089,638.2,435.4],[0.7326,652.4,423.4],[0.7527,666.6,416.6],[0.7735,680.9,408.6],
        [0.7999,695.1,393.4],[0.8267,709.3,378.0],[0.8542,723.5,361.7],[0.8791,737.7,348.3],
        [0.9119,751.9,326.8],[0.9424,766.2,307.5],[0.9693,780.4,291.9],[1.0000,794.6,272.5]
      ]
    },
    dex: {
      key: 'dex',
      short: 'DEX',
      ridgeName: 'SW BUTTRESS',
      suiteName: 'HumanoidDojo-Dex',
      badgeOffset: [0, 34],
      labelMode: 'split',
      tickSide: 'left',
      pts: [
        [0.0000,438.0,822.0],[0.0233,451.3,812.1],[0.0465,464.6,802.4],[0.0698,477.8,792.5],
        [0.0930,491.0,782.5],[0.1163,504.1,772.4],[0.1395,516.9,762.0],[0.1628,529.5,751.2],
        [0.1860,541.7,740.2],[0.2093,553.8,728.8],[0.2326,565.7,717.4],[0.2558,577.5,705.8],
        [0.2791,589.3,694.2],[0.3023,601.0,682.7],[0.3256,612.9,671.1],[0.3488,624.8,659.7],
        [0.3721,636.8,648.3],[0.3953,648.7,636.9],[0.4186,660.6,625.4],[0.4419,672.4,613.8],
        [0.4651,684.1,602.1],[0.4884,695.6,590.3],[0.5116,707.1,578.4],[0.5349,718.6,566.6],
        [0.5581,730.1,554.7],[0.5814,741.4,542.6],[0.6047,752.5,530.4],[0.6279,763.2,517.8],
        [0.6512,773.4,504.8],[0.6744,782.7,491.1],[0.6977,790.9,476.8],[0.7209,797.9,461.8],
        [0.7442,803.8,446.4],[0.7674,809.0,430.7],[0.7907,812.9,414.7],[0.8140,815.4,398.3],
        [0.8372,817.0,381.9],[0.8605,818.8,365.5],[0.8837,821.1,349.1],[0.9070,821.2,332.6],
        [0.9302,817.0,316.7],[0.9535,810.1,301.7],[0.9767,802.4,287.1],[1.0000,794.6,272.5]
      ]
    },
    tac: {
      key: 'tac',
      short: 'TAC',
      ridgeName: 'SE OBSIDIAN SPUR',
      suiteName: 'HumanoidDojo-Tac',
      badgeOffset: [0, 34],
      labelMode: 'split-right-first',
      tickSide: 'right',
      pts: [
        [0.0000,1210.0,818.0],[0.0233,1195.9,809.1],[0.0465,1181.7,800.2],[0.0698,1167.6,791.3],
        [0.0930,1153.4,782.4],[0.1163,1139.3,773.5],[0.1395,1125.2,764.5],[0.1628,1111.2,755.4],
        [0.1860,1097.2,746.3],[0.2093,1083.2,737.2],[0.2326,1069.2,728.1],[0.2558,1055.2,718.9],
        [0.2791,1041.4,709.6],[0.3023,1027.8,699.9],[0.3256,1014.4,689.9],[0.3488,1001.3,679.5],
        [0.3721,988.3,669.0],[0.3953,975.5,658.3],[0.4186,963.0,647.2],[0.4419,951.1,635.5],
        [0.4651,939.8,623.1],[0.4884,929.5,610.0],[0.5116,920.3,596.1],[0.5349,912.0,581.6],
        [0.5581,904.4,566.7],[0.5814,897.3,551.6],[0.6047,890.5,536.3],[0.6279,883.8,521.0],
        [0.6512,877.6,505.5],[0.6744,871.9,489.8],[0.6977,866.7,473.9],[0.7209,861.9,457.9],
        [0.7442,857.4,441.8],[0.7674,853.6,425.6],[0.7907,850.4,409.2],[0.8140,847.4,392.7],
        [0.8372,844.3,376.3],[0.8605,840.5,360.1],[0.8837,836.4,343.9],[0.9070,831.3,328.0],
        [0.9302,824.3,312.8],[0.9535,815.1,298.9],[0.9767,805.0,285.6],[1.0000,794.6,272.5]
      ]
    },
    real: {
      key: 'real',
      short: 'REAL',
      ridgeName: 'EAST RIDGE',
      suiteName: 'HumanoidDojo-Real',
      badgeOffset: [-12, 36],
      labelMode: 'left-only',
      tickSide: 'right',
      pts: [
        [0.0000,1472.0,693.0],[0.0233,1456.9,680.5],[0.0465,1440.3,670.4],[0.0698,1421.2,667.2],
        [0.0930,1401.7,666.9],[0.1163,1383.3,661.1],[0.1395,1366.2,651.7],[0.1628,1350.5,640.0],
        [0.1860,1335.3,627.7],[0.2093,1320.4,615.0],[0.2326,1306.2,601.5],[0.2558,1290.7,590.0],
        [0.2791,1274.3,579.5],[0.3023,1255.8,576.6],[0.3256,1236.7,574.5],[0.3488,1217.8,574.5],
        [0.3721,1198.6,576.9],[0.3953,1179.6,574.7],[0.4186,1161.1,570.0],[0.4419,1147.3,556.5],
        [0.4651,1134.7,541.6],[0.4884,1121.1,527.5],[0.5116,1104.4,517.5],[0.5349,1089.5,504.9],
        [0.5581,1075.3,491.7],[0.5814,1058.0,483.2],[0.6047,1042.7,471.0],[0.6279,1026.7,459.8],
        [0.6512,1013.4,445.6],[0.6744,1002.3,429.6],[0.6977,985.5,426.1],[0.7209,966.2,423.7],
        [0.7442,948.1,416.4],[0.7674,932.5,406.0],[0.7907,920.8,389.2],[0.8140,908.5,374.1],
        [0.8372,896.6,359.0],[0.8605,884.2,343.4],[0.8837,868.0,334.0],[0.9070,852.3,323.0],
        [0.9302,836.0,314.0],[0.9535,821.8,301.0],[0.9767,809.9,284.0],[1.0000,794.6,272.5]
      ]
    }
  };

  const ROUTE_KEYS = ['sim', 'dex', 'tac', 'real'];

  function assetUrl(rel) {
    const base = window.ASSET_BASE || '';
    return base + rel;
  }

  function loadImg(src) {
    return new Promise((res, rej) => {
      const im = new Image();
      im.onload = () => res(im);
      im.onerror = rej;
      im.src = src;
    });
  }

  function routePoint(trackKey, t) {
    const route = (ROUTES[trackKey] || ROUTES.sim).pts;
    const tc = Math.max(0, Math.min(1, t));
    for (let i = 0; i < route.length - 1; i++) {
      const a = route[i];
      const b = route[i + 1];
      if (tc >= a[0] && tc <= b[0]) {
        const f = (tc - a[0]) / Math.max(1e-5, b[0] - a[0]);
        return [a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
      }
    }
    const last = route[route.length - 1];
    return [last[1], last[2]];
  }

  function routeTangent(trackKey, t) {
    const t0 = Math.max(0, t - 0.015);
    const t1 = Math.min(1, t + 0.015);
    const [x0, y0] = routePoint(trackKey, t0);
    const [x1, y1] = routePoint(trackKey, t1);
    const len = Math.hypot(x1 - x0, y1 - y0) || 1;
    return [(x1 - x0) / len, (y1 - y0) / len];
  }

  function toneFor(val, topVal) {
    const ratio = topVal > 0 ? Math.max(0, Math.min(1, val / Math.max(20, topVal))) : 0;
    if (ratio < 0.72) {
      const u = ratio / 0.72;
      const v = Math.round(156 + 64 * u);
      return [`rgb(${v},${v},${Math.min(255, v + 4)})`, 0.70 + 0.22 * u];
    }
    const u = (ratio - 0.72) / 0.28;
    return [
      `rgb(${Math.round(220 + 32 * u)},${Math.round(212 + 16 * u)},${Math.round(196 - 42 * u)})`,
      0.92 + 0.08 * u
    ];
  }

  function phaseLabel(s) {
    if (s < 14) return 'Midnight · Starlight Over Obsidian Peak';
    if (s < 34) return 'Pre-Dawn · Deep Indigo Horizon';
    if (s < 56) return 'First Light · Summit Kissed by Dawn';
    if (s < 84) return 'Alpine Twilight · Gold Descending the Ridges';
    return 'Daybreak · Horizon Ablaze';
  }

  function buildOrbitStars() {
    const arr = [];
    let sd = 20261208;
    const rnd = () => {
      sd = (sd * 16807) % 2147483647;
      return (sd - 1) / 2147483646;
    };
    for (let i = 0; i < 460; i++) {
      const rad = 90 + rnd() * 1720;
      const ang = rnd() * Math.PI * 2;
      const bright = i < 14;
      const size = bright ? 1.2 + rnd() * 0.45 : 0.45 + Math.pow(rnd(), 3.2) * 1.05;
      const baseA = bright ? 0.72 + rnd() * 0.22 : 0.22 + Math.pow(rnd(), 2.0) * 0.6;
      const fadeOut = 48 + baseA * 26;
      const spd = 0.9 + rnd() * 2.1;
      const ph = rnd() * Math.PI * 2;
      const tc = rnd();
      const col = tc < 0.36 ? '192,216,255' : tc < 0.8 ? '246,246,252' : '255,230,188';
      arr.push({ rad, ang, size, baseA, fadeOut, spd, ph, col, bright });
    }
    return arr;
  }

  function relaxY(arr, minGap, yMin, yMax) {
    if (arr.length <= 1) return;
    for (let k = 0; k < 80; k++) {
      for (let i = 0; i < arr.length - 1; i++) {
        const dy = arr[i + 1].ly - arr[i].ly;
        if (dy < minGap) {
          const push = (minGap - dy) * 0.52;
          arr[i].ly -= push * 0.46;
          arr[i + 1].ly += push * 0.54;
        }
      }
      for (let i = 0; i < arr.length; i++) {
        if (arr[i].ly < yMin) arr[i].ly = yMin;
        if (arr[i].ly > yMax) arr[i].ly = yMax;
      }
    }
  }

  class ObsidianDaybreakStage {
    constructor(stageEl, canvasEl, pinsEl, opts = {}) {
      this.stageEl = stageEl;
      this.canvasEl = canvasEl;
      this.pinsEl = pinsEl;
      this.opts = opts;

      this.track = 'sim';
      this.tacHand = 'dex3';
      this.metric = 'score';
      this.rows = [];
      this.nodes = [];
      this.allTrackTops = { sim: 44.0, dex: 45.6, tac: 34.8, real: 20.0 };
      this.getLogoFn = () => '';

      this.hoveredId = null;
      this.lockedId = null;
      this.lockedVal = null;
      this._lastNotifiedScore = -1;
      this.topVal = 44.0;
      this.targetScore = 44.0;
      this.displayScore = 44.0;
      this.previewPlaying = false;
      this.previewScore = 44.0;
      this.previewPause = 0;
      this.trailStyle = 'c'; // 3D tapered ribbon only
      this.skyMode = 'stars';

      this.fullImgs = {};
      this.skyMaskImg = null;
      this.mwImg = null;
      this.assetsReady = false;

      this.orbitStars = buildOrbitStars();
      this.POLE_X = 280;
      this.POLE_Y = -130;

      // Setup main 16:9 HD canvas
      if (this.canvasEl) {
        this.canvasEl.width = CW;
        this.canvasEl.height = CH;
        this.canvasEl.style.display = 'block';
        this.ctx = this.canvasEl.getContext('2d');
      }

      // Offscreen starfield canvas (logical 1600x900)
      this.starCanvas = document.createElement('canvas');
      this.starCanvas.width = W;
      this.starCanvas.height = H;
      this.sctx = this.starCanvas.getContext('2d');

      // Remove legacy static img if present
      if (this.stageEl) {
        const legacyBg = this.stageEl.querySelector('.db2d-bg');
        if (legacyBg) legacyBg.remove();
        const legacyHint = this.stageEl.querySelector('.solar-3d-hint');
        if (legacyHint) legacyHint.style.display = 'none';
      }

      // Create SVG overlay (summit badge, altitude ticks, leader elbows)
      this.svgEl = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      this.svgEl.setAttribute('class', 'db2d-svg');
      this.svgEl.setAttribute('viewBox', `0 0 ${W} ${H}`);
      this.svgEl.setAttribute('preserveAspectRatio', 'xMidYMid slice');
      if (this.stageEl) this.stageEl.insertBefore(this.svgEl, this.pinsEl);

      // Build persistent HUD elements (top-left masthead, top-right readout, bottom-right mini dock)
      this._buildStaticHud();
      this._loadAssets();
      this._startLoop();
    }

    _buildStaticHud() {
      if (!this.stageEl) return;
      const oldHud = this.stageEl.querySelector('.db-hud-layer');
      if (oldHud) oldHud.remove();

      const hud = document.createElement('div');
      hud.className = 'db-hud-layer';
      hud.innerHTML = `
        <div class="db-masthead">
          <div class="db-mh-eyebrow" id="db-mh-eyebrow">BEFORE DAYBREAK · WEST ARÊTE</div>
          <div class="db-mh-title" id="db-mh-title">HUMANOIDDOJO-MAIN</div>
          <div class="db-mh-sub" id="db-mh-sub">FOUR ASCENT ROUTES · ONE 100% SUMMIT</div>
        </div>
        <div class="db-status-top">
          <div class="db-score-big"><span id="db-score-num">44.0</span><span class="db-unit" id="db-score-unit">PS</span></div>
          <div class="db-phase-txt" id="db-phase-txt">First Light · Summit Kissed by Dawn</div>
        </div>
        <div class="db-mini-dock" aria-label="Visualization controls">
          <button type="button" class="db-dock-btn" id="db-preview-btn" title="Animate dawn 0 → 100 along this ridge">▶ Dawn 0→100</button>
        </div>
      `;
      this.stageEl.appendChild(hud);

      this.elEyebrow = hud.querySelector('#db-mh-eyebrow');
      this.elTitle = hud.querySelector('#db-mh-title');
      this.elSub = hud.querySelector('#db-mh-sub');
      this.elScoreNum = hud.querySelector('#db-score-num');
      this.elScoreUnit = hud.querySelector('#db-score-unit');
      this.elPhaseTxt = hud.querySelector('#db-phase-txt');
      this.elPreviewBtn = hud.querySelector('#db-preview-btn');

      if (this.elPreviewBtn) {
        this.elPreviewBtn.addEventListener('click', () => {
          this.previewPlaying = !this.previewPlaying;
          if (this.previewPlaying) {
            this.previewScore = 0;
            this.previewPause = 0;
            this.elPreviewBtn.classList.add('active');
            this.elPreviewBtn.textContent = '⏸ Live SOTA';
          } else {
            const rest = this.getRestingScore();
            this.targetScore = rest;
            this._updateHudText(rest);
            this.elPreviewBtn.classList.remove('active');
            this.elPreviewBtn.textContent = '▶ Dawn 0→100';
          }
        });
      }
    }

    _loadAssets() {
      const ver = '20261208b';
      const loaders = [
        ...KEY_SCORES.map(s =>
          loadImg(assetUrl(`assets/daybreak/full_s${String(s).padStart(3, '0')}.jpg?v=${ver}`))
            .then(im => { this.fullImgs[s] = im; })
            .catch(() => {})
        ),
        loadImg(assetUrl(`assets/daybreak/sky_mask.png?v=${ver}`))
          .then(im => { this.skyMaskImg = im; })
          .catch(() => {}),
        loadImg(assetUrl(`assets/daybreak/milky_way_fractal_1600.png?v=${ver}`))
          .then(im => { this.mwImg = im; })
          .catch(() => {})
      ];
      Promise.all(loaders).then(() => {
        this.assetsReady = true;
        this.displayScore = this.targetScore;
        this._drawFrame(2.2, 0.016);
      });
    }

    _unitText() {
      return this.track === 'real' || this.metric === 'sr' ? '% SR' : 'PS';
    }

    _fmtScore(val, trackKey) {
      const tKey = trackKey || this.track;
      const isPct = tKey === 'real' || this.metric === 'sr';
      return `${Number(val).toFixed(1)}${isPct ? '%' : ''}`;
    }

    _updateHudText(val) {
      const routeMeta = ROUTES[this.track] || ROUTES.sim;
      const handTag = this.track === 'tac' ? (this.tacHand === 'wuji' ? ' · WUJI HAND' : ' · DEX3-1') : '';
      if (this.elEyebrow) this.elEyebrow.textContent = `BEFORE DAYBREAK · ${routeMeta.ridgeName}${handTag}`;
      if (this.elTitle) this.elTitle.textContent = routeMeta.suiteName.toUpperCase();
      if (this.elSub) {
        const rem = Math.max(0, 100 - val).toFixed(1);
        this.elSub.textContent = val >= 99.5
          ? 'DAYBREAK REACHED · 100.0% SUMMIT'
          : `NOT YET DAYLIGHT · ${rem}% TO FIRST LIGHT`;
      }
      if (this.elScoreNum) this.elScoreNum.textContent = Number(val).toFixed(1);
      if (this.elScoreUnit) this.elScoreUnit.textContent = this._unitText();
      if (this.elPhaseTxt) this.elPhaseTxt.textContent = phaseLabel(val);
    }

    setData(sortedRows, metric, getLogoFn, ctxInfo = {}) {
      this.rows = Array.isArray(sortedRows) ? [...sortedRows] : [];
      this.metric = metric || 'score';
      this.getLogoFn = typeof getLogoFn === 'function' ? getLogoFn : () => '';
      if (ctxInfo.track && ROUTES[ctxInfo.track]) this.track = ctxInfo.track;
      if (ctxInfo.tacHand) this.tacHand = ctxInfo.tacHand;
      if (ctxInfo.allTrackTops) {
        this.allTrackTops = { ...this.allTrackTops, ...ctxInfo.allTrackTops };
      }

      this.hoveredId = null;
      this.lockedId = null;
      this.lockedVal = null;
      this.topVal = this.rows.length ? Math.max(0, Math.min(100, Number(this.rows[0][this.metric]) || 0)) : 0;
      this.allTrackTops[this.track] = this.topVal;

      if (this.previewPlaying) {
        this.previewPlaying = false;
        if (this.elPreviewBtn) {
          this.elPreviewBtn.classList.remove('active');
          this.elPreviewBtn.textContent = '▶ Dawn 0→100';
        }
      }
      this.targetScore = this.topVal;
      this._updateHudText(this.topVal);
      this._computeNodes();
      this._renderOverlayDom();
      if (this.assetsReady) {
        this.displayScore = this.targetScore;
        this._drawFrame(2.2, 0.016);
      } else if (this.opts.onScoreFrame) {
        this.opts.onScoreFrame(this.targetScore);
      }
    }

    getRestingScore() {
      return typeof this.lockedVal === 'number' ? this.lockedVal : this.topVal;
    }

    setLockedModel(id) {
      if (!id) {
        this.lockedId = null;
        this.lockedVal = null;
      } else {
        const hit = this.nodes.find(n => n.row.id === id);
        if (hit) {
          this.lockedId = hit.row.id;
          this.lockedVal = hit.val;
        } else {
          this.lockedId = null;
          this.lockedVal = null;
        }
      }
      if (this.previewPlaying) {
        this.previewPlaying = false;
        if (this.elPreviewBtn) {
          this.elPreviewBtn.classList.remove('active');
          this.elPreviewBtn.textContent = '▶ Dawn 0→100';
        }
      }
      const rest = this.getRestingScore();
      if (!this.hoveredId) {
        this.targetScore = rest;
        this._updateHudText(rest);
      }
      this._setHoverState(this.hoveredId, false);
    }

    _computeNodes() {
      const routeMeta = ROUTES[this.track] || ROUTES.sim;
      const n = this.rows.length;
      if (!n) {
        this.nodes = [];
        return;
      }

      // First compute raw ridge coordinates & detect exact/near ties (e.g. Real 20/20/20)
      const items = this.rows.map((row, idx) => {
        const val = Math.max(0, Math.min(100, Number(row[this.metric]) || 0));
        return {
          row,
          rank: idx + 1,
          val,
          spd1: 2.0 + ((idx * 0.43) % 1.3),
          spd2: 4.5 + ((idx * 0.67) % 1.9),
          ph1: (idx * 1.17) % (Math.PI * 2),
          ph2: (idx * 2.09) % (Math.PI * 2)
        };
      });

      // Group ties (within 0.45 score pts) to spread headlamps gracefully as a rope-team bivouac
      let gi = 0;
      while (gi < items.length) {
        let gj = gi + 1;
        while (gj < items.length && Math.abs(items[gj].val - items[gi].val) < 0.45) gj++;
        const count = gj - gi;
        for (let k = gi; k < gj; k++) {
          const tBase = items[k].val / 100;
          const [rx, ry] = routePoint(this.track, tBase);
          if (count > 1) {
            const offsetIdx = k - gi - (count - 1) / 2;
            const [tx, ty] = routeTangent(this.track, tBase);
            // Order rank 1 highest (smallest y), rank 2 middle, rank 3 lowest along ridge
            const upSign = ty < 0 ? -1 : 1;
            const along = offsetIdx * upSign * 11.5;
            const nx = -ty;
            const ny = tx;
            items[k].bx = rx + tx * along + nx * (offsetIdx * 3.5);
            items[k].by = ry + ty * along + ny * (offsetIdx * 3.5);
          } else {
            items[k].bx = rx;
            items[k].by = ry;
          }
        }
        gi = gj;
      }

      // Assign label side per ridge geometry so labels NEVER clip edges or crowd each other
      const leftItems = [];
      const rightItems = [];
      items.forEach((it, idx) => {
        const isTop = it.rank === 1;
        let side = 'left';
        if (routeMeta.labelMode === 'left-only') {
          // East Ridge sits near right frame edge -> place all labels cleanly to the left over dark interior slope
          side = 'left';
        } else if (routeMeta.labelMode === 'tac-clean') {
          // SE Spur: #1 leader sits cleanly on upper-right (well above REAL pill), remaining models sit left in open dark chasm
          side = isTop && it.by < 700 ? 'right' : 'left';
        } else if (routeMeta.labelMode === 'split-right-first') {
          side = idx % 2 === 0 ? 'right' : 'left';
        } else {
          side = idx % 2 === 0 ? 'left' : 'right';
        }

        // Guard against horizontal clipping near canvas borders
        if (side === 'right' && it.bx > 1255) side = 'left';
        if (side === 'left' && it.bx < 245) side = 'right';

        it.side = side;
        if (side === 'left') {
          const dx = routeMeta.labelMode === 'left-only'
            ? (isTop ? 132 : 112)
            : routeMeta.labelMode === 'tac-clean'
              ? 104
              : (isTop ? 128 : 104);
          it.lx = Math.max(248, it.bx - dx);
          it.ly = it.by - (isTop ? 40 : 18);
          leftItems.push(it);
        } else {
          const dx = isTop ? 108 : 96;
          it.lx = Math.min(1320, it.bx + dx);
          it.ly = it.by + (routeMeta.labelMode === 'tac-clean' ? -24 : (isTop ? 22 : 34));
          rightItems.push(it);
        }
      });

      // Sort top-to-bottom preserving rank order on ties before vertical collision relaxation
      leftItems.sort((a, b) => (Math.abs(a.ly - b.ly) < 6 ? a.rank - b.rank : a.ly - b.ly));
      rightItems.sort((a, b) => (Math.abs(a.ly - b.ly) < 6 ? a.rank - b.rank : a.ly - b.ly));

      const gapLeft = leftItems.length >= 5 ? 56 : 60;
      const gapRight = rightItems.length >= 4 ? 56 : 62;
      relaxY(leftItems, gapLeft, 210, 770);
      relaxY(rightItems, gapRight, 230, 770);

      this.nodes = items;
    }

    _renderOverlayDom() {
      if (!this.svgEl || !this.pinsEl) return;
      const routeMeta = ROUTES[this.track] || ROUTES.sim;
      const unitShort = this._unitText();

      // 1. SVG Summit marker + active route altitude ticks + crisp leader elbows
      let svgHtml = `
        <polygon points="${(APEX_X - 6).toFixed(1)},${(APEX_Y - 62).toFixed(1)} ${(APEX_X + 6).toFixed(1)},${(APEX_Y - 62).toFixed(1)} ${APEX_X.toFixed(1)},${(APEX_Y - 51).toFixed(1)}"
          fill="rgba(255,224,142,0.94)" stroke="rgba(255,248,220,0.96)" stroke-width="0.9"/>
        <text x="${APEX_X.toFixed(1)}" y="${(APEX_Y - 74).toFixed(1)}" fill="rgba(255,244,210,0.98)" font-family="Consolas,var(--font-mono),monospace" font-size="11.5" font-weight="600" letter-spacing="0.28em" text-anchor="middle">100 · FIRST LIGHT</text>
      `;

      // Subtle 00 · BASE CAMP label at the foot of the active ridge only
      const [bx0, by0] = routePoint(this.track, 0);
      const baseAnchor = this.track === 'real' ? 'end' : (this.track === 'sim' ? 'start' : 'middle');
      const baseX = this.track === 'real' ? bx0 - 4 : (this.track === 'sim' ? bx0 - 6 : bx0);
      svgHtml += `
        <text x="${baseX.toFixed(1)}" y="${(by0 + 28).toFixed(1)}" fill="rgba(210,214,224,0.62)" font-family="Consolas,var(--font-mono),monospace" font-size="9.5" letter-spacing="0.22em" text-anchor="${baseAnchor}">00 · BASE CAMP</text>
      `;

      // Altitude ticks (60, 80) along active ridge
      [60, 80].forEach(pct => {
        const [tx, ty] = routePoint(this.track, pct / 100);
        if (routeMeta.tickSide === 'left') {
          svgHtml += `
            <line x1="${(tx - 11).toFixed(1)}" y1="${ty.toFixed(1)}" x2="${(tx - 3).toFixed(1)}" y2="${ty.toFixed(1)}" stroke="rgba(248,220,152,0.62)" stroke-width="0.9"/>
            <text x="${(tx - 16).toFixed(1)}" y="${(ty + 3.5).toFixed(1)}" fill="rgba(248,220,152,0.72)" font-family="Consolas,var(--font-mono),monospace" font-size="10" letter-spacing="0.16em" text-anchor="end">${pct}</text>
          `;
        } else {
          svgHtml += `
            <line x1="${(tx + 3).toFixed(1)}" y1="${ty.toFixed(1)}" x2="${(tx + 11).toFixed(1)}" y2="${ty.toFixed(1)}" stroke="rgba(248,220,152,0.62)" stroke-width="0.9"/>
            <text x="${(tx + 16).toFixed(1)}" y="${(ty + 3.5).toFixed(1)}" fill="rgba(248,220,152,0.72)" font-family="Consolas,var(--font-mono),monospace" font-size="10" letter-spacing="0.16em" text-anchor="start">${pct}</text>
          `;
        }
      });

      // Leader elbows for active track's models
      this.nodes.forEach(it => {
        const [col, op] = toneFor(it.val, this.topVal);
        const isTop = it.rank === 1;
        const isLeft = it.side === 'left';
        const lx = isLeft ? Math.min(it.lx, it.bx - 36) : Math.max(it.lx, it.bx + 40);
        const ex = isLeft ? it.bx - 24 : it.bx + 26;
        const endX = isLeft ? lx + 10 : lx - 10;
        it._finalLx = lx;
        svgHtml += `
          <path class="db-leader-elbow" data-elbow-id="${it.row.id}"
            d="M ${it.bx.toFixed(1)} ${it.by.toFixed(1)} L ${ex.toFixed(1)} ${it.ly.toFixed(1)} L ${endX.toFixed(1)} ${it.ly.toFixed(1)}"
            fill="none" stroke="${col}" stroke-width="${isTop ? 1.05 : 0.7}" stroke-opacity="${(op * 0.72).toFixed(2)}"/>
        `;
      });

      this.svgEl.innerHTML = svgHtml;

      // 2. HTML overlay layer: active track's clickable headlamp hit-targets & crisp two-line typographic labels
      this.pinsEl.innerHTML = '';

      // Active track's clickable headlamp hit-targets & crisp two-line typographic labels
      this.nodes.forEach(it => {
        const [col] = toneFor(it.val, this.topVal);
        const isTop = it.rank === 1;
        const isLeft = it.side === 'left';
        const rk = String(it.rank).padStart(2, '0');
        const logoUrl = this.getLogoFn(it.row.id);

        // Invisible clickable beacon star hit-target right on the ridge
        const hit = document.createElement('button');
        hit.type = 'button';
        hit.className = `db-beacon-hit${isTop ? ' is-leader' : ''}`;
        hit.dataset.modelId = it.row.id;
        hit.style.left = `${(it.bx / W) * 100}%`;
        hit.style.top = `${(it.by / H) * 100}%`;
        hit.setAttribute('aria-label', `#${it.rank} ${it.row.model} — ${it.val.toFixed(1)} ${unitShort}`);
        this._wireModelInteractive(hit, it);
        this.pinsEl.appendChild(hit);

        // Two-line typographic label (refined National Geographic style + subtle 14px circular emblem)
        const lbl = document.createElement('button');
        lbl.type = 'button';
        lbl.className = `db-ridge-lbl ${isLeft ? 'align-right' : 'align-left'}${isTop ? ' is-leader' : ''}`;
        lbl.dataset.modelId = it.row.id;
        lbl.style.left = `${(it._finalLx / W) * 100}%`;
        lbl.style.top = `${(it.ly / H) * 100}%`;
        lbl.style.setProperty('--col', col);

        const logoMarkup = logoUrl
          ? `<span class="db-lbl-logo"><img src="${logoUrl}" alt="" /></span>`
          : '';
        const nameRow = isLeft
          ? `<span class="db-lbl-name-row"><span class="db-lbl-nm">${it.row.model}</span>${logoMarkup}</span>`
          : `<span class="db-lbl-name-row">${logoMarkup}<span class="db-lbl-nm">${it.row.model}</span></span>`;

        lbl.innerHTML = `<span class="db-lbl-meta">${rk} · ${it.val.toFixed(1)} ${unitShort}</span>${nameRow}`;
        this._wireModelInteractive(lbl, it);
        this.pinsEl.appendChild(lbl);
      });
    }

    _wireModelInteractive(el, node) {
      el.addEventListener('mouseenter', () => {
        this._setHoverState(node.row.id, true);
        if (!this.previewPlaying) {
          this.targetScore = node.val;
          this._updateHudText(node.val);
        }
        if (this.opts.onHover) {
          this.opts.onHover(node.row, node.rank, (node.bx / W) * 100, (node.by / H) * 100);
        }
      });
      el.addEventListener('mouseleave', () => {
        this._setHoverState(null, true);
        const rest = this.getRestingScore();
        if (!this.previewPlaying) {
          this.targetScore = rest;
          this._updateHudText(rest);
        }
        if (this.opts.onLeave) {
          this.opts.onLeave(rest);
        }
      });
      el.addEventListener('click', () => {
        if (this.opts.onClick) this.opts.onClick(node.row);
      });
    }

    _setHoverState(id, syncTable) {
      this.hoveredId = id || null;
      const activeId = this.hoveredId || this.lockedId;
      if (this.pinsEl) {
        this.pinsEl.querySelectorAll('.db-ridge-lbl').forEach(el => {
          const mid = el.dataset.modelId;
          el.classList.toggle('is-hovered', Boolean(activeId && mid === activeId));
          el.classList.toggle('is-dimmed', Boolean(activeId && mid !== activeId));
        });
      }
      if (this.svgEl) {
        this.svgEl.querySelectorAll('.db-leader-elbow').forEach(path => {
          const mid = path.dataset.elbowId;
          path.style.opacity = !activeId ? '' : mid === activeId ? '1' : '0.24';
        });
      }
      if (syncTable) {
        document.querySelectorAll('tr[data-row-id]').forEach(tr => {
          tr.classList.toggle('row-stage-hover', Boolean(id && tr.dataset.rowId === id));
        });
      }
    }

    setExternalHover(id) {
      this._setHoverState(id, false);
      if (this.previewPlaying) return;
      if (id) {
        const hit = this.nodes.find(n => n.row.id === id);
        if (hit) {
          this.targetScore = hit.val;
          this._updateHudText(hit.val);
          if (this.opts.onHover) {
            this.opts.onHover(hit.row, hit.rank, (hit.bx / W) * 100, (hit.by / H) * 100);
          }
          return;
        }
      }
      const rest = this.getRestingScore();
      this.targetScore = rest;
      this._updateHudText(rest);
      if (this.opts.onLeave) this.opts.onLeave(rest);
    }

    resetView() {
      this.previewPlaying = false;
      this.lockedId = null;
      this.lockedVal = null;
      this.targetScore = this.topVal;
      this._setHoverState(null, true);
      if (this.elPreviewBtn) {
        this.elPreviewBtn.classList.remove('active');
        this.elPreviewBtn.textContent = '▶ Dawn 0→100';
      }
      this._updateHudText(this.topVal);
    }

    zoomBy() {}

    /* ----------------------------------------------------------------------
       Canvas 60fps Renderer (Unified Obsidian-Gold 4-Route Engine)
       ---------------------------------------------------------------------- */
    _drawVerticalPillar(x, y, height, baseW, intensity) {
      const ctx = this.ctx;
      const cx = x * SX;
      const cy = y * SY;
      const h = height * SY;
      const bw = baseW * SX;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      const lgW = ctx.createLinearGradient(cx, cy, cx, cy - h);
      lgW.addColorStop(0.0, `rgba(255,216,120,${(0.55 * intensity).toFixed(3)})`);
      lgW.addColorStop(0.35, `rgba(255,196,88,${(0.22 * intensity).toFixed(3)})`);
      lgW.addColorStop(1.0, 'rgba(255,196,88,0)');
      ctx.fillStyle = lgW;
      ctx.beginPath();
      ctx.moveTo(cx - bw * 2.4, cy);
      ctx.lineTo(cx + bw * 2.4, cy);
      ctx.lineTo(cx + bw * 0.25, cy - h);
      ctx.lineTo(cx - bw * 0.25, cy - h);
      ctx.closePath();
      ctx.fill();

      const lgC = ctx.createLinearGradient(cx, cy, cx, cy - h);
      lgC.addColorStop(0.0, `rgba(255,254,242,${(0.96 * intensity).toFixed(3)})`);
      lgC.addColorStop(0.45, `rgba(255,232,162,${(0.62 * intensity).toFixed(3)})`);
      lgC.addColorStop(1.0, 'rgba(255,232,162,0)');
      ctx.strokeStyle = lgC;
      ctx.lineWidth = Math.max(1.2, bw * 0.65);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx, cy - h);
      ctx.stroke();
      ctx.restore();
    }

    _draw3DHorizontalRings(x, y, rxBase, tSec, intensity) {
      const ctx = this.ctx;
      const cx = x * SX;
      const cy = y * SY;
      const tilt = this.track === 'tac' || this.track === 'real' ? 0.06 : -0.06;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.translate(cx, cy);
      ctx.rotate(tilt);

      const rg = ctx.createRadialGradient(0, 0, 0, 0, 0, rxBase * 1.15 * SX);
      rg.addColorStop(0.0, `rgba(255,210,110,${(0.36 * intensity).toFixed(3)})`);
      rg.addColorStop(0.45, `rgba(255,164,58,${(0.14 * intensity).toFixed(3)})`);
      rg.addColorStop(1.0, 'rgba(255,164,58,0)');
      ctx.save();
      ctx.scale(1.0, 0.34);
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(0, 0, rxBase * 1.15 * SX, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      const rx1 = rxBase * 0.56 * SX;
      const ry1 = rx1 * 0.33;
      ctx.strokeStyle = `rgba(255,222,146,${(0.54 * intensity).toFixed(3)})`;
      ctx.lineWidth = 1.2 * SX;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx1, ry1, 0, 0, Math.PI * 2);
      ctx.stroke();

      const rx2 = rxBase * 0.96 * SX;
      const ry2 = rx2 * 0.33;
      ctx.strokeStyle = `rgba(255,186,98,${(0.38 * intensity).toFixed(3)})`;
      ctx.lineWidth = 1.5 * SX;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx2, ry2, 0, 0, Math.PI * 2);
      ctx.stroke();

      const ph = (tSec * 0.42) % 1.0;
      const rxP = rxBase * (0.35 + ph * 0.95) * SX;
      const ryP = rxP * 0.33;
      const pA = (1.0 - ph) * 0.56 * intensity;
      ctx.strokeStyle = `rgba(255,232,168,${pA.toFixed(3)})`;
      ctx.lineWidth = 1.35 * SX;
      ctx.beginPath();
      ctx.ellipse(0, 0, rxP, ryP, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    _drawBeacon(x, y, baseR, twinkle, pulsePhase, isGold, intensity) {
      const ctx = this.ctx;
      const cx = x * SX;
      const cy = y * SY;
      const r0 = baseR * SX;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      const glowR = r0 * (6.4 + 2.5 * twinkle);
      const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, glowR);
      if (isGold) {
        rg.addColorStop(0.0, `rgba(255,253,238,${(0.98 * intensity).toFixed(3)})`);
        rg.addColorStop(0.18, `rgba(254,220,138,${(0.62 * twinkle * intensity).toFixed(3)})`);
        rg.addColorStop(0.52, `rgba(235,172,76,${(0.20 * twinkle * intensity).toFixed(3)})`);
        rg.addColorStop(1.0, 'rgba(235,172,76,0)');
      } else {
        rg.addColorStop(0.0, `rgba(255,252,242,${(0.94 * intensity).toFixed(3)})`);
        rg.addColorStop(0.22, `rgba(246,228,186,${(0.46 * twinkle * intensity).toFixed(3)})`);
        rg.addColorStop(0.55, `rgba(220,182,110,${(0.14 * twinkle * intensity).toFixed(3)})`);
        rg.addColorStop(1.0, 'rgba(220,182,110,0)');
      }
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(cx, cy, glowR, 0, Math.PI * 2);
      ctx.fill();

      const ringT = pulsePhase % 1.0;
      const ringR = r0 * (2.5 + ringT * 5.4);
      const ringA = (1.0 - ringT) * (isGold ? 0.45 : 0.26) * intensity;
      ctx.strokeStyle = isGold
        ? `rgba(252,226,156,${ringA.toFixed(3)})`
        : `rgba(246,226,178,${ringA.toFixed(3)})`;
      ctx.lineWidth = (isGold ? 0.95 : 0.7) * SX;
      ctx.beginPath();
      ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
      ctx.stroke();

      const rayL = r0 * (3.6 + 3.4 * twinkle);
      const rayA = (0.50 + 0.44 * twinkle) * intensity;
      const drawRay = (x0, y0, x1, y1, w) => {
        const lg = ctx.createLinearGradient(x0, y0, x1, y1);
        const cStr = isGold
          ? `rgba(255,240,192,${rayA.toFixed(3)})`
          : `rgba(255,246,222,${rayA.toFixed(3)})`;
        lg.addColorStop(0, 'rgba(255,255,255,0)');
        lg.addColorStop(0.5, cStr);
        lg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.strokeStyle = lg;
        ctx.lineWidth = w * SX;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      };
      drawRay(cx - rayL, cy, cx + rayL, cy, isGold ? 1.15 : 0.85);
      drawRay(cx, cy - rayL, cx, cy + rayL, isGold ? 1.15 : 0.85);
      const dL = rayL * 0.44;
      drawRay(cx - dL, cy - dL, cx + dL, cy + dL, 0.55);
      drawRay(cx - dL, cy + dL, cx + dL, cy - dL, 0.55);

      ctx.fillStyle = isGold ? '#fffef5' : '#fffdf8';
      ctx.globalAlpha = Math.min(1.0, (0.86 + 0.14 * twinkle) * intensity);
      ctx.beginPath();
      ctx.arc(cx, cy, r0 * (0.78 + 0.24 * twinkle), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    _drawInactiveRoute(trackKey, tSec, idx) {
      const ctx = this.ctx;
      const route = ROUTES[trackKey].pts;
      const topSc = Math.max(0, Math.min(100, this.allTrackTops[trackKey] ?? 0));
      const tMax = topSc / 100;

      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Full dimmed champagne-gold dashed route (same hue, low luminance!)
      ctx.strokeStyle = 'rgba(244,214,148,0.16)';
      ctx.lineWidth = 1.15 * SX;
      ctx.setLineDash([3.5 * SX, 8.0 * SX]);
      ctx.beginPath();
      for (let i = 0; i < route.length; i++) {
        const px = route[i][1] * SX;
        const py = route[i][2] * SY;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Dimmed warm-gold climbed segment up to that track's #1 SOTA
      if (tMax > 0.005) {
        const N = Math.max(10, Math.round(tMax * 48));
        ctx.beginPath();
        for (let i = 0; i <= N; i++) {
          const [px, py] = routePoint(trackKey, (i / N) * tMax);
          if (i === 0) ctx.moveTo(px * SX, py * SY);
          else ctx.lineTo(px * SX, py * SY);
        }
        ctx.strokeStyle = 'rgba(255,204,108,0.14)';
        ctx.lineWidth = 5.2 * SX;
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255,228,156,0.34)';
        ctx.lineWidth = 1.55 * SX;
        ctx.stroke();

        // Quiet dimmed warm-gold frontier glimmer on inactive route's SOTA
        const [fx, fy] = routePoint(trackKey, tMax);
        const tw = 0.52 + 0.32 * Math.sin(tSec * 2.1 + idx * 1.8);
        this._drawBeacon(fx, fy, 1.85, tw, tSec * 0.24 + idx * 0.3, true, 0.42);
      }

      ctx.restore();
    }

    _drawActiveRoute(tSec, activeScore) {
      const ctx = this.ctx;
      const route = (ROUTES[this.track] || ROUTES.sim).pts;
      const tMax = Math.max(0.005, Math.min(1.0, activeScore / 100.0));

      // 1. Refined unconquered future dashed path (frontier -> 100)
      if (tMax < 0.995) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.strokeStyle = 'rgba(248,220,162,0.34)';
        ctx.lineWidth = (this.trailStyle === 'b' ? 1.15 : 1.55) * SX;
        ctx.setLineDash([3.5 * SX, 7.5 * SX]);
        ctx.lineCap = 'round';
        ctx.beginPath();
        const [sx0, sy0] = routePoint(this.track, tMax);
        ctx.moveTo(sx0 * SX, sy0 * SY);
        for (let i = 0; i < route.length; i++) {
          if (route[i][0] > tMax) {
            ctx.lineTo(route[i][1] * SX, route[i][2] * SY);
          }
        }
        ctx.stroke();
        ctx.restore();
      }

      const N = Math.max(16, Math.round(tMax * 96));
      const pts = [];
      for (let i = 0; i <= N; i++) {
        const f = i / N;
        const u = f * tMax;
        const [px, py] = routePoint(this.track, u);
        pts.push({ x: px * SX, y: py * SY, u, f });
      }

      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (this.trailStyle === 'a') {
        // Style A: Refined Molten-Gold Thread (Default — jewel-like, zero bloat)
        for (let i = 0; i < pts.length - 1; i++) {
          const p0 = pts[i];
          const p1 = pts[i + 1];
          const fade = 0.30 + 0.70 * Math.pow(p0.f, 0.65);

          ctx.strokeStyle = `rgba(255,186,78,${(0.20 * fade).toFixed(3)})`;
          ctx.lineWidth = 7.4 * (0.75 + 0.35 * p0.f) * SX;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();

          ctx.strokeStyle = `rgba(255,224,142,${(0.80 * fade).toFixed(3)})`;
          ctx.lineWidth = 2.5 * (0.78 + 0.30 * p0.f) * SX;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();

          ctx.strokeStyle = `rgba(255,252,236,${(0.94 * fade).toFixed(3)})`;
          ctx.lineWidth = 1.1 * SX;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }
        const uP = ((tSec * 0.24) % 1.0) * tMax;
        const [px, py] = routePoint(this.track, uP);
        const cx = px * SX;
        const cy = py * SY;
        const pr = 7.5 * SX;
        const pg = ctx.createRadialGradient(cx, cy, 0, cx, cy, pr);
        pg.addColorStop(0.0, 'rgba(255,255,244,0.94)');
        pg.addColorStop(0.4, 'rgba(255,216,124,0.42)');
        pg.addColorStop(1.0, 'rgba(255,180,64,0)');
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(cx, cy, pr, 0, Math.PI * 2);
        ctx.fill();
      } else if (this.trailStyle === 'b') {
        // Style B: Nocturnal Mountaineer Starlight Breadcrumbs
        ctx.strokeStyle = 'rgba(248,218,148,0.28)';
        ctx.lineWidth = 1.15 * SX;
        ctx.beginPath();
        for (let i = 0; i < pts.length; i++) {
          if (i === 0) ctx.moveTo(pts[i].x, pts[i].y);
          else ctx.lineTo(pts[i].x, pts[i].y);
        }
        ctx.stroke();

        const nDots = Math.max(8, Math.round(tMax * 48));
        for (let i = 0; i <= nDots; i++) {
          const f = i / nDots;
          const u = f * tMax;
          const [px, py] = routePoint(this.track, u);
          const cx = px * SX;
          const cy = py * SY;
          const wave = 0.62 + 0.38 * Math.sin(tSec * 3.2 - f * 10.5);
          const fade = 0.32 + 0.68 * Math.pow(f, 0.55);
          const rGlow = (4.6 + 2.2 * wave) * (1.05 - 0.25 * u) * SX;
          const dg = ctx.createRadialGradient(cx, cy, 0, cx, cy, rGlow);
          dg.addColorStop(0.0, `rgba(255,252,235,${(0.95 * fade * wave).toFixed(3)})`);
          dg.addColorStop(0.32, `rgba(255,214,122,${(0.48 * fade * wave).toFixed(3)})`);
          dg.addColorStop(1.0, 'rgba(245,168,62,0)');
          ctx.fillStyle = dg;
          ctx.beginPath();
          ctx.arc(cx, cy, rGlow, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(255,253,242,${(0.88 * fade).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(cx, cy, (1.15 + 0.45 * wave) * SX, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Style C: Sleek 3D Tapered Comet-Tail Ribbon
        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = 'rgba(4,5,10,0.34)';
        ctx.lineWidth = 5.5 * SX;
        ctx.beginPath();
        for (let i = 0; i < pts.length; i++) {
          if (i === 0) ctx.moveTo(pts[i].x, pts[i].y + 2.8 * SY);
          else ctx.lineTo(pts[i].x, pts[i].y + 2.8 * SY);
        }
        ctx.stroke();
        ctx.restore();

        for (let i = 0; i < pts.length - 1; i++) {
          const p0 = pts[i];
          const p1 = pts[i + 1];
          const taper = 0.22 + 0.78 * Math.pow(p0.f, 0.75);
          const fade = 0.16 + 0.84 * Math.pow(p0.f, 0.65);

          ctx.strokeStyle = `rgba(255,152,42,${(0.20 * fade).toFixed(3)})`;
          ctx.lineWidth = 12.0 * taper * SX;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();

          ctx.strokeStyle = `rgba(255,212,110,${(0.74 * fade).toFixed(3)})`;
          ctx.lineWidth = 4.2 * taper * SX;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();

          ctx.strokeStyle = `rgba(255,253,238,${(0.96 * fade).toFixed(3)})`;
          ctx.lineWidth = 1.6 * taper * SX;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }
      }

      ctx.restore();
    }

    _drawFrame(tSec, dt) {
      if (!this.ctx) return;

      // Update live or preview score smoothly
      if (this.previewPlaying) {
        if (this.previewPause > 0) {
          this.previewPause -= dt;
        } else {
          this.previewScore += (this.previewScore < 44 ? 10.5 : 13.5) * dt;
          if (this.previewScore >= 100) {
            this.previewScore = 100;
            this.previewPause = 1.6;
          }
        }
        if (this.previewScore >= 100 && this.previewPause <= 0.01) {
          this.previewScore = 0;
          this.previewPause = 0.6;
        }
        this.displayScore = this.previewScore;
        this._updateHudText(this.displayScore);
      } else {
        const diff = this.targetScore - this.displayScore;
        if (Math.abs(diff) < 0.05) this.displayScore = this.targetScore;
        else this.displayScore += diff * Math.min(1, dt * 6.5);
      }

      const s = Math.max(0, Math.min(100, this.displayScore));
      if (this.opts.onScoreFrame && Math.abs(s - this._lastNotifiedScore) >= 0.12) {
        this._lastNotifiedScore = s;
        this.opts.onScoreFrame(s);
      }
      const ctx = this.ctx;

      // 1. 5-stage strictly monotonic obsidian-gold plate crossfade
      let k0 = 0;
      let k1 = KEY_SCORES.length - 1;
      for (let i = 0; i < KEY_SCORES.length - 1; i++) {
        if (s >= KEY_SCORES[i] && s <= KEY_SCORES[i + 1]) {
          k0 = i;
          k1 = i + 1;
          break;
        }
      }
      const s0 = KEY_SCORES[k0];
      const s1 = KEY_SCORES[k1];
      const frac = s1 === s0 ? 0 : (s - s0) / (s1 - s0);

      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1.0;
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, CW, CH);

      if (this.fullImgs[s0]) {
        ctx.drawImage(this.fullImgs[s0], 0, 0, CW, CH);
      }
      if (this.fullImgs[s1] && frac > 0.002 && k1 !== k0) {
        ctx.globalAlpha = frac;
        ctx.drawImage(this.fullImgs[s1], 0, 0, CW, CH);
        ctx.globalAlpha = 1.0;
      }

      // 2. Screen-masked rotating fractal Milky Way + 460 orbiting stars (星河天明)
      if (this.skyMode === 'stars' && this.skyMaskImg) {
        const mwVis = s <= 0 ? 1.0 : s >= 68 ? 0.0 : Math.pow(1.0 - s / 68.0, 1.35);
        if (mwVis > 0.008) {
          const sctx = this.sctx;
          sctx.clearRect(0, 0, W, H);
          sctx.globalCompositeOperation = 'source-over';
          sctx.globalAlpha = 1.0;
          const rot = tSec * 0.018 + (s / 100.0) * 0.24;
          if (this.mwImg) {
            sctx.save();
            sctx.globalAlpha = mwVis * 0.88;
            sctx.translate(this.POLE_X, this.POLE_Y);
            sctx.rotate(rot);
            sctx.drawImage(this.mwImg, -260, -480, 1920, 1920);
            sctx.restore();
          }
          sctx.save();
          sctx.globalCompositeOperation = 'screen';
          for (let i = 0; i < this.orbitStars.length; i++) {
            const st = this.orbitStars[i];
            const vis = Math.max(0, Math.min(1, (st.fadeOut - s) / 22));
            if (vis <= 0.01) continue;
            const aCur = st.ang + rot;
            const sx = this.POLE_X + Math.cos(aCur) * st.rad;
            const sy = this.POLE_Y + Math.sin(aCur) * st.rad;
            if (sx < -16 || sx > W + 16 || sy < -16 || sy > H * 0.78) continue;
            const tw = 0.72 + 0.28 * Math.sin(tSec * st.spd + st.ph);
            const alpha = st.baseA * vis * tw * Math.min(1.0, mwVis * 1.2);
            sctx.fillStyle = `rgba(${st.col},${alpha.toFixed(3)})`;
            sctx.beginPath();
            sctx.arc(sx, sy, st.size, 0, Math.PI * 2);
            sctx.fill();
          }
          sctx.restore();
          sctx.save();
          sctx.globalCompositeOperation = 'destination-in';
          sctx.globalAlpha = 1.0;
          sctx.drawImage(this.skyMaskImg, 0, 0, W, H);
          sctx.restore();

          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          ctx.drawImage(this.starCanvas, 0, 0, CW, CH);
          ctx.restore();
        }
      }

      // 3. Draw ONLY the active track's climbing route (clean, zero clutter from other tracks!)
      const activeFrontier = this.previewPlaying ? s : this.topVal;
      this._drawActiveRoute(tSec, activeFrontier);

      // 5. 3D horizontal radar rings + vertical golden light pillar on focus camp (hovered -> locked -> #1 SOTA)
      const activeFocusId = this.hoveredId || this.lockedId;
      const focusNode = activeFocusId
        ? this.nodes.find(n => n.row.id === activeFocusId)
        : this.nodes[0];

      if (!this.previewPlaying && focusNode) {
        this._draw3DHorizontalRings(focusNode.bx, focusNode.by, 52, tSec, 0.88);
        this._drawVerticalPillar(focusNode.bx, focusNode.by, 56, 2.2, 0.82);
      }

      // 6. Twinkling climber headlamps for every model on the active ridge
      for (let i = 0; i < this.nodes.length; i++) {
        const m = this.nodes[i];
        const isTop = m.rank === 1;
        const isFocus = activeFocusId === m.row.id;
        const dimOther = Boolean(activeFocusId && !isFocus);
        const tw = 0.56 + 0.29 * Math.sin(tSec * m.spd1 + m.ph1) + 0.15 * Math.sin(tSec * m.spd2 + m.ph2);
        const pulse = tSec * (isTop || isFocus ? 0.44 : 0.30) + i * 0.21;
        const baseR = isFocus ? 3.9 : isTop ? 3.4 : 2.15 + (m.val / Math.max(20, this.topVal)) * 0.85;
        const inten = isFocus ? 1.22 : dimOther ? 0.38 : isTop ? 1.10 : 0.92;
        this._drawBeacon(m.bx, m.by, baseR, Math.max(0.25, tw), pulse, isTop || isFocus, inten);
      }

      // 7. Live moving frontier beacon during 0 -> 100 Dawn preview
      if (this.previewPlaying && s > 1.5 && s < 98.5) {
        const [lx, ly] = routePoint(this.track, s / 100);
        const ltw = 0.72 + 0.28 * Math.sin(tSec * 4.2);
        this._draw3DHorizontalRings(lx, ly, 48, tSec + 0.35, 0.92);
        this._drawVerticalPillar(lx, ly, 62, 2.3, 0.88);
        this._drawBeacon(lx, ly, 3.4, ltw, tSec * 0.65, true, 1.12);
      }

      // 8. Summit beacon (100 · FIRST LIGHT) shared by all 4 ridges!
      const stw = 0.62 + 0.38 * Math.sin(tSec * 1.9 + 1.2);
      const nearSummit = s > 94;
      this._drawVerticalPillar(APEX_X, APEX_Y, nearSummit ? 66 : 48, nearSummit ? 2.6 : 1.75, nearSummit ? 1.05 : 0.66);
      if (s > 92) {
        this._draw3DHorizontalRings(APEX_X, APEX_Y, 44, tSec, ((s - 92) / 8.0) * 0.95);
      }
      this._drawBeacon(APEX_X, APEX_Y, nearSummit ? 3.8 : 2.35, stw, tSec * 0.35 + 0.5, true, nearSummit ? 1.15 : 0.82);
    }

    _startLoop() {
      if (new URLSearchParams(window.location.search).get('static') === '1') return;
      let lastTs = performance.now();
      const tick = ts => {
        const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
        lastTs = ts;
        this._drawFrame(ts * 0.001, dt);
        this._rafId = requestAnimationFrame(tick);
      };
      this._rafId = requestAnimationFrame(tick);
    }
  }

  window.Solar3DStage = ObsidianDaybreakStage;
})();
