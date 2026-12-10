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
        [0.0000,72.0,818.0],[0.0084,78.8,812.5],[0.0168,85.5,807.0],[0.0252,92.2,801.5],[0.0336,99.0,796.1],
        [0.0420,105.8,790.6],[0.0504,112.5,785.1],[0.0588,119.3,779.7],[0.0672,126.1,774.3],[0.0756,132.9,768.9],
        [0.0840,139.8,763.5],[0.0924,146.7,758.2],[0.1008,153.6,753.0],[0.1092,160.9,748.2],[0.1176,168.4,743.8],
        [0.1261,176.0,739.6],[0.1345,183.6,735.4],[0.1429,191.3,731.3],[0.1513,199.0,727.3],[0.1597,206.7,723.3],
        [0.1681,214.5,719.4],[0.1765,222.4,715.7],[0.1849,230.3,712.0],[0.1933,238.3,708.6],[0.2017,246.5,705.9],
        [0.2101,255.2,705.1],[0.2185,263.8,705.2],[0.2269,272.5,705.5],[0.2353,281.2,706.1],[0.2437,289.9,706.7],
        [0.2521,298.6,707.3],[0.2605,307.2,707.9],[0.2689,315.9,708.3],[0.2773,324.6,708.5],[0.2857,333.3,707.7],
        [0.2941,341.7,705.7],[0.3025,350.1,703.3],[0.3109,358.4,700.8],[0.3193,366.7,698.2],[0.3277,375.0,695.5],
        [0.3361,383.2,692.7],[0.3445,391.4,689.8],[0.3529,399.6,686.8],[0.3613,407.6,683.6],[0.3697,415.6,680.0],
        [0.3782,422.4,675.0],[0.3866,420.1,666.8],[0.3950,415.4,659.5],[0.4034,410.3,652.4],[0.4118,405.3,645.3],
        [0.4202,400.6,638.0],[0.4286,397.6,630.0],[0.4370,403.0,623.7],[0.4454,410.4,619.1],[0.4538,418.0,614.8],
        [0.4622,425.7,610.8],[0.4706,433.4,606.8],[0.4790,441.2,602.9],[0.4874,449.0,599.0],[0.4958,456.7,595.1],
        [0.5042,464.5,591.2],[0.5126,472.2,587.2],[0.5210,479.8,582.9],[0.5294,487.1,578.2],[0.5378,494.4,573.5],
        [0.5462,501.7,568.7],[0.5546,508.9,563.9],[0.5630,516.1,559.0],[0.5714,523.4,554.2],[0.5798,530.6,549.3],
        [0.5882,537.8,544.5],[0.5966,545.0,539.6],[0.6050,552.2,534.7],[0.6134,559.3,529.7],[0.6218,566.4,524.7],
        [0.6303,573.6,519.8],[0.6387,580.7,514.8],[0.6471,587.8,509.8],[0.6555,594.9,504.7],[0.6639,601.9,499.5],
        [0.6723,608.8,494.2],[0.6807,615.5,488.7],[0.6891,618.3,481.2],[0.6975,614.7,473.3],[0.7059,610.2,465.8],
        [0.7143,608.8,458.4],[0.7227,614.8,452.1],[0.7311,620.8,445.8],[0.7395,627.9,440.9],[0.7479,635.2,436.1],
        [0.7563,642.5,431.4],[0.7647,650.0,426.9],[0.7731,657.4,422.4],[0.7815,665.1,418.4],[0.7899,673.5,416.2],
        [0.7983,682.1,415.0],[0.8067,690.8,414.0],[0.8151,699.4,413.1],[0.8235,708.1,412.0],[0.8319,716.6,410.7],
        [0.8403,724.4,407.3],[0.8487,724.4,398.7],[0.8571,722.8,390.2],[0.8655,720.9,381.7],[0.8739,719.0,373.2],
        [0.8824,718.0,365.0],[0.8908,724.1,359.1],[0.8992,731.0,354.0],[0.9076,737.0,347.7],[0.9160,742.4,340.9],
        [0.9244,746.8,333.4],[0.9328,751.5,326.2],[0.9412,756.7,319.5],[0.9496,762.0,312.7],[0.9580,767.4,305.8],
        [0.9664,773.5,299.9],[0.9748,778.1,292.6],[0.9832,783.0,285.5],[0.9916,788.8,279.0],[1.0000,794.6,272.5]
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
        [0.0000,372.0,848.0],[0.0084,378.2,844.7],[0.0168,384.4,841.4],[0.0252,390.5,838.2],[0.0336,396.7,834.9],
        [0.0420,402.9,831.6],[0.0504,409.1,828.3],[0.0588,415.2,825.0],[0.0672,421.4,821.7],[0.0756,427.5,818.3],
        [0.0840,433.6,814.9],[0.0924,439.7,811.5],[0.1008,445.8,808.0],[0.1092,451.7,804.2],[0.1176,457.1,799.8],
        [0.1261,462.3,795.1],[0.1345,467.3,790.3],[0.1429,472.3,785.4],[0.1513,477.2,780.4],[0.1597,482.2,775.5],
        [0.1681,487.1,770.5],[0.1765,492.0,765.5],[0.1849,496.9,760.6],[0.1933,502.0,755.7],[0.2017,507.2,751.0],
        [0.2101,512.7,746.8],[0.2185,518.4,742.6],[0.2269,524.1,738.6],[0.2353,529.7,734.5],[0.2437,535.4,730.4],
        [0.2521,541.1,726.4],[0.2605,546.8,722.3],[0.2689,552.5,718.2],[0.2773,558.2,714.1],[0.2857,563.7,709.9],
        [0.2941,569.0,705.3],[0.3025,574.0,700.4],[0.3109,578.9,695.4],[0.3193,583.7,690.3],[0.3277,588.6,685.3],
        [0.3361,593.4,680.3],[0.3445,598.3,675.3],[0.3529,603.2,670.3],[0.3613,608.2,665.3],[0.3697,613.2,660.5],
        [0.3782,618.4,655.7],[0.3866,623.8,651.3],[0.3950,630.3,649.3],[0.4034,637.3,650.2],[0.4118,644.0,651.9],
        [0.4202,650.8,653.8],[0.4286,657.5,655.8],[0.4370,664.2,657.6],[0.4454,671.1,658.8],[0.4538,677.3,656.6],
        [0.4622,680.8,650.5],[0.4706,683.6,644.1],[0.4790,686.2,637.6],[0.4874,688.7,631.1],[0.4958,691.1,624.5],
        [0.5042,693.5,618.0],[0.5126,696.0,611.4],[0.5210,698.6,604.9],[0.5294,701.4,598.5],[0.5378,705.2,592.7],
        [0.5462,710.2,587.8],[0.5546,715.6,583.4],[0.5630,721.2,579.1],[0.5714,726.7,574.9],[0.5798,732.3,570.7],
        [0.5882,738.0,566.5],[0.5966,743.5,562.3],[0.6050,749.1,558.0],[0.6134,754.4,553.5],[0.6218,759.1,548.3],
        [0.6303,763.3,542.7],[0.6387,767.3,537.0],[0.6471,771.2,531.2],[0.6555,775.0,525.3],[0.6639,778.7,519.4],
        [0.6723,782.1,513.3],[0.6807,785.1,507.0],[0.6891,785.1,500.3],[0.6975,781.6,494.2],[0.7059,777.5,488.5],
        [0.7143,773.4,482.9],[0.7227,769.3,477.2],[0.7311,765.5,471.3],[0.7395,764.5,464.7],[0.7479,769.0,459.3],
        [0.7563,774.0,454.5],[0.7647,779.1,449.7],[0.7731,784.3,445.0],[0.7815,789.5,440.3],[0.7899,794.5,435.5],
        [0.7983,799.3,430.4],[0.8067,802.1,424.2],[0.8151,800.7,417.4],[0.8235,798.4,410.7],[0.8319,795.9,404.2],
        [0.8403,793.3,397.7],[0.8487,790.6,391.3],[0.8571,788.2,384.7],[0.8655,786.2,378.0],[0.8739,787.4,371.2],
        [0.8824,790.4,365.0],[0.8908,793.9,358.9],[0.8992,797.4,352.9],[0.9076,801.0,346.8],[0.9160,804.3,340.7],
        [0.9244,806.0,334.0],[0.9328,804.7,327.1],[0.9412,802.9,320.4],[0.9496,800.8,313.7],[0.9580,798.7,307.0],
        [0.9664,796.6,300.4],[0.9748,795.5,293.5],[0.9832,795.1,286.5],[0.9916,794.8,279.5],[1.0000,794.6,272.5]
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
        [0.0000,1348.0,828.0],[0.0084,1340.8,824.9],[0.0168,1333.7,821.7],[0.0252,1326.5,818.6],[0.0336,1319.4,815.4],
        [0.0420,1312.2,812.3],[0.0504,1305.1,809.1],[0.0588,1297.9,806.0],[0.0672,1290.8,802.8],[0.0756,1283.7,799.6],
        [0.0840,1276.5,796.4],[0.0924,1269.4,793.2],[0.1008,1262.3,790.0],[0.1092,1255.2,786.6],[0.1176,1248.4,782.9],
        [0.1261,1241.6,779.0],[0.1345,1234.9,775.0],[0.1429,1228.2,770.9],[0.1513,1221.6,766.8],[0.1597,1214.9,762.8],
        [0.1681,1208.2,758.7],[0.1765,1201.5,754.7],[0.1849,1194.8,750.8],[0.1933,1187.9,746.9],[0.2017,1181.0,743.3],
        [0.2101,1173.7,740.6],[0.2185,1166.2,738.6],[0.2269,1158.5,736.9],[0.2353,1150.9,735.2],[0.2437,1143.2,733.7],
        [0.2521,1135.6,732.1],[0.2605,1127.9,730.6],[0.2689,1120.3,729.0],[0.2773,1112.6,727.4],[0.2857,1105.0,725.7],
        [0.2941,1097.4,723.7],[0.3025,1090.1,721.2],[0.3109,1083.0,717.7],[0.3193,1076.1,714.1],[0.3277,1069.3,710.3],
        [0.3361,1062.5,706.4],[0.3445,1055.8,702.5],[0.3529,1049.0,698.6],[0.3613,1042.3,694.6],[0.3697,1035.6,690.6],
        [0.3782,1028.8,686.6],[0.3866,1022.1,682.7],[0.3950,1015.3,678.8],[0.4034,1008.5,675.0],[0.4118,1001.6,671.4],
        [0.4202,994.6,667.7],[0.4286,987.7,664.1],[0.4370,980.8,660.5],[0.4454,973.9,656.8],[0.4538,967.0,653.1],
        [0.4622,960.1,649.4],[0.4706,953.3,645.7],[0.4790,946.5,641.8],[0.4874,939.8,637.8],[0.4958,933.3,633.4],
        [0.5042,927.4,628.4],[0.5126,921.6,623.1],[0.5210,916.0,617.6],[0.5294,910.5,612.1],[0.5378,905.1,606.5],
        [0.5462,899.7,600.8],[0.5546,894.6,594.9],[0.5630,889.7,588.8],[0.5714,885.4,582.3],[0.5798,885.5,575.2],
        [0.5882,891.2,569.8],[0.5966,897.4,565.1],[0.6050,903.9,560.7],[0.6134,910.4,556.4],[0.6218,917.0,552.2],
        [0.6303,923.7,548.1],[0.6387,930.3,544.0],[0.6471,936.9,539.8],[0.6555,943.0,535.0],[0.6639,948.1,529.1],
        [0.6723,952.6,522.7],[0.6807,956.0,515.7],[0.6891,956.0,508.1],[0.6975,950.8,502.3],[0.7059,945.0,497.0],
        [0.7143,939.1,491.9],[0.7227,933.2,486.9],[0.7311,927.2,481.8],[0.7395,921.2,476.8],[0.7479,915.2,471.7],
        [0.7563,909.3,466.7],[0.7647,903.5,461.5],[0.7731,897.8,456.1],[0.7815,893.2,449.8],[0.7899,889.5,442.9],
        [0.7983,886.0,435.9],[0.8067,882.8,428.8],[0.8151,879.6,421.7],[0.8235,876.4,414.5],[0.8319,873.2,407.4],
        [0.8403,870.0,400.3],[0.8487,866.6,393.3],[0.8571,862.8,386.4],[0.8655,859.1,379.6],[0.8739,855.3,372.7],
        [0.8824,851.5,365.9],[0.8908,847.7,359.1],[0.8992,843.8,352.3],[0.9076,840.0,345.5],[0.9160,836.1,338.7],
        [0.9244,832.1,332.0],[0.9328,828.0,325.3],[0.9412,824.0,318.6],[0.9496,819.9,312.0],[0.9580,815.8,305.3],
        [0.9664,811.6,298.7],[0.9748,807.4,292.1],[0.9832,803.1,285.6],[0.9916,798.9,279.0],[1.0000,794.6,272.5]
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
        [0.0000,1538.0,774.0],[0.0084,1530.9,770.2],[0.0168,1523.8,766.4],[0.0252,1516.7,762.6],[0.0336,1509.6,758.9],
        [0.0420,1502.6,755.1],[0.0504,1495.5,751.3],[0.0588,1488.4,747.5],[0.0672,1481.3,743.7],[0.0756,1474.3,739.8],
        [0.0840,1467.2,736.0],[0.0924,1460.2,732.1],[0.1008,1453.2,728.2],[0.1092,1446.2,724.1],[0.1176,1439.6,719.6],
        [0.1261,1433.1,714.9],[0.1345,1426.7,710.0],[0.1429,1420.3,705.2],[0.1513,1413.9,700.2],[0.1597,1407.6,695.3],
        [0.1681,1401.2,690.4],[0.1765,1394.8,685.6],[0.1849,1388.3,680.9],[0.1933,1381.5,676.6],[0.2017,1374.4,672.8],
        [0.2101,1367.2,669.3],[0.2185,1359.9,665.8],[0.2269,1352.7,662.3],[0.2353,1345.4,658.9],[0.2437,1338.2,655.4],
        [0.2521,1331.0,651.9],[0.2605,1323.8,648.3],[0.2689,1316.7,644.4],[0.2773,1310.0,639.9],[0.2857,1303.6,635.2],
        [0.2941,1297.1,630.4],[0.3025,1290.7,625.5],[0.3109,1284.3,620.7],[0.3193,1278.0,615.8],[0.3277,1271.6,610.9],
        [0.3361,1265.1,606.1],[0.3445,1258.7,601.3],[0.3529,1252.1,596.6],[0.3613,1245.2,592.6],[0.3697,1237.8,589.5],
        [0.3782,1230.2,586.8],[0.3866,1222.6,584.4],[0.3950,1214.9,582.1],[0.4034,1207.1,580.0],[0.4118,1199.3,578.2],
        [0.4202,1191.4,578.3],[0.4286,1183.8,577.6],[0.4370,1175.7,577.7],[0.4454,1167.7,577.8],[0.4538,1159.7,577.8],
        [0.4622,1151.6,577.7],[0.4706,1143.6,577.3],[0.4790,1135.7,575.9],[0.4874,1128.3,572.7],[0.4958,1121.1,569.1],
        [0.5042,1114.0,565.3],[0.5126,1107.0,561.5],[0.5210,1100.0,557.5],[0.5294,1093.1,553.4],[0.5378,1086.2,549.3],
        [0.5462,1079.4,544.9],[0.5546,1072.9,540.3],[0.5630,1067.5,534.6],[0.5714,1069.3,526.9],[0.5798,1072.9,519.7],
        [0.5882,1076.8,512.7],[0.5966,1080.5,505.5],[0.6050,1082.0,498.0],[0.6134,1076.7,492.4],[0.6218,1069.2,489.7],
        [0.6303,1061.6,487.3],[0.6387,1055.0,482.8],[0.6471,1048.9,477.5],[0.6555,1042.4,472.8],[0.6639,1035.3,469.1],
        [0.6723,1028.1,465.5],[0.6807,1021.0,461.8],[0.6891,1013.9,457.9],[0.6975,1007.3,453.4],[0.7059,1000.8,448.6],
        [0.7143,994.4,443.8],[0.7227,987.9,439.0],[0.7311,981.2,434.6],[0.7395,973.6,432.0],[0.7479,965.8,430.2],
        [0.7563,958.0,428.4],[0.7647,950.1,426.6],[0.7731,942.4,424.6],[0.7815,935.1,421.3],[0.7899,929.3,415.8],
        [0.7983,923.8,409.9],[0.8067,918.6,403.8],[0.8151,913.4,397.6],[0.8235,908.3,391.5],[0.8319,903.1,385.3],
        [0.8403,897.9,379.2],[0.8487,892.7,373.1],[0.8571,887.5,366.9],[0.8655,882.3,360.8],[0.8739,877.1,354.7],
        [0.8824,871.9,348.5],[0.8908,866.7,342.5],[0.8992,860.9,336.9],[0.9076,856.2,330.5],[0.9160,850.0,326.0],
        [0.9244,842.4,324.1],[0.9328,836.8,318.7],[0.9412,830.9,313.3],[0.9496,825.0,308.3],[0.9580,819.2,302.6],
        [0.9664,813.8,296.8],[0.9748,811.2,289.2],[0.9832,806.9,282.8],[0.9916,800.8,277.6],[1.0000,794.6,272.5]
      ]
    }
  };

  const ROUTE_KEYS = ['sim', 'dex', 'tac', 'real'];

  // Real 3D foreground-ridge occlusion intervals per route (detected from actual rock gullies behind taller spurs;
  // placed cleanly above resting model pins so all live leaderboard badges stay 100% crisp while climbing passes behind rock!)
  const ROUTE_OCCLUSIONS = {
    sim:  [[0.370, 0.442], [0.715, 0.782]],
    dex:  [[0.460, 0.538], [0.712, 0.810]],
    tac:  [[0.542, 0.608], [0.758, 0.818]],
    real: [[0.352, 0.492], [0.672, 0.762]]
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
    const MW_ANG = 0.40;
    const cosM = Math.cos(MW_ANG);
    const sinM = Math.sin(MW_ANG);

    // 360 depth-stratified stars across 3 distinct cosmic planes (avoids flat confetti look):
    //   Plane 0 (250 far-field deep cosmos micro-stars): ultra-fine, faint, steady -> infinite distance
    //   Plane 1 (92 mid-field stars): crisp astronomical structure
    //   Plane 2 (18 foreground landmark stars): subtle optical halo + micro-glint on top 7 -> 3D parallax depth
    for (let i = 0; i < 360; i++) {
      const plane = i < 18 ? 2 : i < 110 ? 1 : 0;
      const inBand = plane === 0 && i >= 190;
      let x, y;
      if (inBand) {
        const along = (rnd() - 0.5) * 1850;
        const perp = gauss() * 190;
        x = 770 + along * cosM - perp * sinM;
        y = 260 + along * sinM + perp * cosM;
      } else {
        const rad0 = Math.sqrt(65 * 65 + rnd() * (1420 * 1420 - 65 * 65));
        const ang0 = rnd() * Math.PI * 2;
        x = 800 + Math.cos(ang0) * rad0;
        y = -180 + Math.sin(ang0) * rad0;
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
          : 0.22 + Math.pow(rnd(), 2.8) * 0.24;
      const baseA = plane === 2
        ? 0.72 + rnd() * 0.22
        : plane === 1
          ? 0.30 + Math.pow(rnd(), 1.8) * 0.34
          : 0.10 + Math.pow(rnd(), 2.1) * 0.20;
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
      this.summitShake = 0;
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

      // Re-measure & reflow labels whenever stage resizes or webfonts finish loading
      if (this.stageEl && typeof ResizeObserver !== 'undefined') {
        this._resizeRaf = 0;
        this._ro = new ResizeObserver(() => {
          if (this._resizeRaf) cancelAnimationFrame(this._resizeRaf);
          this._resizeRaf = requestAnimationFrame(() => this._solveAndPlaceOverlay());
        });
        this._ro.observe(this.stageEl);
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
          <div class="db-mh-sub" id="db-mh-sub">69.2% TO FIRST LIGHT</div>
        </div>
        <div class="db-summit-slogan" id="db-summit-slogan" aria-live="polite">Seek the summit, at first light.</div>
        <div class="db-mini-dock" aria-label="Visualization controls">
          <button type="button" class="db-dock-btn" id="db-preview-btn">▶ Dawn 0→100</button>
          <span class="db-dock-sep" id="db-dock-sep" hidden></span>
          <button type="button" class="db-dock-btn db-dock-btn-ghost" id="db-live-btn" hidden>Live SOTA</button>
        </div>
      `;
      this.stageEl.appendChild(hud);

      this.elEyebrow = null;
      this.elTitle = hud.querySelector('#db-mh-title');
      this.elSub = hud.querySelector('#db-mh-sub');
      this.elScoreNum = null;
      this.elScoreUnit = null;
      this.elPhaseTxt = null;
      this.elSlogan = hud.querySelector('#db-summit-slogan');
      this.elPreviewBtn = hud.querySelector('#db-preview-btn');
      this.elDockSep = hud.querySelector('#db-dock-sep');
      this.elLiveBtn = hud.querySelector('#db-live-btn');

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
      this.summitShake = 0;
      this._lastHapticScore = 0;
      try { if (navigator.vibrate) navigator.vibrate(14); } catch {}
      if (this.elSlogan) this.elSlogan.classList.remove('visible');
      if (this.stageEl) this.stageEl.classList.remove('is-summit-slogan');
      if (this.elDockSep) this.elDockSep.hidden = true;
      if (this.elLiveBtn) this.elLiveBtn.hidden = true;
      if (this.elPreviewBtn) {
        this.elPreviewBtn.classList.add('active');
        this.elPreviewBtn.textContent = '⏸ Live SOTA';
      }
    }

    _enterSummit() {
      const wasPlaying = this.previewState === 'playing';
      this.previewPlaying = true;
      this.previewState = 'summit';
      this.previewScore = 100;
      this.previewProgress = 1;
      this.displayScore = 100;
      if (wasPlaying) {
        this.summitFlash = 1.0;
        this.summitShake = 1.0;
        try { if (navigator.vibrate) navigator.vibrate([22, 40, 50]); } catch {}
      }
      this._updateHudText(100);
      if (this.elSlogan) this.elSlogan.classList.add('visible');
      if (this.stageEl) this.stageEl.classList.add('is-summit-slogan');
      if (this.elPreviewBtn) {
        this.elPreviewBtn.classList.add('active');
        this.elPreviewBtn.textContent = '↺ Replay';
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
        this.elPreviewBtn.textContent = '▶ Dawn 0→100';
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
      const ver = '20261210s';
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
        this.elSub.textContent = val >= 99.5
          ? '100.0% SUMMIT REACHED'
          : `${rem}% TO FIRST LIGHT`;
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
      if (stageW >= 680) {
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

      // Measure actual rendered stage size & mobile camera crop to keep 100% undistorted sub-pixel alignment!
      const cam = this._getCamera();
      const { vx, vw, stageW, stageH, isMobileCrop } = cam;
      const vxMin = vx + 16;
      const vxMax = vx + vw - 16;
      this.svgEl.setAttribute('viewBox', `${vx} 0 ${vw} ${H}`);

      const pxToX = vw / Math.max(240, stageW);
      const pxToY = H / Math.max(180, stageH);

      if (n > 0) {
        // 1. Measure TRUE rendered width & height of every label in logical camera units
        items.forEach((it, idx) => {
          const el = it._lblEl;
          const wPx = el && el.offsetWidth > 10 ? el.offsetWidth : estLabelW(it.row.model, it.rank === 1) / pxToX;
          const hPx = el && el.offsetHeight > 8 ? el.offsetHeight : (it.rank === 1 ? 22 : 20);
          it.lw = wPx * pxToX + 10;
          it.lh = hPx * pxToY + 5;

          // Smart side assignment using TRUE measured width inside visible camera window [vxMin, vxMax]
          const pad = isMobileCrop ? 24 : 38;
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

          if (el) {
            const isLeft = it.side === 'left';
            const isTop = it.rank === 1;
            const wantCls = `db-ridge-lbl ${isLeft ? 'align-right' : 'align-left'}${isTop ? ' is-leader' : ''}`;
            if (el.className !== wantCls) {
              el.className = wantCls;
              el.innerHTML = this._buildLabelInnerHtml(it, isLeft);
            }
          }
        });

        // 2. True-Altitude-Anchored + Hard-Viewport-Safe Rank-Monotonic Y Solver:
        // - Softly anchors #01 near its true score altitude (so 30% never looks like 80%)
        // - HARD-GUARANTEES #01 >= hardTop (225) AND last model (GR00T) <= botLimit (838)
        //   so NO model can EVER clip off the top or bottom on ANY screen size!
        const hardTop = isMobileCrop ? 255 : 225;
        const botLimit = isMobileCrop ? 842 : 852;
        const ly = items.map(it => Math.max(hardTop, Math.min(botLimit, it.by)));

        const sameGap = (a, b) => (items[a].lh + items[b].lh) * 0.5 + (isMobileCrop ? 2 : 3);
        const globGap = (a, b) => (this.track === 'real' || (isMobileCrop && this.track === 'sim'))
          ? sameGap(a, b)
          : Math.max(15, (items[a].lh + items[b].lh) * 0.34);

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

        // Helper: compute slope-hugging X with full-label-height ridge clearance inside camera [vxMin, vxMax]
        const xPad = isMobileCrop ? 22 : 36;
        const rPad = isMobileCrop ? 20 : 32;
        const assignX = () => {
          items.forEach((it, i) => {
            it.ly = ly[i];
            const halfH = it.lh * 0.45;
            const rxMid = ridgeXAtY(this.track, it.ly);
            const rxTop = ridgeXAtY(this.track, it.ly - halfH);
            const rxBot = ridgeXAtY(this.track, it.ly + halfH);
            if (it.side === 'left') {
              const rxGuard = Math.min(rxMid, rxTop, rxBot);
              const targetX = Math.min(it.bx - xPad, rxGuard - rPad);
              it.lx = Math.max(vxMin + it.lw, targetX);
            } else {
              const rxGuard = Math.max(rxMid, rxTop, rxBot);
              const targetX = Math.max(it.bx + xPad, rxGuard + rPad);
              it.lx = Math.min(vxMax - it.lw, targetX);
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

        enforceVerticalHard(false);
        assignX();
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
      const summitLabelX = Math.max(vx + 96, Math.min(vx + vw - 96, APEX_X));
      let svgHtml = `
        <style>.db-summit-label{transition:opacity .35s ease}.is-summit-slogan .db-summit-label{opacity:0}</style>
        <polygon points="${(APEX_X - 6).toFixed(1)},${(APEX_Y - 62).toFixed(1)} ${(APEX_X + 6).toFixed(1)},${(APEX_Y - 62).toFixed(1)} ${APEX_X.toFixed(1)},${(APEX_Y - 51).toFixed(1)}"
          fill="rgba(255,224,142,0.94)" stroke="rgba(255,248,220,0.96)" stroke-width="0.9"/>
        <text class="db-summit-label" x="${summitLabelX.toFixed(1)}" y="${(APEX_Y - 74).toFixed(1)}" fill="rgba(255,244,210,0.98)" font-family="Consolas,var(--font-mono),monospace" font-size="11.5" font-weight="600" letter-spacing="0.28em" text-anchor="middle">100 · FIRST LIGHT</text>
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
        const chamfer = Math.min(dx * 0.55, Math.max(12, dy * 0.65));
        const ex = isLeft
          ? Math.max(endX + 4, it.bx - chamfer)
          : Math.min(endX - 4, it.bx + chamfer);
        svgHtml += `
          <path class="db-leader-elbow" data-elbow-id="${it.row.id}"
            d="M ${it.bx.toFixed(1)} ${it.by.toFixed(1)} L ${ex.toFixed(1)} ${it.ly.toFixed(1)} L ${endX.toFixed(1)} ${it.ly.toFixed(1)}"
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
      el.addEventListener('mouseenter', () => {
        // Hover ONLY highlights the hovered model's icon/label + opens adjacent tooltip;
        // 3D radar highlight & mountain luminance stay rock-steady on currently selected model until clicked!
        this._setHoverState(node.row.id, true);
        if (this.opts.onHover) {
          this.opts.onHover(node.row, node.rank, (node.bx / W) * 100, (node.by / H) * 100, this._tooltipDock(node));
        }
      });
      el.addEventListener('mouseleave', () => {
        this._setHoverState(null, true);
        if (this.opts.onLeave) {
          this.opts.onLeave(this.getRestingScore());
        }
      });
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

      // Subtle damped micro-shake on summit ignition (0.35s) for tactile impact
      let didShake = false;
      if (this.summitShake > 0.008) {
        this.summitShake = Math.max(0, this.summitShake - dt * 2.6);
        const amp = this.summitShake * this.summitShake * 4.5 * SX;
        const shX = Math.sin(tSec * 72.0) * amp;
        const shY = Math.cos(tSec * 86.0) * amp * 0.85;
        ctx.save();
        ctx.translate(shX, shY);
        didShake = true;
      }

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

      // 2. Banding-free GPU procedural sky + rotating fractal Milky Way + 460 orbiting stars, masked by sky_mask.png
      //    Completely replaces JPEG-quantized sky pixels (eliminating all horizontal chroma stripes on OLED/mobile!)
      if (this.skyMaskImg) {
        const SKY_STAGES = [
          { s: 0,   top: [2, 3, 7],     mid: [4, 7, 14],    low: [10, 15, 26],   glowA: 0.03 },
          { s: 22,  top: [2, 4, 8],     mid: [6, 11, 21],   low: [16, 23, 38],   glowA: 0.12 },
          { s: 44,  top: [3, 6, 12],    mid: [10, 17, 31],  low: [24, 33, 52],   glowA: 0.24 },
          { s: 72,  top: [7, 20, 40],   mid: [22, 37, 63],  low: [64, 73, 92],   glowA: 0.62 },
          { s: 100, top: [8, 27, 56],   mid: [29, 49, 82],  low: [86, 96, 118],  glowA: 0.90 }
        ];
        let sk0 = SKY_STAGES[0], sk1 = SKY_STAGES[SKY_STAGES.length - 1];
        for (let i = 0; i < SKY_STAGES.length - 1; i++) {
          if (s >= SKY_STAGES[i].s && s <= SKY_STAGES[i + 1].s) {
            sk0 = SKY_STAGES[i];
            sk1 = SKY_STAGES[i + 1];
            break;
          }
        }
        const sf = sk1.s === sk0.s ? 0 : (s - sk0.s) / (sk1.s - sk0.s);
        const lerpRgb = (a, b, f) =>
          `rgb(${Math.round(a[0] + (b[0] - a[0]) * f)},${Math.round(a[1] + (b[1] - a[1]) * f)},${Math.round(a[2] + (b[2] - a[2]) * f)})`;

        const sctx = this.sctx;
        sctx.setTransform(1, 0, 0, 1, 0, 0);
        sctx.clearRect(0, 0, CW, CH);
        sctx.setTransform(SX, 0, 0, SY, 0, 0);
        sctx.globalCompositeOperation = 'source-over';
        sctx.globalAlpha = 1.0;

        // 1. Deep Zenith -> Cool Alpine Horizon Aerial Perspective Gradient (creates true 3D atmospheric depth behind ridges)
        const skyGrad = sctx.createLinearGradient(0, 0, 0, H * 0.82);
        skyGrad.addColorStop(0.00, lerpRgb(sk0.top, sk1.top, sf));
        skyGrad.addColorStop(0.36, lerpRgb(sk0.mid, sk1.mid, sf));
        skyGrad.addColorStop(0.84, lerpRgb(sk0.low, sk1.low, sf));
        skyGrad.addColorStop(1.00, lerpRgb(sk0.low, sk1.low, sf));
        sctx.fillStyle = skyGrad;
        sctx.fillRect(0, 0, W, H);

        // 2. Cohesive Western Pre-Dawn Atmospheric Scattering (unifies the sunlit golden peak with the sky's light source!)
        const glowA = sk0.glowA + (sk1.glowA - sk0.glowA) * sf;
        if (glowA > 0.005) {
          const sunGrad = sctx.createRadialGradient(-W * 0.04, H * 0.76, 12, W * 0.08, H * 0.68, W * 0.78);
          sunGrad.addColorStop(0.00, `rgba(218, 162, 108, ${(glowA * 0.72).toFixed(3)})`);
          sunGrad.addColorStop(0.30, `rgba(164, 122, 104, ${(glowA * 0.34).toFixed(3)})`);
          sunGrad.addColorStop(0.62, `rgba(64, 82, 118, ${(glowA * 0.14).toFixed(3)})`);
          sunGrad.addColorStop(1.00, 'rgba(8, 16, 34, 0)');
          sctx.fillStyle = sunGrad;
          sctx.fillRect(0, 0, W, H);
        }

        // 3. Soft Distant Alpine Air-Glow Veil Behind the Mountain Shoulders (separates foreground granite from infinite space)
        const mistA = 0.22 + 0.18 * Math.min(1, s / 60);
        const mistGrad = sctx.createRadialGradient(W * 0.50, H * 0.76, W * 0.08, W * 0.50, H * 0.78, W * 0.64);
        mistGrad.addColorStop(0.00, `rgba(34, 52, 82, ${(mistA * 0.55).toFixed(3)})`);
        mistGrad.addColorStop(0.45, `rgba(20, 34, 58, ${(mistA * 0.30).toFixed(3)})`);
        mistGrad.addColorStop(1.00, 'rgba(6, 10, 22, 0)');
        sctx.fillStyle = mistGrad;
        sctx.fillRect(0, 0, W, H);

        // 4. 3-Depth-Plane Astronomical Sky (infinite deep cosmos + mid field + foreground hero stars + strong horizon extinction)
        if (this.skyMode === 'stars') {
          const mwVis = s <= 0 ? 1.0 : s >= 68 ? 0.0 : Math.pow(1.0 - s / 68.0, 1.35);
          if (mwVis > 0.008) {
            const rot = tSec * 0.0075;

            // Ultra-subtle distant galactic haze (whisper-quiet atmospheric depth, never a pasted band)
            sctx.save();
            sctx.globalCompositeOperation = 'screen';
            sctx.translate(this.POLE_X, this.POLE_Y);
            sctx.rotate(rot * 0.88);
            sctx.translate(-this.POLE_X, -this.POLE_Y);
            sctx.translate(770, 250);
            sctx.rotate(0.40);
            sctx.scale(1.0, 0.30);
            const mwOuter = sctx.createRadialGradient(0, 0, 30, 0, 0, 880);
            mwOuter.addColorStop(0.0, `rgba(104, 134, 198, ${(mwVis * 0.085).toFixed(3)})`);
            mwOuter.addColorStop(0.42, `rgba(64, 90, 152, ${(mwVis * 0.048).toFixed(3)})`);
            mwOuter.addColorStop(0.78, `rgba(30, 48, 92, ${(mwVis * 0.018).toFixed(3)})`);
            mwOuter.addColorStop(1.0, 'rgba(8, 14, 30, 0)');
            sctx.fillStyle = mwOuter;
            sctx.beginPath();
            sctx.arc(0, 0, 880, 0, Math.PI * 2);
            sctx.fill();
            sctx.restore();

            sctx.save();
            sctx.globalCompositeOperation = 'screen';
            for (let i = 0; i < this.orbitStars.length; i++) {
              const st = this.orbitStars[i];
              const vis = Math.max(0, Math.min(1, (st.fadeOut - s) / 22));
              if (vis <= 0.01) continue;
              const aCur = st.ang + rot * (st.rotMul || 1.0);
              const sx = this.POLE_X + Math.cos(aCur) * st.rad;
              const sy = this.POLE_Y + Math.sin(aCur) * st.rad;
              if (sx < -16 || sx > W + 16 || sy < -16 || sy > H * 0.72) continue;

              // Strong realistic alpine horizon mist extinction:
              // crisp high up in deep dark zenith, smoothly dissolving into the misty lower air behind the ridges!
              let hFade = 1.0;
              if (sy > H * 0.34) {
                const ht = Math.min(1, (sy - H * 0.34) / (H * 0.36));
                hFade = Math.pow(1.0 - ht, 1.85);
              }
              if (hFade <= 0.02) continue;

              const twAmt = st.plane === 2 ? 0.22 : st.plane === 1 ? 0.14 : 0.06;
              const tw = (1.0 - twAmt) + twAmt * (0.65 * Math.sin(tSec * st.spd + st.ph) + 0.35 * Math.sin(tSec * st.spd * 1.73 + st.ph * 2.1));
              const alpha = st.baseA * vis * tw * hFade * Math.min(1.0, mwVis * 1.15);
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
          }
        }

        // Mask the entire GPU sky + stars at native CW x CH for razor-sharp zero-halo ridge silhouette
        sctx.save();
        sctx.setTransform(1, 0, 0, 1, 0, 0);
        sctx.globalCompositeOperation = 'destination-in';
        sctx.globalAlpha = 1.0;
        sctx.drawImage(this.skyMaskImg, 0, 0, CW, CH);
        sctx.restore();

        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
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

      // 8. Summit beacon (100 · FIRST LIGHT) shared by all 4 ridges!
      const stw = 0.62 + 0.38 * Math.sin(tSec * 1.9 + 1.2);
      const nearSummit = s > 94;
      this._drawVerticalPillar(APEX_X, APEX_Y, nearSummit ? 66 : 48, nearSummit ? 2.6 : 1.75, nearSummit ? 1.05 : 0.66);
      if (s > 92) {
        this._draw3DHorizontalRings(APEX_X, APEX_Y, 44, tSec, ((s - 92) / 8.0) * 0.95);
      }
      this._drawBeacon(APEX_X, APEX_Y, nearSummit ? 3.8 : 2.35, stw, tSec * 0.35 + 0.5, true, nearSummit ? 1.15 : 0.82);

      if (didShake) {
        ctx.restore();
      }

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
