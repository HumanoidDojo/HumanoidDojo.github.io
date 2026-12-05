/* ==========================================================================
   HumanoidDojo — Official Paper V3(2) Data (2026-12-04)
   48 Unique Tasks (56 Across 4 Settings) · 141 Verifiable Sim Stages · 2,400 Demos
   29 Authors · 15 Collaborating Institutions · Tables 1–5 Exact Results
   ========================================================================== */

window.HUMANOIDDOJO_DATA = {
  repoUrl: 'https://github.com/HumanoidDojo',

  authors: [
    'Erxin Guo<sup>1,2,*,§</sup>', 'Jiaxu Kang<sup>1,3,*,§</sup>', 'Yucheng Huang<sup>1,*,§</sup>',
    'Jiangbo Pei<sup>1,*,§,‡</sup>', 'Feifan Wen<sup>1,§</sup>', 'Senrong Chen<sup>4,§</sup>',
    'Maosheng Sun<sup>1,§</sup>', 'Yujie Wei<sup>1,§</sup>', 'Zerong Guan<sup>1</sup>',
    'Kaiyang Li<sup>1</sup>', 'Xuhua Song<sup>1</sup>', 'Wenxun Zheng<sup>1</sup>',
    'Shangchen Zhou<sup>5</sup>', 'Huiping Cao<sup>2</sup>', 'Weili Guan<sup>1,3</sup>',
    'Ruiheng Zhang<sup>6</sup>', 'Xiu Su<sup>7</sup>', 'Xiaoxiao Long<sup>8</sup>',
    'Qiang Zhang<sup>9</sup>', 'Sicheng Zhao<sup>4</sup>', 'Xiaobo Xia<sup>9</sup>',
    'Jufeng Yang<sup>10</sup>', 'Bo Zhao<sup>11</sup>', 'Tongliang Liu<sup>12</sup>',
    'Liang Lin<sup>13</sup>', 'Cewu Lu<sup>11</sup>', 'Yihong Gong<sup>14</sup>',
    'Tianmiao Wang<sup>15</sup>', 'Shuo Yang<sup>1,†</sup>'
  ],

  affiliations: [
    '1 Harbin Institute of Technology, Shenzhen',
    '2 PengCheng Laboratory',
    '3 Shenzhen Loop Area Institute',
    '4 Tsinghua University',
    '5 Imperial College London',
    '6 Beijing Institute of Technology',
    '7 Central South University',
    '8 Nanjing University',
    '9 University of Science and Technology of China',
    '10 Nankai University',
    '11 Shanghai Jiao Tong University',
    '12 The University of Sydney',
    '13 Sun Yat-sen University',
    '14 Xi’an Jiaotong University',
    '15 Beihang University'
  ],

  hero: [
    {
      badge: '48 Unique Tasks (56 Across 4 Settings) · 141 Verifiable Stages · 2,400 Demos',
      title: 'HumanoidDojo',
      subtitle: 'Whole-Body Coordination · Long-Horizon · Dex & Tactile',
      image: 'assets/hero_scene_h09.png',
      alt: 'Unitree G1 humanoid stepping on trash pedal while holding bottle in HumanoidDojo apartment scene'
    },
    {
      badge: 'Fine-Grained Weighted Stage-Wise Scoring · Up to 6 Stages / Task',
      title: 'Long-Horizon Workflows',
      subtitle: 'Practical Apartment, Office, Store, Retail, Industrial, and Real-World Tasks',
      image: 'assets/Long_Horizon_Loco_Manipulation.png',
      alt: 'HumanoidDojo I09 Long-Horizon Loco-Manipulation trajectory figure'
    },
    {
      badge: 'MuJoCo Physics · Isaac Sim Rendering · 20-DoF Wuji Hand · Unitree G1 Real',
      title: 'Six Sim & Real Worlds',
      subtitle: '2,400 Whole-Body VR Teleoperation Demonstrations Across 4 Evaluation Settings',
      image: 'assets/four_scenes_preview.jpg',
      alt: 'HumanoidDojo four benchmark environments preview'
    }
  ],

  news: [
    {
      date: '2026-12-04',
      latest: true,
      en: 'Released <strong>HumanoidDojo V3</strong> paper & official interactive leaderboard across <strong>15 partner institutions</strong>, featuring <strong>2,400</strong> whole-body teleoperation demonstrations.'
    },
    {
      date: '2026-12-01',
      latest: false,
      en: 'Added <strong>GPT-6-Astra</strong> agentic policy evaluation (<strong>4.8% SR / 15.0 PS</strong>) and full <strong>Scene × Difficulty (BLM / ELM / CLM)</strong> analysis in Table 2.'
    },
    {
      date: '2026-11-28',
      latest: false,
      en: 'Completed systematic <strong>HumanoidDojo-Main</strong> benchmarking (Table 1): <strong>Xiaomi-Robotics-1</strong> leads at <strong>30.8% SR / 44.0 PS</strong>, followed by <strong>Fast-WAM</strong> (27.0% / 38.1) and <strong>π0.5</strong> (21.5% / 35.9).'
    },
    {
      date: '2026-11-20',
      latest: false,
      en: 'Extended evaluation to <strong>HumanoidDojo-Dex</strong> (20-DoF Wuji Hand v1), <strong>HumanoidDojo-Tac</strong> (33-taxel Dex3-1 & 24×32 Wuji TacMaps), and <strong>HumanoidDojo-Real</strong> (4 Unitree G1 tasks).'
    }
  ],

  arenaSpecs: [
    { label: 'HumanoidDojo-Main', val: '40 Tasks · 129 Stages', sub: 'Apartment (33), Office (28), Retail (34), Industry (34) · BLM / ELM / CLM' },
    { label: 'HumanoidDojo-Dex', val: '4 Tasks · 12 Stages', sub: 'Store environment with 20-DoF five-finger Wuji Hand v1 (200 demos)' },
    { label: 'HumanoidDojo-Tac', val: '8 Tasks · 23 Stages', sub: '3×11 Dex3-1 (33 taxels) & 24×32 Wuji (643 pts) contact-depth TacMaps' },
    { label: 'HumanoidDojo-Real', val: '4 Tasks · Unitree G1', sub: 'ZED Mini stereo RGB + SONIC WBC across RW1–RW4 (200 real demos)' }
  ],

  keyFindings: [
    {
      tag: 'DIFFICULTY CLIFF',
      stat: '27.6% → 19.2% → 3.6%',
      desc: 'Average SR across 6 learned policies drops sharply from Basic (BLM) to Extended (ELM) and Complex (CLM) tasks—hitting 0.0% on Office CLM.'
    },
    {
      tag: 'TACTILE TRADE-OFF',
      stat: '+6.3 pp vs −11.3 pp',
      desc: 'Contact-depth TacMaps boost 3-finger Dex3-1 SR (+6.3 pp Ψ₀, +1.3 pp XR-1) but currently hinder 20-DoF Wuji Hand policies (−7.5 / −11.3 pp).'
    },
    {
      tag: 'REAL-WORLD GAP',
      stat: '10.0% Peak Real SR',
      desc: 'On real Unitree G1 (Table 5), Ψ₀ achieves 20% SR on RW2 & RW4 (10% avg) while articulated/coordinated tasks RW1 & RW3 remain at 0%.'
    }
  ],

  tasksRow1: [
    { id: 'H10 · Pack toy and transport bin', cat: 'Apartment', diff: 'CLM (High)', horizon: '4 Stages', img: 'assets/tasks/h10.jpg', video: 'assets/videos/h10.mp4', en: 'Place teddy bear into storage bin on stool, then bimanually carry bin onto study desk.', metrics: 'Teddy bear remains inside bin; bin supported on desk and released ≥1s.' },
    { id: 'H08 · Open fridge and retrieve apple', cat: 'Apartment', diff: 'ELM (Med)', horizon: '4 Stages', img: 'assets/tasks/h08.jpg', video: 'assets/videos/h08.mp4', en: 'Open refrigerator door, grasp apple inside, walk to sink and release stably.', metrics: 'Target apple retrieved from fridge and released stably inside sink.' },
    { id: 'H07 · Transfer cup to side table', cat: 'Apartment', diff: 'ELM (Med)', horizon: '3 Stages', img: 'assets/tasks/h07.jpg', video: 'assets/videos/h07.mp4', en: 'Grasp cup from dining table, walk to living room sofa side table, and release.', metrics: 'Cup supported stably on living side table ≥1s after release.' },
    { id: 'H04 · Open washing machine door', cat: 'Apartment', diff: 'ELM (Med)', horizon: '3 Stages', img: 'assets/tasks/h06.jpg', video: 'assets/videos/h04.mp4', en: 'Bend down, grasp the washing machine door handle, and swing it open along its hinge.', metrics: 'Door opened ≥0.65 rad and held stably for 1s.' },
    { id: 'O04 · Retrieve slanted file box', cat: 'Office', diff: 'ELM (Med)', horizon: '3 Stages', img: 'assets/tasks/o08.jpg', video: 'assets/videos/o04.mp4', en: 'Pull slanted file box out along its slot and place it cleanly on desk S01.', metrics: 'File box supported on desk S01 ≥1s without disturbing neighbors.' }
  ],

  tasksRow2: [
    { id: 'R07 · Lift floor basket onto counter', cat: 'Retail', diff: 'ELM (Med)', horizon: '4 Stages', img: 'assets/tasks/r07.jpg', video: 'assets/videos/r07.mp4', en: 'Squat to grasp floor shopping basket handle, lift, walk, and place onto checkout counter.', metrics: 'Basket base supported on checkout counter ≥1s after release.' },
    { id: 'R08 · Open cooler and retrieve drink', cat: 'Retail', diff: 'ELM (Med)', horizon: '4 Stages', img: 'assets/tasks/r08.jpg', video: 'assets/videos/r08.mp4', en: 'Grasp cooler handle, open door, retrieve target beverage bottle to checkout counter.', metrics: 'Handle contact door open + same bottle placed stably on counter ≥1s.' },
    { id: 'R09 · Place bottom shelf item in basket', cat: 'Retail', diff: 'CLM (High)', horizon: '3 Stages', img: 'assets/tasks/r09.jpg', video: 'assets/videos/r09.mp4', en: 'Select boxed product from bottom shelf and carry it to the wall-side shopping basket.', metrics: 'Target box stably supported inside shopping basket ≥1s.' },
    { id: 'R05 · Shelf box to checkout counter', cat: 'Retail', diff: 'ELM (Med)', horizon: '3 Stages', img: 'assets/tasks/r10.jpg', video: 'assets/videos/r04.mp4', en: 'Pick boxed item from retail shelf, turn, and place stably onto checkout counter.', metrics: 'Target product stably supported on checkout counter ≥1s.' },
    { id: 'O07 · Push office chair to desk', cat: 'Office', diff: 'ELM (Med)', horizon: '3 Stages', img: 'assets/tasks/o07.jpg', video: 'assets/videos/o06.mp4', en: 'Push wheeled ergonomic chair from window workstation to target parking zone.', metrics: 'Chair enters 50 cm target zone at ≤0.08 m/s and holds ≥1s.' }
  ],

  tasksRow3: [
    { id: 'I09 · Pack parts and transport cart', cat: 'Industry', diff: 'CLM (High)', horizon: '6 Stages', img: 'assets/tasks/i09.jpg', video: 'assets/videos/i09.mp4', en: 'Collect 3 parts into bin, place bin on upper cart tier, push cart to parts table.', metrics: 'All 3 parts in bin + bin on upper cart tier + cart within 20 cm of goal.' },
    { id: 'I07 · Move palletized box to shelf', cat: 'Industry', diff: 'ELM (Med)', horizon: '3 Stages', img: 'assets/tasks/i07.jpg', video: 'assets/videos/i07.mp4', en: 'Bimanually lift upper-tier palletized box without disturbing neighbors and place on shelf.', metrics: 'Target box stably placed on shelf with zero neighbor toppling.' },
    { id: 'I06 · Move box from conveyor to shelf', cat: 'Industry', diff: 'ELM (Med)', horizon: '4 Stages', img: 'assets/tasks/i06.jpg', video: 'assets/videos/i06.mp4', en: 'Lift medium carton from conveyor belt with both arms and place into second-tier rack slot.', metrics: 'Handle-free bimanual carry + box supported on target rack tier.' },
    { id: 'H10 · Pack & carry storage bin', cat: 'Apartment', diff: 'CLM (High)', horizon: '4 Stages', img: 'assets/tasks/h10.jpg', video: 'assets/videos/h10.mp4', en: 'Place teddy bear into storage bin on stool, then bimanually carry bin onto study desk.', metrics: 'Teddy bear remains inside bin; bin supported on desk ≥1s.' },
    { id: 'R07 · Whole-body squat basket lift', cat: 'Retail', diff: 'ELM (Med)', horizon: '4 Stages', img: 'assets/tasks/r07.jpg', video: 'assets/videos/r07.mp4', en: 'Deep whole-body squat to lift floor basket and transfer onto checkout counter.', metrics: 'Zero-fall squat lift + stable placement on counter ≥1s.' }
  ],

  /* Dynamic Per-Track Schemas & Exact V3 (2) Tables 1, 3, 4, 5 (4 Separate Tracks) */
  trackSchemas: {
    sim: {
      title: 'HumanoidDojo-Main (Table 1 · 40 Tasks)',
      c1: 'Apartment', c2: 'Office', c3: 'Retail', c4: 'Industry',
      scoreLabel: 'Avg PS', srLabel: 'Avg SR'
    },
    dex: {
      title: 'HumanoidDojo-Dex (Table 3 · 20-DoF Wuji Hand)',
      c1: 'S01', c2: 'S02', c3: 'S03', c4: 'S04',
      scoreLabel: 'Avg PS', srLabel: 'Avg SR'
    },
    tac: {
      title: 'HumanoidDojo-Tac (Table 4 · 8 Tactile Tasks)',
      c1: 'I01 (Dex3)', c2: 'H05 (Dex3)', c3: 'O03 (Dex3)', c4: 'R06 (Dex3)',
      scoreLabel: 'Avg PS', srLabel: 'Avg SR'
    },
    real: {
      title: 'HumanoidDojo-Real (Table 5 · Unitree G1)',
      c1: 'RW1 Drawer', c2: 'RW2 Cushion', c3: 'RW3 Pedal', c4: 'RW4 Kneel',
      scoreLabel: 'Avg SR', srLabel: 'Avg SR'
    }
  },

  leaderboard: {
    sim: [
      { id: 'xiaomi-r1', short: 'XM', model: 'Xiaomi-Robotics-1', type: 'VLA', contributor: 'SONIC · BS 64', score: 44.0, sr: 30.8, c1: 37.6, c2: 35.1, c3: 54.9, c4: 48.3 },
      { id: 'fastwam', short: 'FW', model: 'Fast-WAM', type: 'WAM', contributor: 'SONIC · BS 128', score: 38.1, sr: 27.0, c1: 41.9, c2: 33.8, c3: 29.7, c4: 47.2 },
      { id: 'pi05', short: 'π0.5', model: 'π0.5', type: 'VLA', contributor: 'SONIC · BS 128', score: 35.9, sr: 21.5, c1: 39.8, c2: 31.7, c3: 31.7, c4: 40.6 },
      { id: 'xr1', short: 'XR', model: 'XR-1', type: 'WAM', contributor: 'SONIC · BS 128', score: 28.5, sr: 18.5, c1: 33.1, c2: 26.6, c3: 26.8, c4: 27.6 },
      { id: 'psi0', short: 'Ψ0', model: 'Ψ0', type: 'VLA', contributor: 'SONIC · BS 128', score: 23.0, sr: 12.0, c1: 24.9, c2: 20.1, c3: 22.2, c4: 24.7 },
      { id: 'gpt6-astra', short: 'G6', model: 'GPT-6-Astra', type: 'Planner', contributor: 'Agentic · IK+WBC', score: 15.0, sr: 4.8, c1: 23.9, c2: 17.0, c3: 3.1, c4: 15.9 },
      { id: 'groot17', short: 'GR', model: 'GR00T N1.7', type: 'VLA', contributor: 'SONIC · BS 128', score: 7.6, sr: 1.9, c1: 1.8, c2: 11.8, c3: 6.2, c4: 10.7 }
    ],
    dex: [
      { id: 'xr1-dex', short: 'XR', model: 'XR-1 (Wuji Hand)', type: 'WAM', contributor: 'w/o Tactile · 4 Tasks', score: 45.6, sr: 31.3, c1: 48.3, c2: 73.5, c3: 48.7, c4: 11.8 },
      { id: 'psi0-dex', short: 'Ψ0', model: 'Ψ0 (Wuji Hand)', type: 'VLA', contributor: 'w/o Tactile · 4 Tasks', score: 29.5, sr: 16.3, c1: 15.3, c2: 55.3, c3: 31.3, c4: 16.2 }
    ],
    tac: [
      { id: 'xr1-tac0', short: 'XR', model: 'XR-1 (w/o Tactile)', type: 'WAM', contributor: '8 Tasks · No TacMap', score: 33.3, sr: 20.6, c1: 11.4, c2: 42.4, c3: 0.0, c4: 30.2 },
      { id: 'psi0-tac1', short: 'Ψ0', model: 'Ψ0 (w/ Tactile)', type: 'VLA', contributor: '8 Tasks · TacMap', score: 29.0, sr: 14.4, c1: 8.6, c2: 39.1, c3: 30.0, c4: 61.4 },
      { id: 'psi0-tac0', short: 'Ψ0', model: 'Ψ0 (w/o Tactile)', type: 'VLA', contributor: '8 Tasks · No TacMap', score: 28.6, sr: 15.0, c1: 14.3, c2: 52.3, c3: 20.0, c4: 23.8 },
      { id: 'xr1-tac1', short: 'XR', model: 'XR-1 (w/ Tactile)', type: 'WAM', contributor: '8 Tasks · TacMap', score: 27.7, sr: 15.6, c1: 22.9, c2: 16.8, c3: 0.0, c4: 26.7 }
    ],
    real: [
      { id: 'psi0-real', short: 'Ψ0', model: 'Ψ0 (Unitree G1)', type: 'VLA', contributor: 'Table 5 · Real SR', score: 10.0, sr: 10.0, c1: 0.0, c2: 20.0, c3: 0.0, c4: 20.0 },
      { id: 'groot-real', short: 'GR', model: 'GR00T N1.7 (G1)', type: 'VLA', contributor: 'Table 5 · Real SR', score: 0.0, sr: 0.0, c1: 0.0, c2: 0.0, c3: 0.0, c4: 0.0 }
    ]
  },

  /* Table 2 Difficulty Breakdown (BLM / ELM / CLM Average SR & PS across 4 envs) */
  modelDetails: {
    'xiaomi-r1': {
      citation: 'X. R. Team et al. (2026)',
      summary: 'Highest overall SR (30.8%) and PS (44.0) on HumanoidDojo-Main, with a standout +21 pp lead in Retail (43.5% SR / 54.9 PS).',
      blm: '46.3% / 54.1', elm: '31.0% / 46.5', clm: '6.9% / 22.8',
      rollouts: [
        { env: 'Apartment', score: '30.0% SR · 37.6 PS', video: 'assets/videos/h10.mp4', poster: 'assets/tasks/h10.jpg', task: 'H10 · Pack toy & transport bin' },
        { env: 'Office', score: '21.5% SR · 35.1 PS', video: 'assets/videos/o06.mp4', poster: 'assets/tasks/o07.jpg', task: 'O07 · Push office chair' },
        { env: 'Retail', score: '43.5% SR · 54.9 PS', video: 'assets/videos/r07.mp4', poster: 'assets/tasks/r07.jpg', task: 'R07 · Lift floor basket' },
        { env: 'Industry', score: '28.0% SR · 48.3 PS', video: 'assets/videos/i09.mp4', poster: 'assets/tasks/i09.jpg', task: 'I09 · Pack parts & push cart' }
      ]
    },
    'fastwam': {
      citation: 'Yuan et al. (2026)',
      summary: 'Strongest World-Action Model (27.0% SR / 38.1 PS), achieving the highest SR in Apartment (34.5%), Office (22.5%), and Industry (28.5%).',
      blm: '40.4% / 45.9', elm: '28.5% / 40.9', clm: '3.1% / 19.8',
      rollouts: [
        { env: 'Apartment', score: '34.5% SR · 41.9 PS', video: 'assets/videos/h08.mp4', poster: 'assets/tasks/h08.jpg', task: 'H08 · Open fridge & retrieve apple' },
        { env: 'Office', score: '22.5% SR · 33.8 PS', video: 'assets/videos/o04.mp4', poster: 'assets/tasks/o08.jpg', task: 'O04 · Retrieve slanted file box' },
        { env: 'Retail', score: '22.5% SR · 29.7 PS', video: 'assets/videos/r08.mp4', poster: 'assets/tasks/r08.jpg', task: 'R08 · Open cooler & retrieve drink' },
        { env: 'Industry', score: '28.5% SR · 47.2 PS', video: 'assets/videos/i07.mp4', poster: 'assets/tasks/i07.jpg', task: 'I07 · Move palletized box' }
      ]
    },
    'pi05': {
      citation: 'Black et al. (2025)',
      summary: 'Balanced generalist VLA (21.5% SR / 35.9 PS), leading all policies on Complex Long-Horizon (CLM) tasks in Apartment (20.0% SR) and Industry (12.5% SR).',
      blm: '28.8% / 39.5', elm: '22.5% / 37.8', clm: '8.1% / 25.9',
      rollouts: [
        { env: 'Apartment', score: '29.0% SR · 39.8 PS', video: 'assets/videos/h07.mp4', poster: 'assets/tasks/h07.jpg', task: 'H07 · Transfer cup to side table' },
        { env: 'Office', score: '17.5% SR · 31.7 PS', video: 'assets/videos/o06.mp4', poster: 'assets/tasks/o07.jpg', task: 'O07 · Push office chair' },
        { env: 'Retail', score: '19.5% SR · 31.7 PS', video: 'assets/videos/r09.mp4', poster: 'assets/tasks/r09.jpg', task: 'R09 · Bottom shelf item to basket' },
        { env: 'Industry', score: '20.0% SR · 40.6 PS', video: 'assets/videos/i06.mp4', poster: 'assets/tasks/i06.jpg', task: 'I06 · Conveyor box to shelf' }
      ]
    },
    'xr1': {
      citation: 'Fan et al. (2026)',
      summary: 'Strong dexterous generalization: 18.5% SR / 28.5 PS on Main and #1 on HumanoidDojo-Dex (31.3% SR / 45.6 PS with 20-DoF Wuji Hand v1).',
      blm: '29.6% / 37.3', elm: '18.3% / 28.6', clm: '2.5% / 15.3',
      rollouts: [
        { env: 'Apartment', score: '21.5% SR · 33.1 PS', video: 'assets/videos/h04.mp4', poster: 'assets/tasks/h06.jpg', task: 'H04 · Open washing machine' },
        { env: 'Office', score: '16.0% SR · 26.6 PS', video: 'assets/videos/o04.mp4', poster: 'assets/tasks/o08.jpg', task: 'O04 · Retrieve file box' },
        { env: 'Retail', score: '18.0% SR · 26.8 PS', video: 'assets/videos/r04.mp4', poster: 'assets/tasks/r10.jpg', task: 'R05 · Shelf box to counter' },
        { env: 'Industry', score: '18.5% SR · 27.6 PS', video: 'assets/videos/i09.mp4', poster: 'assets/tasks/i09.jpg', task: 'I09 · Pack parts & push cart' }
      ]
    },
    'psi0': {
      citation: 'Wei, Jing, et al. (2026)',
      summary: 'Humanoid-focused VLA evaluated across all 4 settings (12.0% SR / 23.0 PS on Main; #1 on HumanoidDojo-Real at 10.0% SR on physical Unitree G1).',
      blm: '18.3% / 22.9', elm: '12.5% / 26.6', clm: '1.3% / 14.0',
      rollouts: [
        { env: 'Apartment', score: '17.0% SR · 24.9 PS', video: 'assets/videos/h10.mp4', poster: 'assets/tasks/h10.jpg', task: 'H10 · Pack toy & transport bin' },
        { env: 'Office', score: '8.0% SR · 20.1 PS', video: 'assets/videos/o06.mp4', poster: 'assets/tasks/o07.jpg', task: 'O07 · Push office chair' },
        { env: 'Retail', score: '14.0% SR · 22.2 PS', video: 'assets/videos/r07.mp4', poster: 'assets/tasks/r07.jpg', task: 'R07 · Lift floor basket' },
        { env: 'Industry', score: '9.0% SR · 24.7 PS', video: 'assets/videos/i06.mp4', poster: 'assets/tasks/i06.jpg', task: 'I06 · Conveyor box to shelf' }
      ]
    },
    'gpt6-astra': {
      citation: 'OpenAI (2026) · Agentic Policy',
      summary: 'Zero-shot agentic planner using IK + decoupled WBC (4.8% SR / 15.0 PS overall), with standout semantic wins on O07 (60.0% SR / 71.4 PS) and I04 (20.0% / 80.0).',
      blm: 'Agentic (Zero-shot)', elm: 'IK + Decoupled WBC', clm: 'Table 10 Per-Task',
      rollouts: [
        { env: 'Apartment', score: '11.0% SR · 23.9 PS', video: 'assets/videos/h07.mp4', poster: 'assets/tasks/h07.jpg', task: 'H07 · Transfer cup to side table' },
        { env: 'Office', score: '6.0% SR · 17.0 PS', video: 'assets/videos/o06.mp4', poster: 'assets/tasks/o07.jpg', task: 'O07 · Push chair (60% SR!)' },
        { env: 'Retail', score: '0.0% SR · 3.1 PS', video: 'assets/videos/r08.mp4', poster: 'assets/tasks/r08.jpg', task: 'R08 · Open cooler' },
        { env: 'Industry', score: '2.0% SR · 15.9 PS', video: 'assets/videos/i07.mp4', poster: 'assets/tasks/i07.jpg', task: 'I04/I07 · Box transport' }
      ]
    },
    'groot17': {
      citation: 'NVIDIA (2025)',
      summary: 'Generalist VLA baseline (1.9% SR / 7.6 PS on Main; 0.0% on Real), highlighting the difficulty of multi-stage whole-body loco-manipulation.',
      blm: '2.1% / 7.2', elm: '2.5% / 8.7', clm: '0.0% / 5.6',
      rollouts: [
        { env: 'Apartment', score: '0.5% SR · 1.8 PS', video: 'assets/videos/h04.mp4', poster: 'assets/tasks/h06.jpg', task: 'H04 · Open washing machine' },
        { env: 'Office', score: '3.0% SR · 11.8 PS', video: 'assets/videos/o04.mp4', poster: 'assets/tasks/o08.jpg', task: 'O04 · Retrieve file box' },
        { env: 'Retail', score: '0.5% SR · 6.2 PS', video: 'assets/videos/r04.mp4', poster: 'assets/tasks/r10.jpg', task: 'R05 · Shelf box to counter' },
        { env: 'Industry', score: '3.5% SR · 10.7 PS', video: 'assets/videos/i06.mp4', poster: 'assets/tasks/i06.jpg', task: 'I06 · Conveyor box to shelf' }
      ]
    }
  },

  ecosystemPills: [
    'Unitree G1 (29-DoF)', 'SONIC WBC', 'MuJoCo Physics', 'NVIDIA Isaac Sim', 'Blender 3D',
    'Dex3-1 (7-DoF)', 'Wuji Hand v1 (20-DoF)', '3×11 & 24×32 TacMaps', 'D435i / ZED Mini',
    'PICO VR Teleop', 'Xiaomi-Robotics-1', 'Fast-WAM', 'π0.5', 'XR-1', 'Ψ0', 'GPT-6-Astra', 'GR00T N1.7'
  ],

  universities: [
    'inst_01.png', 'inst_02.png', 'inst_03.png', 'inst_04.png', 'inst_05.png',
    'inst_06.png', 'inst_07.png', 'inst_08.png', 'inst_09.png', 'inst_10.png',
    'inst_11.png', 'inst_12.png', 'inst_13.png', 'inst_14.png', 'inst_15.png'
  ],

  mascotQuips: [
    '48 Unique Tasks · 141 Stages!',
    '2,400 VR Teleop Demos ready!',
    'From Midnight to 100% Dawn 🌅',
    'SONIC Whole-Body Control active!',
    'Try hovering the Dawn slider ✨'
  ],

  bibtex: `@article{guo2026humanoiddojo,
  title   = {HumanoidDojo: A Comprehensive Humanoid Loco-Manipulation Benchmark for Whole-Body Coordination and Long-Horizon Tasks},
  author  = {Guo, Erxin and Kang, Jiaxu and Huang, Yucheng and Pei, Jiangbo and Wen, Feifan and Chen, Senrong and Sun, Maosheng and Wei, Yujie and Guan, Zerong and Li, Kaiyang and Song, Xuhua and Zheng, Wenxun and Zhou, Shangchen and Cao, Huiping and Guan, Weili and Zhang, Ruiheng and Su, Xiu and Long, Xiaoxiao and Zhang, Qiang and Zhao, Sicheng and Xia, Xiaobo and Yang, Jufeng and Zhao, Bo and Liu, Tongliang and Lin, Liang and Lu, Cewu and Gong, Yihong and Wang, Tianmiao and Yang, Shuo},
  journal = {arXiv preprint arXiv:2612.xxxxx},
  year    = {2026},
  url     = {https://humanoiddojo.github.io/}
}`
};
