/* ==========================================================================
   HumanoidDojo — Before Daybreak · 4-Route Obsidian Peak Stage
   --------------------------------------------------------------------------
   - 5-stage strictly monotonic 16:9 obsidian-gold mountain plates
     (0 pure black -> 22 deep indigo -> 44 first light -> 72 twilight -> 100 dawn)
   - Screen-masked rotating fractal Milky Way + 900 orbiting stars (星河天明)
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
  const IS_COMPACT_VP = (typeof window !== 'undefined' && (window.innerWidth || 1200) <= 820);
  const CW = IS_COMPACT_VP ? 1280 : 2560;
  const CH = IS_COMPACT_VP ? 720 : 1440;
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
        [0.0000,72.0,818.0],[0.0084,77.8,812.9],[0.0168,83.6,807.8],[0.0252,89.5,802.7],[0.0336,95.3,797.7],
        [0.0420,101.2,792.7],[0.0504,107.1,787.7],[0.0588,113.1,782.7],[0.0672,119.0,777.8],[0.0756,125.1,773.0],
        [0.0840,131.1,768.2],[0.0924,137.2,763.4],[0.1008,143.4,758.8],[0.1092,149.7,754.2],[0.1176,156.0,749.8],
        [0.1261,162.4,745.4],[0.1345,168.8,741.1],[0.1429,175.3,737.0],[0.1513,181.9,732.9],[0.1597,188.6,729.0],
        [0.1681,195.3,725.2],[0.1765,202.1,721.5],[0.1849,209.0,718.0],[0.1933,216.0,714.6],[0.2017,223.0,711.4],
        [0.2101,230.1,708.4],[0.2185,237.3,705.5],[0.2269,244.5,702.8],[0.2353,251.8,700.2],[0.2437,259.1,697.7],
        [0.2521,266.5,695.3],[0.2605,273.8,692.9],[0.2689,281.2,690.5],[0.2773,288.5,688.0],[0.2857,295.8,685.5],
        [0.2941,303.1,682.8],[0.3025,310.3,680.0],[0.3109,317.4,677.0],[0.3193,324.4,673.8],[0.3277,331.3,670.3],
        [0.3361,338.1,666.5],[0.3445,344.7,662.5],[0.3529,351.3,658.4],[0.3613,357.7,654.1],[0.3697,364.1,649.8],
        [0.3782,370.5,645.4],[0.3866,376.8,640.9],[0.3950,383.1,636.5],[0.4034,389.5,632.2],[0.4118,396.0,627.9],
        [0.4202,402.5,623.7],[0.4286,409.1,619.7],[0.4370,415.8,615.8],[0.4454,422.5,612.0],[0.4538,429.3,608.3],
        [0.4622,436.1,604.6],[0.4706,442.9,601.0],[0.4790,449.7,597.3],[0.4874,456.5,593.6],[0.4958,463.3,589.9],
        [0.5042,470.0,586.0],[0.5126,476.6,582.0],[0.5210,483.2,577.9],[0.5294,489.7,573.8],[0.5378,496.2,569.5],
        [0.5462,502.6,565.2],[0.5546,509.0,560.9],[0.5630,515.4,556.6],[0.5714,521.8,552.2],[0.5798,528.2,547.9],
        [0.5882,534.6,543.6],[0.5966,541.1,539.3],[0.6050,547.5,535.1],[0.6134,554.0,530.7],[0.6218,560.3,526.3],
        [0.6303,566.6,521.8],[0.6387,572.7,517.0],[0.6471,578.6,512.0],[0.6555,584.2,506.8],[0.6639,589.6,501.2],
        [0.6723,594.6,495.3],[0.6807,599.1,489.1],[0.6891,603.4,482.6],[0.6975,607.6,476.1],[0.7059,611.6,469.5],
        [0.7143,615.9,463.0],[0.7227,620.3,456.7],[0.7311,625.1,450.7],[0.7395,630.4,445.0],[0.7479,636.0,439.7],
        [0.7563,641.9,434.6],[0.7647,647.9,429.8],[0.7731,654.1,425.2],[0.7815,660.4,420.6],[0.7899,666.6,416.1],
        [0.7983,672.9,411.6],[0.8067,679.1,407.0],[0.8151,685.2,402.2],[0.8235,691.3,397.4],[0.8319,697.1,392.4],
        [0.8403,702.8,387.1],[0.8487,708.3,381.7],[0.8571,713.5,376.0],[0.8655,718.5,370.1],[0.8739,723.4,364.1],
        [0.8824,728.2,358.0],[0.8908,733.0,351.9],[0.8992,737.7,345.8],[0.9076,742.5,339.7],[0.9160,747.3,333.7],
        [0.9244,752.1,327.6],[0.9328,756.9,321.6],[0.9412,761.7,315.5],[0.9496,766.5,309.4],[0.9580,771.2,303.3],
        [0.9664,775.9,297.2],[0.9748,780.6,291.0],[0.9832,785.3,284.8],[0.9916,789.9,281.7],[1.0000,794.6,272.5]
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
        [0.0000,372.0,848.0],[0.0084,378.0,844.8],[0.0168,383.9,841.7],[0.0252,389.9,838.5],[0.0336,395.8,835.2],
        [0.0420,401.8,832.0],[0.0504,407.6,828.6],[0.0588,413.5,825.2],[0.0672,419.2,821.7],[0.0756,425.0,818.1],
        [0.0840,430.6,814.4],[0.0924,436.2,810.5],[0.1008,441.6,806.6],[0.1092,447.0,802.4],[0.1176,452.3,798.2],
        [0.1261,457.4,793.8],[0.1345,462.5,789.4],[0.1429,467.6,784.9],[0.1513,472.5,780.3],[0.1597,477.5,775.8],
        [0.1681,482.5,771.2],[0.1765,487.5,766.6],[0.1849,492.5,762.1],[0.1933,497.6,757.7],[0.2017,502.8,753.3],
        [0.2101,508.0,749.1],[0.2185,513.4,744.9],[0.2269,518.9,741.0],[0.2353,524.4,737.1],[0.2437,530.0,733.3],
        [0.2521,535.6,729.5],[0.2605,541.2,725.7],[0.2689,546.7,721.8],[0.2773,552.2,717.8],[0.2857,557.5,713.7],
        [0.2941,562.7,709.3],[0.3025,567.7,704.8],[0.3109,572.4,700.0],[0.3193,576.9,694.9],[0.3277,581.2,689.7],
        [0.3361,585.3,684.3],[0.3445,589.4,678.9],[0.3529,593.5,673.5],[0.3613,597.8,668.3],[0.3697,602.3,663.3],
        [0.3782,607.3,658.7],[0.3866,612.7,654.7],[0.3950,618.8,651.7],[0.4034,625.3,650.1],[0.4118,632.1,649.8],
        [0.4202,638.8,650.5],[0.4286,645.5,651.5],[0.4370,652.1,652.6],[0.4454,658.9,653.3],[0.4538,665.6,653.0],
        [0.4622,672.1,651.1],[0.4706,677.6,647.2],[0.4790,682.0,642.2],[0.4874,685.7,636.5],[0.4958,689.0,630.6],
        [0.5042,691.9,624.5],[0.5126,694.8,618.4],[0.5210,697.8,612.3],[0.5294,701.0,606.3],[0.5378,704.3,600.5],
        [0.5462,707.8,594.7],[0.5546,711.6,589.1],[0.5630,715.6,583.7],[0.5714,719.9,578.4],[0.5798,724.4,573.4],
        [0.5882,729.1,568.6],[0.5966,734.0,563.9],[0.6050,739.0,559.4],[0.6134,744.1,554.8],[0.6218,749.1,550.3],
        [0.6303,754.1,545.7],[0.6387,758.9,541.1],[0.6471,763.7,536.3],[0.6555,768.3,531.3],[0.6639,772.6,526.1],
        [0.6723,776.5,520.6],[0.6807,779.9,514.7],[0.6891,782.5,508.5],[0.6975,784.0,501.9],[0.7059,784.1,495.2],
        [0.7143,782.8,488.6],[0.7227,780.5,482.2],[0.7311,778.0,476.0],[0.7395,775.5,469.6],[0.7479,773.9,463.1],
        [0.7563,773.9,456.4],[0.7647,776.5,450.2],[0.7731,780.5,444.8],[0.7815,785.1,439.8],[0.7899,789.8,434.9],
        [0.7983,794.1,429.7],[0.8067,797.4,423.8],[0.8151,798.6,417.2],[0.8235,797.7,410.5],[0.8319,795.8,404.0],
        [0.8403,793.6,397.6],[0.8487,791.5,391.2],[0.8571,790.2,384.6],[0.8655,790.2,377.8],[0.8739,791.8,371.3],
        [0.8824,794.1,364.9],[0.8908,796.9,358.8],[0.8992,799.5,352.5],[0.9076,801.6,346.1],[0.9160,802.5,339.4],
        [0.9244,802.3,332.7],[0.9328,801.4,326.0],[0.9412,800.0,319.4],[0.9496,798.4,312.8],[0.9580,797.0,306.2],
        [0.9664,796.0,299.5],[0.9748,795.3,292.8],[0.9832,794.9,286.0],[0.9916,794.7,280.3],[1.0000,794.6,272.5]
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
        [0.0000,1348.0,828.0],[0.0084,1341.1,825.2],[0.0168,1334.3,822.3],[0.0252,1327.4,819.5],[0.0336,1320.6,816.6],
        [0.0420,1313.8,813.7],[0.0504,1307.0,810.7],[0.0588,1300.2,807.7],[0.0672,1293.5,804.6],[0.0756,1286.8,801.5],
        [0.0840,1280.1,798.3],[0.0924,1273.5,795.0],[0.1008,1266.9,791.5],[0.1092,1260.4,788.0],[0.1176,1253.9,784.4],
        [0.1261,1247.4,780.7],[0.1345,1241.0,777.0],[0.1429,1234.6,773.3],[0.1513,1228.2,769.6],[0.1597,1221.8,765.9],
        [0.1681,1215.3,762.2],[0.1765,1208.8,758.7],[0.1849,1202.2,755.3],[0.1933,1195.6,752.0],[0.2017,1188.8,748.9],
        [0.2101,1182.0,746.0],[0.2185,1175.1,743.3],[0.2269,1168.1,740.9],[0.2353,1161.0,738.5],[0.2437,1154.0,736.4],
        [0.2521,1146.8,734.3],[0.2605,1139.7,732.3],[0.2689,1132.6,730.2],[0.2773,1125.4,728.2],[0.2857,1118.3,726.1],
        [0.2941,1111.2,724.0],[0.3025,1104.2,721.7],[0.3109,1097.2,719.2],[0.3193,1090.3,716.5],[0.3277,1083.4,713.7],
        [0.3361,1076.7,710.7],[0.3445,1070.0,707.5],[0.3529,1063.3,704.2],[0.3613,1056.8,700.7],[0.3697,1050.2,697.2],
        [0.3782,1043.7,693.7],[0.3866,1037.3,690.0],[0.3950,1030.8,686.4],[0.4034,1024.4,682.7],[0.4118,1017.9,679.1],
        [0.4202,1011.4,675.4],[0.4286,1004.9,671.9],[0.4370,998.4,668.3],[0.4454,991.9,664.7],[0.4538,985.4,661.1],
        [0.4622,979.0,657.6],[0.4706,972.5,653.9],[0.4790,966.0,650.3],[0.4874,959.6,646.6],[0.4958,953.2,642.8],
        [0.5042,946.9,639.0],[0.5126,940.6,635.1],[0.5210,934.3,631.1],[0.5294,928.1,627.0],[0.5378,922.1,622.7],
        [0.5462,916.3,618.1],[0.5546,910.7,613.2],[0.5630,905.5,607.9],[0.5714,900.8,602.2],[0.5798,896.6,596.1],
        [0.5882,893.3,589.5],[0.5966,890.9,582.4],[0.6050,889.6,575.1],[0.6134,889.2,567.7],[0.6218,889.7,560.4],
        [0.6303,891.1,553.1],[0.6387,893.3,546.0],[0.6471,896.3,539.2],[0.6555,900.0,532.8],[0.6639,904.2,526.7],
        [0.6723,908.7,520.8],[0.6807,913.3,515.0],[0.6891,917.7,509.0],[0.6975,921.4,502.6],[0.7059,923.8,495.6],
        [0.7143,923.8,488.2],[0.7227,921.7,481.1],[0.7311,918.4,474.5],[0.7395,914.4,468.3],[0.7479,910.0,462.3],
        [0.7563,905.5,456.4],[0.7647,900.9,450.6],[0.7731,896.5,444.6],[0.7815,892.3,438.5],[0.7899,888.3,432.2],
        [0.7983,884.7,425.8],[0.8067,881.2,419.2],[0.8151,878.0,412.6],[0.8235,874.8,405.9],[0.8319,871.5,399.2],
        [0.8403,868.3,392.5],[0.8487,864.9,386.0],[0.8571,861.3,379.4],[0.8655,857.6,373.0],[0.8739,853.9,366.6],
        [0.8824,850.1,360.2],[0.8908,846.2,353.9],[0.8992,842.3,347.6],[0.9076,838.3,341.3],[0.9160,834.4,335.1],
        [0.9244,830.4,328.8],[0.9328,826.5,322.5],[0.9412,822.5,316.3],[0.9496,818.5,310.0],[0.9580,814.6,303.7],
        [0.9664,810.6,297.5],[0.9748,806.6,291.2],[0.9832,802.6,285.0],[0.9916,798.6,280.7],[1.0000,794.6,272.5]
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
        [0.0000,1538.0,774.0],[0.0084,1531.1,770.5],[0.0168,1524.2,767.0],[0.0252,1517.3,763.5],[0.0336,1510.5,759.9],
        [0.0420,1503.6,756.4],[0.0504,1496.8,752.7],[0.0588,1490.0,749.1],[0.0672,1483.2,745.3],[0.0756,1476.5,741.5],
        [0.0840,1469.8,737.7],[0.0924,1463.2,733.7],[0.1008,1456.6,729.6],[0.1092,1450.1,725.5],[0.1176,1443.6,721.3],
        [0.1261,1437.2,716.9],[0.1345,1430.8,712.6],[0.1429,1424.5,708.2],[0.1513,1418.1,703.8],[0.1597,1411.8,699.3],
        [0.1681,1405.5,694.9],[0.1765,1399.1,690.5],[0.1849,1392.7,686.2],[0.1933,1386.3,681.9],[0.2017,1379.8,677.7],
        [0.2101,1373.3,673.6],[0.2185,1366.7,669.6],[0.2269,1360.0,665.6],[0.2353,1353.3,661.8],[0.2437,1346.6,657.9],
        [0.2521,1339.9,654.1],[0.2605,1333.2,650.2],[0.2689,1326.6,646.3],[0.2773,1320.0,642.3],[0.2857,1313.4,638.1],
        [0.2941,1307.0,633.9],[0.3025,1300.7,629.4],[0.3109,1294.5,624.8],[0.3193,1288.4,620.1],[0.3277,1282.4,615.2],
        [0.3361,1276.4,610.3],[0.3445,1270.3,605.5],[0.3529,1264.2,600.8],[0.3613,1257.9,596.3],[0.3697,1251.4,592.2],
        [0.3782,1244.6,588.4],[0.3866,1237.6,585.3],[0.3950,1230.2,582.9],[0.4034,1222.7,581.1],[0.4118,1215.1,580.0],
        [0.4202,1207.4,579.3],[0.4286,1199.7,578.8],[0.4370,1191.9,578.6],[0.4454,1184.2,578.3],[0.4538,1176.5,578.0],
        [0.4622,1168.8,577.5],[0.4706,1161.1,576.8],[0.4790,1153.4,575.7],[0.4874,1145.8,574.3],[0.4958,1138.3,572.6],
        [0.5042,1130.9,570.3],[0.5126,1123.7,567.6],[0.5210,1116.7,564.4],[0.5294,1109.9,560.7],[0.5378,1103.4,556.5],
        [0.5462,1097.2,551.8],[0.5546,1091.4,546.8],[0.5630,1085.8,541.4],[0.5714,1080.6,535.7],[0.5798,1075.8,529.7],
        [0.5882,1071.3,523.4],[0.5966,1067.1,516.9],[0.6050,1063.1,510.3],[0.6134,1059.1,503.7],[0.6218,1055.1,497.1],
        [0.6303,1050.9,490.6],[0.6387,1046.3,484.4],[0.6471,1041.3,478.5],[0.6555,1036.0,472.9],[0.6639,1030.4,467.6],
        [0.6723,1024.4,462.7],[0.6807,1018.2,458.1],[0.6891,1011.8,453.8],[0.6975,1005.1,449.8],[0.7059,998.3,446.2],
        [0.7143,991.4,442.8],[0.7227,984.3,439.6],[0.7311,977.3,436.5],[0.7395,970.2,433.4],[0.7479,963.2,430.2],
        [0.7563,956.2,426.7],[0.7647,949.5,422.9],[0.7731,943.0,418.7],[0.7815,936.9,414.1],[0.7899,930.9,409.1],
        [0.7983,925.2,403.9],[0.8067,919.7,398.5],[0.8151,914.3,393.0],[0.8235,909.0,387.3],[0.8319,903.8,381.6],
        [0.8403,898.6,375.9],[0.8487,893.4,370.2],[0.8571,888.2,364.5],[0.8655,882.9,358.9],[0.8739,877.5,353.3],
        [0.8824,872.1,347.8],[0.8908,866.5,342.5],[0.8992,860.8,337.3],[0.9076,855.0,332.1],[0.9160,849.2,327.1],
        [0.9244,843.4,322.0],[0.9328,837.6,318.9],[0.9412,831.8,312.7],[0.9496,826.2,306.4],[0.9580,820.8,302.9],
        [0.9664,815.4,298.4],[0.9748,810.1,291.7],[0.9832,804.9,285.0],[0.9916,799.7,281.3],[1.0000,794.6,272.5]
      ]
    }
  };

  const ROUTE_KEYS = ['sim', 'dex', 'tac', 'real'];

  // Real 3D foreground-ridge occlusion intervals per route (detected from actual rock gullies behind taller spurs;
  // placed cleanly above resting model pins so all live leaderboard badges stay 100% crisp while climbing passes behind rock!)
  const ROUTE_OCCLUSIONS = {
    sim:  [],
    dex:  [[0.410, 0.462]],
    tac:  [],
    real: [[0.425, 0.502]]
  };

  function routeVisibility(track, frac) {
    const zones = ROUTE_OCCLUSIONS[track];
    if (!zones) return 1.0;
    const edge = 0.026; // smooth optical feather across rock crest
    let occ = 0.0;
    for (let i = 0; i < zones.length; i++) {
      const [a, b] = zones[i];
      if (frac <= a - edge || frac >= b + edge) continue;
      let w = 1.0;
      if (frac < a + edge) {
        const u = Math.max(0, Math.min(1, (frac - (a - edge)) / (2 * edge)));
        w = u * u * (3 - 2 * u);
      } else if (frac > b - edge) {
        const u = Math.max(0, Math.min(1, ((b + edge) - frac) / (2 * edge)));
        w = u * u * (3 - 2 * u);
      }
      if (w > occ) occ = w;
    }
    return 1.0 - 0.92 * occ; // 1.0 in open view -> 0.08 softly occluded behind foreground rock ridge
  }

  function assetUrl(rel) {
    const base = window.ASSET_BASE || '';
    return base + rel;
  }

  function loadImg(src, retries = 3) {
    return new Promise((res, rej) => {
      let attempt = 0;
      const tryOnce = () => {
        const im = new Image();
        im.decoding = 'async';
        im.onload = () => res(im);
        im.onerror = () => {
          attempt += 1;
          if (attempt <= retries) {
            const sep = src.includes('?') ? '&' : '?';
            const delay = attempt * 450;
            setTimeout(() => tryOnceWith(`${src}${sep}r=${attempt}`), delay);
          } else {
            rej(new Error(`Failed to load ${src}`));
          }
        };
        im.src = src;
      };
      const tryOnceWith = url => {
        const im = new Image();
        im.decoding = 'async';
        im.onload = () => res(im);
        im.onerror = () => {
          attempt += 1;
          if (attempt <= retries) {
            const sep = src.includes('?') ? '&' : '?';
            const delay = attempt * 500;
            setTimeout(() => tryOnceWith(`${src}${sep}r=${attempt}`), delay);
          } else {
            rej(new Error(`Failed to load ${url}`));
          }
        };
        im.src = url;
      };
      tryOnce();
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

  function ridgeXAtY(trackKey, yTarget) {
    const pts = (ROUTES[trackKey] || ROUTES.sim).pts;
    if (yTarget >= pts[0][2]) return pts[0][1];
    if (yTarget <= pts[pts.length - 1][2]) return pts[pts.length - 1][1];
    for (let i = 0; i < pts.length - 1; i++) {
      const y0 = pts[i][2];
      const y1 = pts[i + 1][2];
      if ((y0 >= yTarget && yTarget >= y1) || (y1 >= yTarget && yTarget >= y0)) {
        const f = Math.abs(y1 - y0) > 1e-4 ? (yTarget - y0) / (y1 - y0) : 0;
        return pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f;
      }
    }
    return pts[0][1];
  }

  function estLabelW(model, isLeader) {
    const charW = isLeader ? 11.6 : 9.6;
    return Math.max(126, String(model || '').length * charW + 44);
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
    let sd = 20261214;
    const rnd = () => {
      sd = (sd * 16807) % 2147483647;
      return (sd - 1) / 2147483646;
    };
    const gauss = () => (rnd() + rnd() + rnd() - 1.5) * 0.85;
    const MW_ANG = -0.38;
    const cosM = Math.cos(MW_ANG);
    const sinM = Math.sin(MW_ANG);

    // 900 depth-stratified stars across 3 distinct cosmic planes (avoids flat confetti look):
    //   Plane 0 (670 far-field deep cosmos micro-stars): ultra-fine, faint, steady -> infinite distance
    //   Plane 1 (194 mid-field stars): crisp astronomical structure
    //   Plane 2 (36 foreground landmark stars): subtle optical halo + micro-glint on top 7 -> 3D parallax depth
    for (let i = 0; i < 900; i++) {
      const plane = i < 36 ? 2 : i < 230 ? 1 : 0;
      const inBand = plane === 0 && i >= 836;
      let x, y;
      if (inBand) {
        const along = (rnd() - 0.5) * 1850;
        const perp = gauss() * 190;
        x = 770 + along * cosM - perp * sinM;
        y = 260 + along * sinM + perp * cosM;
      } else {
        // Keep a margin for the slow arc of the starfield.
        x = rnd() * 1950 - 175;
        y = rnd() * 1040 - 195;
      }
      const dx = x - 800;
      const dy = y - (-180);
      const rad = Math.hypot(dx, dy);
      const ang = Math.atan2(dy, dx);

      const isHero = plane === 2;
      const isSpiked = i < 7;
      const size = plane === 2
        ? 0.90 + rnd() * 0.42
        : plane === 1
          ? 0.46 + Math.pow(rnd(), 2.2) * 0.36
          : 0.38 + Math.pow(rnd(), 2.8) * 0.19;
      const baseA = plane === 2
        ? 0.72 + rnd() * 0.22
        : plane === 1
          ? 0.30 + Math.pow(rnd(), 1.8) * 0.34
          : 0.23 + Math.pow(rnd(), 2.1) * 0.30;
      const fadeOut = 44 + baseA * 30;
      const spd = plane === 2 ? 0.55 + rnd() * 1.15 : 0.45 + rnd() * 1.3;
      const ph = rnd() * Math.PI * 2;
      // Subtle differential parallax speed by depth plane
      const rotMul = plane === 2 ? 1.12 : plane === 1 ? 1.0 : 0.86;

      const tc = rnd();
      const col = tc < 0.30
        ? '184,214,255'
        : tc < 0.74
          ? '242,247,255'
          : tc < 0.92
            ? '255,232,192'
            : '255,204,162';

      arr.push({ rad, ang, size, baseA, fadeOut, spd, ph, col, isHero, isSpiked, plane, rotMul });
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

  // Copy the displayed frame and the live DOM labels in the same tick, even
  // during dawn or a track switch. No screen-capture permission is needed.
  async function captureMountain(stage, frame) {
    const bounds = frame.getBoundingClientRect();
    const header = frame.closest('.lb-hero-stage') ? document.getElementById('site-header').offsetHeight : 0;
    const phone = matchMedia('(max-width: 760px)').matches;
    const width = bounds.width;
    const height = (phone ? frame.querySelector('.lb-hero-scroll-cue').getBoundingClientRect().top - bounds.top : bounds.height) - header;
    const scale = Math.min(phone ? 3 : 2, 3200 / width);
    const output = document.createElement('canvas');
    output.width = Math.round(width * scale);
    output.height = Math.round(height * scale);
    const ctx = output.getContext('2d');
    ctx.scale(scale, scale);
    ctx.fillStyle = '#070a10';
    ctx.fillRect(0, 0, width, height);

    function box(el) {
      const r = el.getBoundingClientRect();
      return [r.left - bounds.left, r.top - bounds.top - header, r.width, r.height];
    }
    function pill(el, border) {
      const [x, y, w, h] = box(el);
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, Math.min(h / 2, parseFloat(getComputedStyle(el).borderRadius)));
      ctx.fillStyle = getComputedStyle(el).backgroundColor;
      ctx.fill();
      if (border) {
        ctx.strokeStyle = border;
        ctx.stroke();
      }
    }
    function text(el, context = ctx) {
      const [x, y, w, h] = box(el);
      if (!w || !h) return;
      const css = getComputedStyle(el);
      context.font = css.fontWeight + ' ' + css.fontSize + ' ' + css.fontFamily;
      context.letterSpacing = css.letterSpacing === 'normal' ? '0px' : css.letterSpacing;
      context.fillStyle = css.color;
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText(el.textContent.trim(), x + w / 2, y + h / 2, w);
    }

    const [x, y, w, h] = box(stage.canvasEl);
    ctx.drawImage(stage.canvasEl, x, y, w, h);
    const shade = ctx.createLinearGradient(0, phone ? y : 0, 0, phone ? y + h : height);
    if (phone) {
      shade.addColorStop(0, '#070a10');
      shade.addColorStop(.13, 'transparent');
      shade.addColorStop(.90, 'transparent');
      shade.addColorStop(1, '#070a10');
    } else {
      shade.addColorStop(0, header ? '#06080e55' : '#06080eb8');
      shade.addColorStop((150 - header) / height, 'transparent');
      shade.addColorStop(1 - 88 / height, 'transparent');
      shade.addColorStop(1, '#05070df0');
    }
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, width, height);

    // The two lines at sunrise use the very same sky mask and mobile crop.
    const opacity = Number(getComputedStyle(stage.elSlogan).opacity);
    if (opacity && stage.skyMaskImg) {
      const sky = document.createElement('canvas');
      sky.width = output.width;
      sky.height = output.height;
      const layer = sky.getContext('2d');
      layer.scale(scale, scale);
      for (const line of stage.elSlogan.children) {
        layer.globalAlpha = opacity * Number(getComputedStyle(line).opacity);
        text(line, layer);
      }
      const { vx, vw } = stage._getCamera();
      layer.globalAlpha = 1;
      layer.globalCompositeOperation = 'destination-in';
      layer.drawImage(stage.skyMaskImg, x - w * vx / vw, y, w * W / vw, h);
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.drawImage(sky, 0, 0, width, height);
      ctx.restore();
    }

    // Retain exact ranks, model marks, score units and the current selection.
    for (const label of stage.pinsEl.querySelectorAll('.db-ridge-lbl')) {
      if (label.getAttribute('aria-pressed') === 'true') pill(label, '#fff8');
      ctx.save();
      ctx.shadowColor = '#000';
      ctx.shadowBlur = 4 * scale;
      for (const part of label.querySelectorAll('.db-lbl-row > span')) {
        const logo = part.querySelector('img');
        if (logo) {
          pill(part);
          if (logo.complete && logo.naturalWidth) ctx.drawImage(logo, ...box(logo));
        } else {
          text(part);
        }
      }
      ctx.restore();
    }
    for (const group of frame.querySelectorAll('.lb-hero-control')) {
      if (!group.offsetWidth) continue;
      pill(group, getComputedStyle(group).borderColor);
      for (const button of group.querySelectorAll('button')) {
        if (button.classList.contains('active')) pill(button);
        text(button);
      }
    }
    frame.querySelectorAll('#lb-live-clock-text, .db-mh-sub').forEach(el => text(el));

    // The route connectors and altitude marks are an independent SVG layer.
    const svg = stage.svgEl.cloneNode(true);
    svg.setAttribute('width', Math.round(w * scale));
    svg.setAttribute('height', Math.round(h * scale));
    svg.querySelectorAll('text').forEach(el => el.setAttribute('font-family', 'Consolas, Menlo, monospace'));
    const summitOpacity = getComputedStyle(stage.svgEl.querySelector('.db-summit-label')).opacity;
    svg.querySelectorAll('.db-summit-label').forEach(el => el.setAttribute('opacity', summitOpacity));
    const lines = new Image();
    lines.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg));
    await lines.decode();
    ctx.drawImage(lines, x, y, w, h);
    return new Promise((resolve, reject) => output.toBlob(blob => {
      if (blob) resolve(blob);
      else reject(new Error('Unable to encode leaderboard'));
    }, 'image/png'));
  }

  function wireCamera(stage, frame) {
    const camera = frame.querySelector('.db-camera');
    let reset;
    camera.addEventListener('click', async () => {
      if (camera.disabled) return;
      camera.disabled = true;
      clearTimeout(reset);
      camera.classList.remove('saved');
      const track = ROUTES[stage.track].short;
      const hand = stage.track === 'tac' ? '-' + stage.tacHand : '';
      const metric = stage.track === 'real' || stage.metric === 'sr' ? 'SR' : 'PS';
      try {
        if (!stage.assetsReady) throw new Error('Mountain still loading');
        const blob = await captureMountain(stage, frame);
        const link = document.createElement('a');
        link.download = 'HumanoidDojo-' + track + hand + '-' + metric + '.png';
        link.href = URL.createObjectURL(blob);
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(link.href), 30000);
        camera.classList.add('saved');
        reset = setTimeout(() => camera.classList.remove('saved'), 1600);
      } catch (error) {
        console.error('Leaderboard screenshot failed', error);
        const toast = document.getElementById('toast');
        toast.textContent = 'Could not save the leaderboard. Please try again.';
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2600);
      } finally {
        camera.disabled = false;
      }
    });
  }

  class ObsidianDaybreakStage {
    constructor(stageEl, canvasEl, pinsEl, opts = {}) {
      this.stageEl = stageEl;
      this.canvasEl = canvasEl;
      this.pinsEl = pinsEl;
      this.opts = opts;

      this.track = 'sim';
      this.tacHand = 'dex3';
      this.metric = 'sr';
      this.rows = [];
      this.nodes = [];
      this.allTrackTops = { sim: 30.8, dex: 31.3, tac: 20.0, real: 20.0 };
      this.getLogoFn = () => '';

      this.hoveredId = null;
      this.lockedId = null;
      this.lockedVal = null;
      this._lastNotifiedScore = -1;
      this.topVal = 30.8;
      this.targetScore = 30.8;
      this.displayScore = 30.8;
      this.previewPlaying = false;
      this.previewState = 'idle'; // 'idle' | 'playing' | 'summit'
      this.previewScore = 30.8;
      this.previewProgress = 0;
      this.previewPause = 0;
      this.climbSparks = [];
      this.snowRipples = [];
      this._lastRippleScore = -10;
      this.summitFlash = 0;
      this._lastHapticScore = -10;
      this.trailStyle = 'c'; // 3D tapered ribbon only
      this.skyMode = 'stars';

      this.fullImgs = {};
      this.skyMaskImg = null;
      this.mwImg = null;
      this.assetsReady = false;

      this.orbitStars = buildOrbitStars();
      this.POLE_X = 800;
      this.POLE_Y = -180;

      // Setup main 16:9 HD canvas (+ lazy offscreen scene canvas for zero-distortion mobile camera crop)
      if (this.canvasEl) {
        this.canvasEl.width = CW;
        this.canvasEl.height = CH;
        this.canvasEl.style.display = 'block';
        this.displayCtx = this.canvasEl.getContext('2d');
        this.ctx = this.displayCtx;
      }
      this.sceneCanvas = null;
      this.sceneCtx = null;

      // Offscreen starfield & sky mask canvas at native CW x CH (prevents silhouette edge blur & soft stars on 2K!)
      this.starCanvas = document.createElement('canvas');
      this.starCanvas.width = CW;
      this.starCanvas.height = CH;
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
      this.svgEl.setAttribute('preserveAspectRatio', 'none');
      if (this.stageEl) this.stageEl.insertBefore(this.svgEl, this.pinsEl);

      // Build persistent HUD elements (top-left masthead, top-right readout, bottom-right mini dock)
      this._buildStaticHud();
      this._loadAssets();
      this._startLoop();

      // Re-measure & reflow labels whenever stage or clipping frame resizes or webfonts finish loading
      if (this.stageEl && typeof ResizeObserver !== 'undefined') {
        this._resizeRaf = 0;
        this._ro = new ResizeObserver(() => {
          if (this._resizeRaf) cancelAnimationFrame(this._resizeRaf);
          this._resizeRaf = requestAnimationFrame(() => this._solveAndPlaceOverlay());
        });
        this._ro.observe(this.stageEl);
        const clipFrame = this.stageEl.closest('.lb-hero-frame');
        if (clipFrame && clipFrame !== this.stageEl) {
          this._ro.observe(clipFrame);
        }
      }
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => this._solveAndPlaceOverlay());
      }
    }

    _buildStaticHud() {
      if (!this.stageEl) return;
      const oldHud = this.stageEl.querySelector('.db-hud-layer');
      if (oldHud) oldHud.remove();

      const hud = document.createElement('div');
      hud.className = 'db-hud-layer';
      hud.innerHTML = `
        <div class="db-masthead">
          <div class="db-mh-title" id="db-mh-title">MAIN</div>
          <div class="db-mh-sub" id="db-mh-sub"></div>
        </div>
        <div class="db-summit-sky">
          <div class="db-summit-slogan" id="db-summit-slogan" aria-live="polite"><span>Seek the summit,</span> <span>at first light.</span></div>
        </div>
        <div class="db-mini-dock" aria-label="Visualization controls">
          <button type="button" class="db-dock-btn" id="db-preview-btn">Play dawn</button>
          <span class="db-dock-sep" id="db-dock-sep" hidden></span>
          <button type="button" class="db-dock-btn db-dock-btn-ghost" id="db-live-btn" hidden>Live</button>
          <span class="db-dock-sep" aria-hidden="true"></span>
          <button type="button" class="db-camera" aria-label="Download leaderboard screenshot (PNG)" title="Download leaderboard screenshot (PNG)">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
              <g><path d="M3 8.75A2.25 2.25 0 0 1 5.25 6.5H7.5L9 4h6l1.5 2.5h2.25A2.25 2.25 0 0 1 21 8.75v9A2.25 2.25 0 0 1 18.75 20H5.25A2.25 2.25 0 0 1 3 17.75Z"/><circle cx="12" cy="13" r="3.8"/></g>
              <path class="db-check" d="m5 12 4.5 4.5L19 7"/>
            </svg>
          </button>
        </div>
      `;
      this.stageEl.appendChild(hud);

      this.elEyebrow = null;
      this.elTitle = hud.querySelector('#db-mh-title');
      this.elSub = hud.querySelector('#db-mh-sub');
      this.elScoreNum = null;
      this.elScoreUnit = null;
      this.elPhaseTxt = null;
      this.summitSky = hud.querySelector('.db-summit-sky');
      this.elSlogan = hud.querySelector('#db-summit-slogan');
      this.elPreviewBtn = hud.querySelector('#db-preview-btn');
      this.elDockSep = hud.querySelector('#db-dock-sep');
      this.elLiveBtn = hud.querySelector('#db-live-btn');

      // Pin the heading and preview to the actual frame, outside the cropped canvas.
      const frame = this.stageEl.closest('.lb-hero-frame');
      if (frame) {
        const mast = hud.querySelector('.db-masthead');
        let heading = frame.querySelector('.frontier-heading');
        if (!heading) {
          heading = document.createElement('h3');
          heading.className = 'frontier-heading';
          heading.textContent = 'Before Daybreak';
        }
        mast.prepend(heading);
        this.elTitle.hidden = true;
        frame.querySelectorAll(':scope > .db-masthead, :scope > .db-mini-dock').forEach(el => el.remove());
        frame.prepend(mast, hud.querySelector('.db-mini-dock'));
        wireCamera(this, frame);

        // Let the type drift behind the ridge. Neither the mask nor the camera moves.
        const rest = () => this.elSlogan.style.removeProperty('--summit-offset');
        frame.addEventListener('pointermove', event => {
          if (this.previewState !== 'summit' || event.pointerType === 'touch') return;
          const bounds = frame.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width - 0.5;
          const y = (event.clientY - bounds.top) / bounds.height - 0.5;
          this.elSlogan.style.setProperty('--summit-offset', `${x * 0.39}em ${y * 0.15}em`);
        }, { passive: true });
        frame.addEventListener('pointerleave', rest);
        frame.addEventListener('pointercancel', rest);
        window.addEventListener('blur', rest);
      }

      if (this.elPreviewBtn) {
        this.elPreviewBtn.addEventListener('click', () => {
          if (this.previewState === 'idle' || this.previewState === 'summit') {
            this._startPreview();
          } else {
            this._exitPreview();
          }
        });
      }
      if (this.elLiveBtn) {
        this.elLiveBtn.addEventListener('click', () => {
          this._exitPreview();
        });
      }
    }

    _startPreview() {
      this.previewPlaying = true;
      this.previewState = 'playing';
      this.previewScore = 0;
      this.previewProgress = 0;
      this.previewPause = 0;
      this.climbSparks = [];
      this.snowRipples = [];
      this._lastRippleScore = -10;
      this.summitFlash = 0;
      this._lastHapticScore = 0;
      try { if (navigator.vibrate) navigator.vibrate(14); } catch {}
      if (this.elSlogan) this.elSlogan.classList.remove('visible');
      if (this.stageEl) this.stageEl.classList.remove('is-summit-slogan');
      if (this.elDockSep) this.elDockSep.hidden = true;
      if (this.elLiveBtn) this.elLiveBtn.hidden = true;
      if (this.elPreviewBtn) {
        this.elPreviewBtn.classList.add('active');
        this.elPreviewBtn.dataset.action = 'stop';
        this.elPreviewBtn.textContent = 'End preview';
      }
    }

    _enterSummit() {
      this.previewPlaying = true;
      this.previewState = 'summit';
      this.previewScore = 100;
      this.previewProgress = 1;
      this.displayScore = 100;
      this.summitFlash = 0;
      this._updateHudText(100);
      if (this.elSlogan) {
        this.elSlogan.style.removeProperty('--summit-offset');
        this.elSlogan.classList.add('visible');
      }
      if (this.stageEl) this.stageEl.classList.add('is-summit-slogan');
      if (this.elPreviewBtn) {
        this.elPreviewBtn.classList.add('active');
        this.elPreviewBtn.dataset.action = 'play';
        this.elPreviewBtn.textContent = 'Replay';
      }
      if (this.elDockSep) this.elDockSep.hidden = false;
      if (this.elLiveBtn) this.elLiveBtn.hidden = false;
    }

    _exitPreview(syncHud = true) {
      this.previewPlaying = false;
      this.previewState = 'idle';
      this.snowRipples = [];
      this._lastRippleScore = -10;
      if (this.elSlogan) this.elSlogan.classList.remove('visible');
      if (this.stageEl) this.stageEl.classList.remove('is-summit-slogan');
      if (this.elDockSep) this.elDockSep.hidden = true;
      if (this.elLiveBtn) this.elLiveBtn.hidden = true;
      if (this.elPreviewBtn) {
        this.elPreviewBtn.classList.remove('active');
        this.elPreviewBtn.dataset.action = 'play';
        this.elPreviewBtn.textContent = 'Play dawn';
      }
      if (syncHud) {
        const rest = this.getRestingScore();
        this.targetScore = rest;
        this._updateHudText(rest);
      }
    }

    _nowSec() {
      if (new URLSearchParams(window.location.search).get('static') === '1') return 2.2;
      return performance.now() * 0.001;
    }

    _loadAssets() {
      const ver = '20261213b';
      const isCompact = (window.innerWidth || 1200) <= 820;
      const platePrefix = isCompact ? 'm_s' : 'full_s';
      const mwFile = isCompact ? 'm_milky_way.jpg' : 'milky_way_fractal_1600.png';

      const loadPlate = s =>
        loadImg(assetUrl(`assets/daybreak/${platePrefix}${String(s).padStart(3, '0')}.jpg?v=${ver}`), 3)
          .then(im => {
            this.fullImgs[s] = im;
            this.assetsReady = true;
            this._drawFrame(this._nowSec(), 0.016);
          })
          .catch(() => {});

      // Priority 1: active resting bracket (22 & 44) + tiny 19KB sky mask for instant first paint
      const prio = [
        loadPlate(22),
        loadPlate(44),
        loadImg(assetUrl(`assets/daybreak/sky_mask.png?v=${ver}`), 3)
          .then(im => {
            this.skyMaskImg = im;
            // Use the exact same alpha edge as the stars, including the phone crop.
            if (this.summitSky) this.summitSky.style.setProperty('--sky-mask', `url("${im.src}")`);
            this._drawFrame(this._nowSec(), 0.016);
          })
          .catch(() => {})
      ];

      // Priority 2: remaining dawn plates & Milky Way
      const restScores = [0, 72, 100];
      Promise.all(prio).then(() => {
        const restLoaders = [
          ...restScores.map(loadPlate),
          loadImg(assetUrl(`assets/daybreak/${mwFile}?v=${ver}`), 3)
            .then(im => {
              this.mwImg = im;
              this._drawFrame(this._nowSec(), 0.016);
            })
            .catch(() => {})
        ];
        Promise.all(restLoaders).then(() => {
          this.assetsReady = true;
          if (new URLSearchParams(window.location.search).get('summit') === '1') {
            this._enterSummit();
          } else {
            this.displayScore = this.targetScore;
          }
          this._drawFrame(this._nowSec(), 0.016);
        });
      });
    }

    _nearestLoadedPlate(targetScore) {
      let best = null;
      let bestDist = Infinity;
      for (let i = 0; i < KEY_SCORES.length; i++) {
        const ks = KEY_SCORES[i];
        const im = this.fullImgs[ks];
        if (im) {
          const d = Math.abs(ks - targetScore);
          if (d < bestDist) {
            bestDist = d;
            best = im;
          }
        }
      }
      return best;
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
      if (this.elTitle) this.elTitle.textContent = routeMeta.short;
      if (this.elSub) {
        const rem = Math.max(0, 100 - val).toFixed(1);
        this.elSub.textContent = Number(rem) === 0
          ? 'First light reached'
          : `${rem} points to first light`;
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
        this._exitPreview(false);
      }
      this.targetScore = this.topVal;
      this._updateHudText(this.topVal);
      this._computeNodes();
      this._renderOverlayDom();
      if (this.assetsReady) {
        this.displayScore = this.targetScore;
        this._drawFrame(this._nowSec(), 0.016);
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
        this._exitPreview(false);
      }
      const rest = this.getRestingScore();
      this.targetScore = rest;
      this._updateHudText(rest);
      this._setHoverState(this.hoveredId, false);
    }

    _computeNodes() {
      const n = this.rows.length;
      if (!n) {
        this.nodes = [];
        return;
      }

      // Compute raw ridge coordinates & exact tie ranking (SR first, PS tie-breaker when SR ties; Real has SR only -> #01/#01/#01)
      const secKey = this.track === 'real' ? null : (this.metric === 'sr' ? 'score' : 'sr');
      let prevTieVal = null;
      let prevTieSec = null;
      let prevTieRank = 1;
      const items = this.rows.map((row, idx) => {
        const val = Math.max(0, Math.min(100, Number(row[this.metric]) || 0));
        const secVal = secKey ? Number(row[secKey] ?? 0) : 0;
        const samePrimary = prevTieVal !== null && Math.abs(val - prevTieVal) < 1e-6;
        const sameSecondary = !secKey || (prevTieSec !== null && Math.abs(secVal - prevTieSec) < 1e-6);
        const rank = (samePrimary && sameSecondary) ? prevTieRank : (idx + 1);
        prevTieVal = val;
        prevTieSec = secVal;
        prevTieRank = rank;
        return {
          row,
          rank,
          val,
          hlAlpha: idx === 0 ? 1.0 : 0.0,
          side: this.track === 'real' ? 'left' : (idx % 2 === 0 ? 'left' : 'right'),
          spd1: 2.0 + ((idx * 0.43) % 1.3),
          spd2: 4.5 + ((idx * 0.67) % 1.9),
          ph1: (idx * 1.17) % (Math.PI * 2),
          ph2: (idx * 2.09) % (Math.PI * 2)
        };
      });

      // Group ties (within 0.45 score pts) to spread headlamps gracefully along the ridge (rank 1 highest)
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
            const upSign = ty < 0 ? -1 : 1;
            const along = -offsetIdx * upSign * 13.0;
            items[k].bx = rx + tx * along;
            items[k].by = ry + ty * along;
          } else {
            items[k].bx = rx;
            items[k].by = ry;
          }
        }
        gi = gj;
      }

      this.nodes = items;
    }

    _buildLabelInnerHtml(it, isLeft) {
      const isPct = this.track === 'real' || this.metric === 'sr';
      const valStr = `${it.val.toFixed(1)}${isPct ? '%' : ' PS'}`;
      const rk = String(it.rank).padStart(2, '0');
      const logoUrl = this.getLogoFn(it.row.id);
      const logoMarkup = logoUrl
        ? `<span class="db-lbl-logo"><img src="${logoUrl}" alt="" /></span>`
        : '';
      // Sleek single-line telemetry tag: Rank on one side of logo, Model Name + Score on the other side
      return isLeft
        ? `<span class="db-lbl-row"><span class="db-lbl-nm">${it.row.model}</span><span class="db-lbl-val">${valStr}</span>${logoMarkup}<span class="db-lbl-rank">#${rk}</span></span>`
        : `<span class="db-lbl-row"><span class="db-lbl-rank">#${rk}</span>${logoMarkup}<span class="db-lbl-nm">${it.row.model}</span><span class="db-lbl-val">${valStr}</span></span>`;
    }

    _renderOverlayDom() {
      if (!this.svgEl || !this.pinsEl) return;
      const unitShort = this._unitText();

      // Pass 1: mount clickable headlamp hit-targets & label DOM nodes so we can measure TRUE rendered sizes!
      this.pinsEl.innerHTML = '';
      this.nodes.forEach(it => {
        const [col] = toneFor(it.val, this.topVal);
        const isTop = it.rank === 1;
        const isLeft = it.side === 'left';

        const hit = document.createElement('button');
        hit.type = 'button';
        hit.tabIndex = -1; // Its text label provides the keyboard target.
        hit.className = `db-beacon-hit${isTop ? ' is-leader' : ''}`;
        hit.dataset.modelId = it.row.id;
        hit.style.left = `${(it.bx / W) * 100}%`;
        hit.style.top = `${(it.by / H) * 100}%`;
        hit.setAttribute('aria-label', `#${it.rank} ${it.row.model} — ${it.val.toFixed(1)} ${unitShort}`);
        this._wireModelInteractive(hit, it);
        this.pinsEl.appendChild(hit);
        it._hitEl = hit;

        const lbl = document.createElement('button');
        lbl.type = 'button';
        lbl.setAttribute('aria-pressed', String(this.lockedId === it.row.id));
        lbl.className = `db-ridge-lbl ${isLeft ? 'align-right' : 'align-left'}${isTop ? ' is-leader' : ''}`;
        lbl.dataset.modelId = it.row.id;
        lbl.style.setProperty('--col', col);
        lbl.innerHTML = this._buildLabelInnerHtml(it, isLeft);
        this._wireModelInteractive(lbl, it);
        this.pinsEl.appendChild(lbl);
        it._lblEl = lbl;
      });

      // Pass 2: measure true rendered CSS pixel dimensions -> solve exact zero-overlap 2D AABB positions & SVG elbows!
      this._solveAndPlaceOverlay();
    }

    _getCamera() {
      const stageW = (this.stageEl && this.stageEl.clientWidth) || 1000;
      const stageH = (this.stageEl && this.stageEl.clientHeight) || 562;
      // Keep one complete, fixed 16:9 world on desktop for every track.
      // Only the small-screen layout follows the active flank.
      if ((window.innerWidth || stageW) > 760 || stageW / stageH >= W / H - 0.002) {
        return { vx: 0, vw: W, stageW, stageH, isMobileCrop: false };
      }
      // Mobile compact/portrait: preserve TRUE undistorted 1:1 mountain aspect while ALWAYS keeping the 794.6 summit peak fully inside frame!
      const vw = Math.min(W, Math.max(920, Math.round(H * (stageW / Math.max(200, stageH)))));
      let vx = 0;
      if (this.track === 'sim') {
        vx = 0; // Main: x in [0 .. >=920] -> full West Arête + entire summit peak at 794.6!
      } else if (this.track === 'real') {
        vx = W - vw; // Real: x in [<=680 .. 1600] -> entire summit peak at 794.6 + full East Ridge!
      } else if (this.track === 'dex') {
        vx = Math.round(Math.max(0, Math.min(W - vw, 610 - vw * 0.42)));
      } else {
        vx = Math.round(Math.max(0, Math.min(W - vw, 960 - vw * 0.56)));
      }
      return { vx, vw, stageW, stageH, isMobileCrop: vw < W - 4 };
    }

    _solveAndPlaceOverlay() {
      if (!this.svgEl || !this.pinsEl) return;
      const routeMeta = ROUTES[this.track] || ROUTES.sim;
      const items = this.nodes;
      const n = items.length;

      // The canvas, route and labels share the same camera and crop.
      const cam = this._getCamera();
      const { vx, vw, stageW, stageH, isMobileCrop } = cam;
      const frameEl = this.stageEl ? this.stageEl.closest('.lb-hero-frame') : null;
      const frameW = (frameEl && frameEl.clientWidth > 0) ? frameEl.clientWidth : stageW;
      const frameH = (frameEl && frameEl.clientHeight > 0) ? frameEl.clientHeight : stageH;
      const cropXPx = Math.max(0, (stageW - frameW) * 0.5);
      const cropYPx = Math.max(0, -this.stageEl.offsetTop);
      this.svgEl.setAttribute('viewBox', `${vx} 0 ${vw} ${H}`);
      if (this.summitSky) {
        this.summitSky.style.setProperty('--sky-width', `${100 * W / vw}%`);
        this.summitSky.style.setProperty('--sky-position', `${vw < W ? 100 * vx / (W - vw) : 0}%`);
        this.summitSky.style.setProperty('--peak-y', `${100 * APEX_Y / H}%`);
      }

      const pxToX = vw / Math.max(240, stageW);
      const pxToY = H / Math.max(180, stageH);
      const safeX = (isMobileCrop ? 14 : 22) * pxToX;
      const vxMin = vx + cropXPx * pxToX + safeX;
      const vxMax = vx + vw - cropXPx * pxToX - safeX;
      const vyMin = cropYPx * pxToY;
      const vyMax = (frameH + cropYPx) * pxToY;

      if (n > 0) {
        const syncLabelSide = it => {
          const el = it._lblEl;
          if (!el) return;
          const isLeft = it.side === 'left';
          const isTop = it.rank === 1;
          const wantCls = `db-ridge-lbl ${isLeft ? 'align-right' : 'align-left'}${isTop ? ' is-leader' : ''}`;
          if (el.className !== wantCls) {
            el.className = wantCls;
            el.innerHTML = this._buildLabelInnerHtml(it, isLeft);
          }
          const wPx = el.offsetWidth > 10 ? el.offsetWidth : estLabelW(it.row.model, isTop) / pxToX;
          const hPx = el.offsetHeight > 8 ? el.offsetHeight : (isTop ? 22 : 20);
          it.lw = wPx * pxToX + 10;
          it.lh = hPx * pxToY + 5;
        };

        // 1. Measure TRUE rendered width & height of every label in logical camera units
        items.forEach((it, idx) => {
          const el = it._lblEl;
          const wPx = el && el.offsetWidth > 10 ? el.offsetWidth : estLabelW(it.row.model, it.rank === 1) / pxToX;
          const hPx = el && el.offsetHeight > 8 ? el.offsetHeight : (it.rank === 1 ? 22 : 20);
          it.lw = wPx * pxToX + 10;
          it.lh = hPx * pxToY + 5;

          // Smart side assignment using TRUE measured width inside visible viewport window [vxMin, vxMax]
          const pad = isMobileCrop ? 26 : 42;
          if (this.track === 'real') {
            it.side = 'left';
          } else if (isMobileCrop && this.track === 'sim') {
            it.side = 'right';
          } else {
            const canLeft = (it.bx - pad - it.lw) >= vxMin;
            const canRight = (it.bx + pad + it.lw) <= vxMax;
            const pref = idx % 2 === 0 ? 'left' : 'right';
            if (pref === 'left' && canLeft) it.side = 'left';
            else if (pref === 'right' && canRight) it.side = 'right';
            else if (canRight) it.side = 'right';
            else it.side = 'left';
          }

          syncLabelSide(it);
        });

        // Reserve the same band for every track, including when the hand
        // selector is present. On phones the controls sit outside the image.
        const compact = (window.innerWidth || stageW) <= 760;
        const hardTop = Math.max(238, vyMin + (compact ? 16 : 140) * pxToY);
        const botLimit = Math.min(compact ? 842 : 852, vyMax - (compact ? 18 : 71) * pxToY);
        const ly = items.map(it => Math.max(hardTop, Math.min(botLimit, it.by)));

        const sameGap = (a, b) => (items[a].lh + items[b].lh) * 0.5 + (isMobileCrop ? 2 : 3);
        const globGap = (a, b) => (this.track === 'real' || (isMobileCrop && this.track === 'sim'))
          ? sameGap(a, b)
          : Math.max(15, (items[a].lh + items[b].lh) * 0.34);

        const solveRelaxY = () => {
          for (let i = 0; i < n; i++) ly[i] = Math.max(hardTop, Math.min(botLimit, items[i].by));
          for (let iter = 0; iter < 110; iter++) {
            for (let i = 0; i < n; i++) {
              ly[i] = ly[i] * 0.90 + items[i].by * 0.10;
            }
            for (let i = 0; i < n - 1; i++) {
              const mg = globGap(i, i + 1);
              if (ly[i + 1] - ly[i] < mg) {
                const mid = 0.5 * (ly[i] + ly[i + 1]);
                ly[i] = mid - 0.5 * mg;
                ly[i + 1] = mid + 0.5 * mg;
              }
            }
            for (const sideName of ['left', 'right']) {
              const idxs = [];
              for (let i = 0; i < n; i++) if (items[i].side === sideName) idxs.push(i);
              for (let j = 0; j < idxs.length - 1; j++) {
                const a = idxs[j];
                const b = idxs[j + 1];
                const sg = sameGap(a, b);
                if (ly[b] - ly[a] < sg) {
                  const mid = 0.5 * (ly[a] + ly[b]);
                  ly[a] = mid - 0.5 * sg;
                  ly[b] = mid + 0.5 * sg;
                }
              }
            }
            for (let i = 0; i < n; i++) {
              ly[i] = Math.max(hardTop, Math.min(botLimit, ly[i]));
            }
          }
        };

        // Helper: compute slope-hugging X with full-label-height ridge clearance inside visible [vxMin, vxMax]
        const xPad = isMobileCrop ? 22 : 36;
        const rPad = isMobileCrop ? 20 : 32;
        const assignX = () => {
          items.forEach((it, i) => {
            it.ly = ly[i];
            const halfH = it.lh * 0.45;
            const rxMid = ridgeXAtY(this.track, it.ly);
            const rxTop = ridgeXAtY(this.track, it.ly - halfH);
            const rxBot = ridgeXAtY(this.track, it.ly + halfH);
            const rxMin = Math.min(rxMid, rxTop, rxBot);
            const rxMax = Math.max(rxMid, rxTop, rxBot);
            const leftTarget = Math.min(it.bx - xPad, rxMin - rPad);
            const rightTarget = Math.max(it.bx + xPad, rxMax + rPad);
            it._leftFits = (leftTarget - it.lw) >= vxMin;
            it._rightFits = (rightTarget + it.lw) <= vxMax;
            if (it.side === 'left') {
              it.lx = Math.max(vxMin + it.lw, Math.min(vxMax, leftTarget));
            } else {
              it.lx = Math.min(vxMax - it.lw, Math.max(vxMin, rightTarget));
            }
          });
        };

        // Hard-guarantee monotonic, zero-overlap & strictly-inside-[hardTop, botLimit] pass!
        const enforceVerticalHard = checkAllAABB => {
          for (let i = 0; i < n; i++) ly[i] = Math.max(hardTop, Math.min(botLimit, ly[i]));
          for (let i = 1; i < n; i++) {
            let req = ly[i - 1] + globGap(i - 1, i);
            for (let j = i - 1; j >= 0; j--) {
              if (items[j].side === items[i].side) {
                req = Math.max(req, ly[j] + sameGap(j, i));
              } else if (checkAllAABB) {
                const x0j = items[j].side === 'left' ? items[j].lx - items[j].lw : items[j].lx;
                const x1j = items[j].side === 'left' ? items[j].lx : items[j].lx + items[j].lw;
                const x0i = items[i].side === 'left' ? items[i].lx - items[i].lw : items[i].lx;
                const x1i = items[i].side === 'left' ? items[i].lx : items[i].lx + items[i].lw;
                if (x0j < x1i + 12 && x0i < x1j + 12) {
                  req = Math.max(req, ly[j] + sameGap(j, i));
                }
              }
            }
            if (ly[i] < req) ly[i] = req;
          }
          if (ly[n - 1] > botLimit) {
            const shift = ly[n - 1] - botLimit;
            for (let i = 0; i < n; i++) ly[i] -= shift;
            if (ly[0] < hardTop) {
              const span = Math.max(1, ly[n - 1] - ly[0]);
              const avail = botLimit - hardTop;
              for (let i = 0; i < n; i++) {
                ly[i] = hardTop + ((ly[i] - ly[0]) / span) * avail;
              }
            }
          }
        };

        solveRelaxY();
        enforceVerticalHard(false);
        assignX();

        // If vertical relaxation shifted a label so it no longer clears its side of the ridge inside [vxMin, vxMax],
        // flip it cleanly to the opposite side (when that side fits) and re-solve once.
        let flippedAny = false;
        if (this.track !== 'real' && !(isMobileCrop && this.track === 'sim')) {
          items.forEach(it => {
            if (it.side === 'left' && !it._leftFits && it._rightFits) {
              it.side = 'right';
              syncLabelSide(it);
              flippedAny = true;
            } else if (it.side === 'right' && !it._rightFits && it._leftFits) {
              it.side = 'left';
              syncLabelSide(it);
              flippedAny = true;
            }
          });
        }
        if (flippedAny) {
          solveRelaxY();
          enforceVerticalHard(false);
          assignX();
        }

        enforceVerticalHard(true);
        assignX();

        // Apply final camera-mapped positions to BOTH beacons and labels
        items.forEach(it => {
          if (it._hitEl) {
            it._hitEl.style.left = `${((it.bx - vx) / vw) * 100}%`;
            it._hitEl.style.top = `${(it.by / H) * 100}%`;
          }
          if (it._lblEl) {
            it._lblEl.style.left = `${((it.lx - vx) / vw) * 100}%`;
            it._lblEl.style.top = `${(it.ly / H) * 100}%`;
          }
        });
      }

      // 3. Render SVG Summit marker + altitude ticks + crisp chamfered leader elbows
      const summitFont = Math.max(9 * pxToX, 11.5);
      const labelHalf = 7.5 * summitFont;
      const summitLabelX = Math.max(vxMin + labelHalf, Math.min(vxMax - labelHalf, APEX_X));
      let svgHtml = `
        <style>.db-summit-label{transition:opacity .35s ease}.is-summit-slogan .db-summit-label{opacity:0}</style>
        <polygon class="db-summit-label" points="${(APEX_X - 6).toFixed(1)},${(APEX_Y - 62).toFixed(1)} ${(APEX_X + 6).toFixed(1)},${(APEX_Y - 62).toFixed(1)} ${APEX_X.toFixed(1)},${(APEX_Y - 51).toFixed(1)}"
          fill="rgba(255,224,142,0.94)" stroke="rgba(255,248,220,0.96)" stroke-width="0.9"/>
        <text class="db-summit-label" x="${summitLabelX.toFixed(1)}" y="${(APEX_Y - 74).toFixed(1)}" fill="rgba(255,244,210,0.98)" font-family="Consolas,var(--font-mono),monospace" font-size="${summitFont.toFixed(1)}" font-weight="600" letter-spacing="0.17em" text-anchor="middle">100 · FIRST LIGHT</text>
      `;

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

      items.forEach(it => {
        const [col, op] = toneFor(it.val, this.topVal);
        const isTop = it.rank === 1;
        const isLeft = it.side === 'left';
        const lx = it.lx;
        const endX = isLeft ? lx + 11 : lx - 11;
        const dy = Math.abs(it.ly - it.by);
        const dx = Math.abs(endX - it.bx);
        const canChamfer = isLeft ? (endX < it.bx - 6) : (endX > it.bx + 6);
        let dPath;
        if (canChamfer) {
          const chamfer = Math.min(dx * 0.55, Math.max(12, dy * 0.65));
          const ex = isLeft
            ? Math.max(endX + 4, it.bx - chamfer)
            : Math.min(endX - 4, it.bx + chamfer);
          dPath = `M ${it.bx.toFixed(1)} ${it.by.toFixed(1)} L ${ex.toFixed(1)} ${it.ly.toFixed(1)} L ${endX.toFixed(1)} ${it.ly.toFixed(1)}`;
        } else {
          dPath = `M ${it.bx.toFixed(1)} ${it.by.toFixed(1)} L ${endX.toFixed(1)} ${it.ly.toFixed(1)}`;
        }
        svgHtml += `
          <path class="db-leader-elbow" data-elbow-id="${it.row.id}"
            d="${dPath}"
            fill="none" stroke="${col}" stroke-width="${isTop ? 1.15 : 0.78}" stroke-opacity="${(op * 0.78).toFixed(2)}"/>
        `;
      });

      this.svgEl.innerHTML = svgHtml;
    }

    _tooltipDock(node) {
      const cam = this._getCamera();
      const { vx, vw } = cam;
      const isWest = this.track === 'sim' || this.track === 'dex';
      const yPct = Math.max(24, Math.min(76, ((node.ly || node.by) / H) * 100));
      if (isWest) {
        let maxRight = 0;
        this.nodes.forEach(it => {
          const rx = it.side === 'right' ? (it.lx + (it.lw || 180)) : it.lx;
          const pct = ((rx - vx) / vw) * 100;
          if (pct > maxRight) maxRight = pct;
        });
        return { side: 'right', edgePct: Math.max(30, Math.min(54, maxRight + 2.4)), yPct };
      }
      let minLeft = 100;
      this.nodes.forEach(it => {
        const lx = it.side === 'left' ? (it.lx - (it.lw || 180)) : it.lx;
        const pct = ((lx - vx) / vw) * 100;
        if (pct < minLeft) minLeft = pct;
      });
      const leftEdge = Math.max(46, Math.min(70, minLeft - 2.4));
      return { side: 'left', edgePct: Math.max(30, 100 - leftEdge), yPct };
    }

    _wireModelInteractive(el, node) {
      const enter = () => {
        // Hover ONLY highlights the hovered model's icon/label + opens adjacent tooltip;
        // 3D radar highlight & mountain luminance stay rock-steady on currently selected model until clicked!
        this._setHoverState(node.row.id, true);
        if (this.opts.onHover) {
          this.opts.onHover(node.row, node.rank, (node.bx / W) * 100, (node.by / H) * 100, this._tooltipDock(node));
        }
      };
      const leave = () => {
        this._setHoverState(null, true);
        if (this.opts.onLeave) {
          this.opts.onLeave(this.getRestingScore());
        }
      };
      el.addEventListener('mouseenter', enter);
      el.addEventListener('mouseleave', leave);
      el.addEventListener('focus', () => { if (el.matches(':focus-visible')) enter(); });
      el.addEventListener('blur', leave);
      el.addEventListener('keydown', event => { if (event.key === 'Escape') leave(); });
      el.addEventListener('click', () => {
        if (this.opts.onClick) this.opts.onClick(node.row);
      });
    }

    _setHoverState(id, syncTable) {
      this.hoveredId = id || null;
      const selectedId = this.lockedId || (this.nodes[0] && this.nodes[0].row.id) || null;
      if (this.pinsEl) {
        this.pinsEl.querySelectorAll('.db-ridge-lbl').forEach(el => {
          const mid = el.dataset.modelId;
          const isHov = Boolean(this.hoveredId && mid === this.hoveredId);
          const isSel = Boolean(selectedId && mid === selectedId);
          el.setAttribute('aria-pressed', String(this.lockedId === mid));
          el.classList.toggle('is-hovered', isHov);
          el.classList.toggle('is-selected', isSel);
          el.classList.toggle('is-dimmed', false);
        });
      }
      if (this.svgEl) {
        this.svgEl.querySelectorAll('.db-leader-elbow').forEach(path => {
          const mid = path.dataset.elbowId;
          const bright = (this.hoveredId && mid === this.hoveredId) || (selectedId && mid === selectedId);
          path.style.opacity = bright ? '1' : '';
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
        if (hit && this.opts.onHover) {
          this.opts.onHover(hit.row, hit.rank, (hit.bx / W) * 100, (hit.by / H) * 100, this._tooltipDock(hit));
          return;
        }
      }
      if (this.opts.onLeave) this.opts.onLeave(this.getRestingScore());
    }

    resetView() {
      this._exitPreview(false);
      this.lockedId = null;
      this.lockedVal = null;
      this.targetScore = this.topVal;
      this._setHoverState(null, true);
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

    _drawBeacon(x, y, baseR, twinkle, pulsePhase, isGold, intensity, showPulseRing = true) {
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

      if (showPulseRing) {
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
      }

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

      // 1. Refined unconquered future dashed path (frontier -> 100), smoothly occluded behind foreground ridges!
      if (tMax < 0.995) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.lineWidth = (this.trailStyle === 'b' ? 1.15 : 1.55) * SX;
        ctx.setLineDash([3.5 * SX, 7.5 * SX]);
        ctx.lineCap = 'round';
        const futPts = [[tMax, ...routePoint(this.track, tMax)]];
        for (let i = 0; i < route.length; i++) {
          if (route[i][0] > tMax) futPts.push(route[i]);
        }
        for (let i = 0; i < futPts.length - 1; i++) {
          const a = futPts[i], b = futPts[i + 1];
          const vis = routeVisibility(this.track, (a[0] + b[0]) * 0.5);
          if (vis <= 0.14) continue;
          ctx.strokeStyle = `rgba(248,220,162,${(0.34 * vis).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a[1] * SX, a[2] * SY);
          ctx.lineTo(b[1] * SX, b[2] * SY);
          ctx.stroke();
        }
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
        // Style C: Sleek 3D Tapered Comet-Tail Ribbon (with real 3D foreground-ridge occlusion!)
        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
        ctx.lineWidth = 5.5 * SX;
        for (let i = 0; i < pts.length - 1; i++) {
          const vis = routeVisibility(this.track, (pts[i].u + pts[i + 1].u) * 0.5);
          if (vis <= 0.18) continue;
          ctx.strokeStyle = `rgba(4,5,10,${(0.34 * vis).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y + 2.8 * SY);
          ctx.lineTo(pts[i + 1].x, pts[i + 1].y + 2.8 * SY);
          ctx.stroke();
        }
        ctx.restore();

        for (let i = 0; i < pts.length - 1; i++) {
          const p0 = pts[i];
          const p1 = pts[i + 1];
          const midFrac = (p0.u + p1.u) * 0.5;
          const vis = routeVisibility(this.track, midFrac);
          const visCore = Math.pow(vis, 1.55);
          const visGlow = 0.12 + 0.88 * vis;
          const taper = 0.22 + 0.78 * Math.pow(p0.f, 0.75);
          const fade = 0.16 + 0.84 * Math.pow(p0.f, 0.65);

          ctx.strokeStyle = `rgba(255,152,42,${(0.20 * fade * visGlow).toFixed(3)})`;
          ctx.lineWidth = 12.0 * taper * SX;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();

          if (visCore > 0.03) {
            ctx.strokeStyle = `rgba(255,212,110,${(0.74 * fade * visCore).toFixed(3)})`;
            ctx.lineWidth = 4.2 * taper * SX;
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.stroke();

            ctx.strokeStyle = `rgba(255,253,238,${(0.96 * fade * visCore).toFixed(3)})`;
            ctx.lineWidth = 1.6 * taper * SX;
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.stroke();
          }
        }
      }

      ctx.restore();
    }

    _drawAscendingComet(s, tSec, dt) {
      const ctx = this.ctx;
      const frac = Math.max(0, Math.min(1, s / 100));
      const [lx, ly] = routePoint(this.track, frac);
      // Natural alpine perspective depth scale (closer at basecamp, slightly finer near summit)
      const pDepth = 1.08 - 0.30 * frac;
      // 3D foreground-ridge occlusion: smoothly hides direct star & footprints behind rock spurs while letting subtle glow peek above the crest!
      const vis = routeVisibility(this.track, frac);

      // 04 Snow-Tread Echo Ripples (踏雪涟漪足迹 — pure crisp version, NO 3D rock relighting)
      if (this.previewPlaying && this.previewState === 'playing' && s - this._lastRippleScore >= 6.4) {
        this._lastRippleScore = s;
        if (vis > 0.35) {
          this.snowRipples.push({ x: lx, y: ly, t: 0, sc: pDepth, vis });
        }
      }

      const tilt = (this.track === 'tac' || this.track === 'real') ? 0.06 : -0.06;
      if (this.snowRipples.length) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        this.snowRipples = this.snowRipples.filter(rp => {
          rp.t += dt * 0.54;
          if (rp.t >= 1) return false;
          const ease = 1 - Math.pow(1 - rp.t, 2.5);
          const rx = (10 + ease * 44) * rp.sc * SX;
          const ry = rx * 0.34;
          const a = Math.pow(1 - rp.t, 1.45) * 0.70 * (rp.vis ?? 1.0);
          ctx.save();
          ctx.translate(rp.x * SX, rp.y * SY);
          ctx.rotate(tilt);
          ctx.strokeStyle = `rgba(255, 224, 148, ${a.toFixed(3)})`;
          ctx.lineWidth = 1.35 * SX;
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
          return true;
        });
        ctx.restore();
      }

      // Subtle warm atmospheric scatter rising slightly above the ridge crest even when climber is hidden behind rock
      if (vis < 0.85) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const gx = lx * SX, gy = (ly - 12 * (1 - vis)) * SY;
        const gr = 34 * pDepth * SX;
        const glow = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr);
        glow.addColorStop(0, `rgba(255, 212, 128, ${(0.22 * (1 - vis * 0.6)).toFixed(3)})`);
        glow.addColorStop(1, 'rgba(255, 180, 72, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(gx, gy, gr, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Clean fixed-size vertical golden pillar (softens behind rock) + fixed-size star beacon (occluded smoothly behind ridge!)
      this._drawVerticalPillar(lx, ly, 50 * pDepth, 2.0, 0.82 * (0.22 + 0.78 * vis));
      if (vis > 0.14) {
        const ltw = 0.78 + 0.22 * Math.sin(tSec * 4.4);
        this._drawBeacon(lx, ly, 3.1, ltw, tSec * 0.55, true, 1.06 * vis);
      }
    }

    _updateAndDrawSparks(tSec, dt) {
      if (!this.climbSparks.length) return;
      const ctx = this.ctx;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const next = [];
      for (let i = 0; i < this.climbSparks.length; i++) {
        const p = this.climbSparks[i];
        p.life += dt;
        if (p.life >= p.maxLife) continue;
        // Gentle alpine wind drag + upward thermal curl
        p.vx *= Math.pow(0.28, dt);
        p.vy = p.vy * Math.pow(0.35, dt) - 10 * dt;
        p.x += (p.vx + Math.sin(tSec * 6.5 + p.ph) * 6) * dt;
        p.y += p.vy * dt;
        const u = p.life / p.maxLife;
        const fade = Math.sin(Math.min(1, u * 4.5) * Math.PI * 0.5) * Math.pow(1 - u, 1.45);
        const tw = 0.65 + 0.35 * Math.sin(tSec * 14 + p.ph);
        const a = Math.max(0, Math.min(1, fade * tw));
        const px = p.x * SX;
        const py = p.y * SY;
        const pr = p.size * (1 - u * 0.45) * SX;

        const sg = ctx.createRadialGradient(px, py, 0, px, py, pr * 3.4);
        sg.addColorStop(0.0, `rgba(255,253,238,${(0.95 * a).toFixed(3)})`);
        sg.addColorStop(0.38, `rgba(255,204,102,${(0.55 * a).toFixed(3)})`);
        sg.addColorStop(1.0, 'rgba(255,156,48,0)');
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(px, py, pr * 3.4, 0, Math.PI * 2);
        ctx.fill();
        next.push(p);
      }
      this.climbSparks = next;
      ctx.restore();
    }

    _drawSummitIgnition(dt) {
      if (this.summitFlash <= 0.005) return;
      this.summitFlash = Math.max(0, this.summitFlash - dt * 0.72);
      const u = 1.0 - this.summitFlash; // 0 -> 1 expansion
      const easeOut = 1 - Math.pow(1 - u, 3);
      const fade = Math.pow(this.summitFlash, 1.35);
      const ctx = this.ctx;
      const cx = APEX_X * SX;
      const cy = APEX_Y * SY;

      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      // Expanding golden dawn shockwave bloom
      const rBloom = (28 + easeOut * 165) * SX;
      const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, rBloom);
      bg.addColorStop(0.0, `rgba(255,253,238,${(0.88 * fade).toFixed(3)})`);
      bg.addColorStop(0.32, `rgba(255,214,122,${(0.42 * fade).toFixed(3)})`);
      bg.addColorStop(0.68, `rgba(255,172,68,${(0.14 * fade).toFixed(3)})`);
      bg.addColorStop(1.0, 'rgba(255,172,68,0)');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(cx, cy, rBloom, 0, Math.PI * 2);
      ctx.fill();

      // Delicate expanding solar ring
      const rRing = (16 + easeOut * 145) * SX;
      ctx.strokeStyle = `rgba(255,236,178,${(0.62 * fade).toFixed(3)})`;
      ctx.lineWidth = (2.2 * (1 - easeOut * 0.6)) * SX;
      ctx.beginPath();
      ctx.arc(cx, cy, rRing, 0, Math.PI * 2);
      ctx.stroke();

      // Wide horizontal first-light lens flash
      const fw = (80 + easeOut * 280) * SX;
      const fg = ctx.createLinearGradient(cx - fw, cy, cx + fw, cy);
      fg.addColorStop(0, 'rgba(255,228,158,0)');
      fg.addColorStop(0.5, `rgba(255,253,240,${(0.85 * fade).toFixed(3)})`);
      fg.addColorStop(1, 'rgba(255,228,158,0)');
      ctx.strokeStyle = fg;
      ctx.lineWidth = 2.1 * SY;
      ctx.beginPath();
      ctx.moveTo(cx - fw, cy);
      ctx.lineTo(cx + fw, cy);
      ctx.stroke();

      ctx.restore();
    }

    _drawFrame(tSec, dt) {
      if (!this.displayCtx) return;

      // Update live or preview score smoothly
      if (this.previewPlaying) {
        if (this.previewState === 'playing') {
          const curFrac = Math.max(0, Math.min(1, this.previewScore / 100));
          const [tx0, ty0] = routeTangent(this.track, Math.max(0, curFrac - 0.014));
          const [tx1, ty1] = routeTangent(this.track, Math.min(1, curFrac + 0.014));
          const [, ty] = routeTangent(this.track, curFrac);
          // Realistic alpine switchback speed: decelerates naturally on steep walls & hairpin turns
          const steep = Math.max(0, Math.min(1, -ty));
          const turnDot = Math.max(-1, Math.min(1, tx0 * tx1 + ty0 * ty1));
          const turnSlow = 1.0 - 0.36 * Math.min(1, (1.0 - turnDot) * 2.2);
          const launch = 0.60 + 0.40 * Math.min(1, this.previewScore / 8);
          const summitGrip = this.previewScore > 86
            ? 1.0 - 0.34 * ((this.previewScore - 86) / 14)
            : 1.0;
          const rawRate = (13.6 - 8.4 * Math.pow(steep, 1.1)) * turnSlow * launch * summitGrip;
          const rate = Math.max(3.2, Math.min(13.8, rawRate));
          this._ascentSpeedNorm = Math.max(0.12, Math.min(1.0, (rate - 3.2) / 10.6));
          this.previewScore = Math.min(100, this.previewScore + rate * dt);
          if (this.previewScore >= 100) {
            this._enterSummit();
          } else {
            this.displayScore = this.previewScore;
            this._updateHudText(this.displayScore);
          }
        } else {
          this.displayScore = 100;
        }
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

      // On mobile narrow viewports, render full HD mountain offscreen and crop-blit active flank with ZERO aspect distortion!
      const cam = this._getCamera();
      if (cam.isMobileCrop) {
        if (!this.sceneCanvas) {
          this.sceneCanvas = document.createElement('canvas');
          this.sceneCanvas.width = CW;
          this.sceneCanvas.height = CH;
          this.sceneCtx = this.sceneCanvas.getContext('2d');
        }
        this.ctx = this.sceneCtx;
      } else {
        this.ctx = this.displayCtx;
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
      const img0 = this.fullImgs[s0] || this._nearestLoadedPlate(s);
      const img1 = this.fullImgs[s1] || null;
      if (img0) {
        ctx.drawImage(img0, 0, 0, CW, CH);
        if (img1 && img1 !== img0 && frac > 0.002 && k1 !== k0) {
          ctx.globalAlpha = frac;
          ctx.drawImage(img1, 0, 0, CW, CH);
          ctx.globalAlpha = 1.0;
        }
      } else {
        const bgGrad = ctx.createLinearGradient(0, 0, 0, CH);
        bgGrad.addColorStop(0, '#040915');
        bgGrad.addColorStop(0.55, '#0b162c');
        bgGrad.addColorStop(1, '#070b14');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, CW, CH);
      }

      // The plates share one continuous sky and mountain exposure. Composite
      // only the astronomical light so the ridges retain their reflected light.
      if (this.skyMaskImg && this.skyMode === 'stars') {
        const sctx = this.sctx;
        sctx.setTransform(1, 0, 0, 1, 0, 0);
        sctx.clearRect(0, 0, CW, CH);
        sctx.setTransform(SX, 0, 0, SY, 0, 0);
        sctx.globalAlpha = 1;
        sctx.globalCompositeOperation = 'source-over';

        const rot = 0.14 * Math.sin(tSec * 0.012);
        const mwVis = 0.13 + 0.87 * (1 - s / 100);
        if (this.mwImg) {
          sctx.save();
          sctx.translate(this.POLE_X, this.POLE_Y);
          sctx.rotate(rot);
          sctx.translate(850 - this.POLE_X, 248 - this.POLE_Y);
          sctx.rotate(-0.11);
          sctx.scale(-1, 1);
          sctx.globalAlpha = mwVis * 0.57;
          sctx.drawImage(this.mwImg, -880, -636, 1760, 1272);
          sctx.restore();
        }

        sctx.save();
        sctx.globalCompositeOperation = 'screen';
        for (let i = 0; i < this.orbitStars.length; i++) {
          const st = this.orbitStars[i];
          const vis = Math.max(0, Math.min(1, (st.fadeOut + 22 - s) / 26));
          if (vis <= 0.01) continue;
          const aCur = st.ang + rot * (st.rotMul || 1.0);
          const sx = this.POLE_X + Math.cos(aCur) * st.rad;
          const sy = this.POLE_Y + Math.sin(aCur) * st.rad;
          if (sx < -16 || sx > W + 16 || sy < -16 || sy > H * 0.72) continue;

          // Strong realistic alpine horizon mist extinction:
          // crisp high up in deep dark zenith, smoothly dissolving into the misty lower air behind the ridges!
          let hFade = 1.0;
          if (sy > H * 0.38) {
            const ht = Math.min(1, (sy - H * 0.38) / (H * 0.34));
            hFade = Math.pow(1.0 - ht, 1.60);
          }
          if (hFade <= 0.02) continue;

          const twAmt = st.plane === 2 ? 0.22 : st.plane === 1 ? 0.14 : 0.06;
          const tw = (1.0 - twAmt) + twAmt * (0.65 * Math.sin(tSec * st.spd + st.ph) + 0.35 * Math.sin(tSec * st.spd * 1.73 + st.ph * 2.1));
          const alpha = st.baseA * vis * tw * hFade * Math.min(1.0, mwVis * 2.0);
          if (alpha <= 0.014) continue;

          if (st.isHero) {
            const haloR = st.size * 5.6;
            const hg = sctx.createRadialGradient(sx, sy, 0, sx, sy, haloR);
            hg.addColorStop(0.0, `rgba(${st.col},${(alpha * 0.32).toFixed(3)})`);
            hg.addColorStop(0.42, `rgba(${st.col},${(alpha * 0.09).toFixed(3)})`);
            hg.addColorStop(1.0, `rgba(${st.col},0)`);
            sctx.fillStyle = hg;
            sctx.beginPath();
            sctx.arc(sx, sy, haloR, 0, Math.PI * 2);
            sctx.fill();

            if (st.isSpiked && alpha > 0.32) {
              const spLen = st.size * 4.6;
              sctx.strokeStyle = `rgba(${st.col},${(alpha * 0.22).toFixed(3)})`;
              sctx.lineWidth = 0.42;
              sctx.beginPath();
              sctx.moveTo(sx - spLen, sy);
              sctx.lineTo(sx + spLen, sy);
              sctx.moveTo(sx, sy - spLen);
              sctx.lineTo(sx, sy + spLen);
              sctx.stroke();
            }
          }

          sctx.fillStyle = `rgba(${st.col},${Math.min(1, alpha).toFixed(3)})`;
          sctx.beginPath();
          sctx.arc(sx, sy, st.size, 0, Math.PI * 2);
          sctx.fill();
        }
        sctx.restore();

        // Clip starlight to the sky; keep the original subpixel ridge alignment.
        sctx.save();
        sctx.setTransform(1, 0, 0, 1, 0, 0);
        sctx.globalCompositeOperation = 'destination-in';
        sctx.globalAlpha = 1.0;
        sctx.drawImage(this.skyMaskImg, 0, 0, CW, CH);
        sctx.restore();

        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.drawImage(this.starCanvas, 0, 0, CW, CH);
        ctx.restore();
      }

      // 3. Draw ONLY the active track's climbing route (clean, zero clutter from other tracks!)
      const activeFrontier = this.previewPlaying ? s : this.topVal;
      this._drawActiveRoute(tSec, activeFrontier);

      // 5. Smooth crossfading 3D radar rings & vertical golden light pillar:
      //    Stays steady on currently selected model (#1 default or clicked model),
      //    smoothly fading out the old selection and blooming in the newly clicked model!
      const selectedId = this.lockedId || (this.nodes[0] && this.nodes[0].row.id) || null;
      for (let i = 0; i < this.nodes.length; i++) {
        const m = this.nodes[i];
        const wantHl = (!this.previewPlaying && selectedId && m.row.id === selectedId) ? 1.0 : 0.0;
        if (typeof m.hlAlpha !== 'number') m.hlAlpha = wantHl;
        const dHl = wantHl - m.hlAlpha;
        if (Math.abs(dHl) < 0.004) m.hlAlpha = wantHl;
        else m.hlAlpha += dHl * Math.min(1, dt * 4.8);
        if (m.hlAlpha > 0.012) {
          this._draw3DHorizontalRings(m.bx, m.by, 52, tSec, 0.88 * m.hlAlpha);
          this._drawVerticalPillar(m.bx, m.by, 56, 2.2, 0.82 * m.hlAlpha);
        }
      }

      // 6. Twinkling climber headlamps for every model on the active ridge
      for (let i = 0; i < this.nodes.length; i++) {
        const m = this.nodes[i];
        const isTop = m.rank === 1;
        const hl = m.hlAlpha || 0;
        const isHov = this.hoveredId === m.row.id;
        const tw = 0.56 + 0.29 * Math.sin(tSec * m.spd1 + m.ph1) + 0.15 * Math.sin(tSec * m.spd2 + m.ph2);
        const pulse = tSec * (hl > 0.5 ? 0.44 : 0.30) + i * 0.21;
        const baseR = (2.15 + (m.val / Math.max(20, this.topVal)) * 0.85) + hl * 1.15 + (isHov ? 0.45 : 0);
        const inten = 0.88 + hl * 0.30 + (isHov ? 0.16 : 0);
        this._drawBeacon(m.bx, m.by, baseR, Math.max(0.25, tw), pulse, isTop || hl > 0.35 || isHov, inten);
      }

      // 7. Snow-Tread Echo Ripples (踏雪涟漪足迹) ascending beacon & fading ripples during/after 0 -> 100 Dawn
      if ((this.previewPlaying && this.previewState === 'playing' && s > 0.4 && s < 99.7) || this.snowRipples.length > 0) {
        if (this.previewPlaying && this.previewState === 'playing' && s > 0.4 && s < 99.7) {
          this._drawAscendingComet(s, tSec, dt);
        } else if (this.snowRipples.length) {
          // Let final ripples finish fading out gracefully at summit
          const tilt = (this.track === 'tac' || this.track === 'real') ? 0.06 : -0.06;
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          this.snowRipples = this.snowRipples.filter(rp => {
            rp.t += dt * 0.54;
            if (rp.t >= 1) return false;
            const ease = 1 - Math.pow(1 - rp.t, 2.5);
            const rx = (10 + ease * 44) * rp.sc * SX;
            const ry = rx * 0.34;
            const a = Math.pow(1 - rp.t, 1.45) * 0.70;
            ctx.save();
            ctx.translate(rp.x * SX, rp.y * SY);
            ctx.rotate(tilt);
            ctx.strokeStyle = `rgba(255, 224, 148, ${a.toFixed(3)})`;
            ctx.lineWidth = 1.35 * SX;
            ctx.beginPath();
            ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
            return true;
          });
          ctx.restore();
        }
      }
      this._drawSummitIgnition(dt);

      // 8. Summit beacon (100 · FIRST LIGHT) shared by all 4 ridges — clean starlight core without shockwave/ripple rings
      const stw = 0.62 + 0.38 * Math.sin(tSec * 1.9 + 1.2);
      const nearSummit = s > 94;
      this._drawVerticalPillar(APEX_X, APEX_Y, nearSummit ? 60 : 48, nearSummit ? 2.2 : 1.75, nearSummit ? 0.95 : 0.66);
      this._drawBeacon(APEX_X, APEX_Y, nearSummit ? 3.4 : 2.35, stw, tSec * 0.35 + 0.5, true, nearSummit ? 1.08 : 0.82, false);

      // Blit undistorted cropped mobile camera region to visible canvas
      if (cam.isMobileCrop && this.sceneCanvas) {
        this.displayCtx.globalCompositeOperation = 'source-over';
        this.displayCtx.globalAlpha = 1.0;
        this.displayCtx.clearRect(0, 0, CW, CH);
        this.displayCtx.drawImage(
          this.sceneCanvas,
          cam.vx * SX, 0, cam.vw * SX, CH,
          0, 0, CW, CH
        );
      }
    }

    _startLoop() {
      if (new URLSearchParams(window.location.search).get('static') === '1') return;
      this._loopVisible = true;
      let lastTs = performance.now();
      const tick = ts => {
        this._rafId = 0;
        if (!this._loopVisible || document.hidden) return;
        const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
        lastTs = ts;
        this._drawFrame(ts * 0.001, dt);
        this._rafId = requestAnimationFrame(tick);
      };
      const resume = () => {
        if (!this._loopVisible || document.hidden || this._rafId) return;
        lastTs = performance.now();
        this._rafId = requestAnimationFrame(tick);
      };
      const pause = () => {
        if (this._rafId) {
          cancelAnimationFrame(this._rafId);
          this._rafId = 0;
        }
      };

      // Pause the 2560x1440 60fps canvas loop whenever the mountain stage is off-screen
      // so the homepage hero video and other sections keep 100% GPU/CPU headroom!
      if (this.stageEl && typeof IntersectionObserver !== 'undefined') {
        this._visObs = new IntersectionObserver(entries => {
          const vis = entries.some(e => e.isIntersecting);
          this._loopVisible = vis;
          if (vis) resume();
          else pause();
        }, { rootMargin: '240px 0px' });
        this._visObs.observe(this.stageEl);
      }
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) pause();
        else resume();
      });

      resume();
    }
  }

  window.Solar3DStage = ObsidianDaybreakStage;
})();
