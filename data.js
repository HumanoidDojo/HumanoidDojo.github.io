/* ==========================================================================
   HumanoidDojo — Official Paper V3(3) Data (2026-12-08)
   56 Tasks Across 4 Settings · 164 Verifiable Stages · 2,800 Demos
   29 Authors · 15 Collaborating Institutions · Tables 1–6 Exact Results
   ========================================================================== */

window.HUMANOIDDOJO_DATA = {
  repoUrl: 'https://github.com/HumanoidDojo',

  authors: [
    'Erxin Guo<sup>1,2,*,§</sup>', 'Jiaxu Kang<sup>1,3,*,§</sup>', 'Yucheng Huang<sup>1,*,§</sup>',
    'Jiangbo Pei<sup>1,*,§,‡</sup>', 'Feifan Wen<sup>1,§</sup>', 'Senrong Chen<sup>4,§</sup>',
    'Maosheng Sun<sup>1,§</sup>', 'Yujie Wei<sup>1,§</sup>', 'Zerong Guan<sup>1</sup>',
    'Kaiyang Li<sup>1</sup>', 'Xuhua Song<sup>1</sup>', 'Wenxun Zheng<sup>1</sup>',
    'Shangchen Zhou<sup>5</sup>', 'Guiping Cao<sup>2</sup>', 'Weili Guan<sup>1,3</sup>',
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
      badge: '56 Tasks Across 4 Settings · 164 Verifiable Stages · 2,800 Demos',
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
      title: 'Six Environments',
      subtitle: '2,800 Whole-Body VR Teleoperation Demonstrations Across 4 Evaluation Settings',
      image: 'assets/four_scenes_preview.jpg',
      alt: 'HumanoidDojo four benchmark environments preview'
    }
  ],

  news: [
    {
      date: '2026-12-04',
      latest: true,
      en: 'Released <strong>HumanoidDojo</strong> paper & official interactive leaderboard across <strong>15 partner institutions</strong>, featuring <strong>56 tasks</strong>, <strong>164 stages</strong>, and <strong>2,800</strong> whole-body teleoperation demonstrations.'
    },
    {
      date: '2026-12-01',
      latest: false,
      en: 'Added <strong>GPT-6-Astra</strong> agentic policy evaluation (<strong>4.8% SR / 15.0 PS</strong>) and full <strong>Scene × Difficulty (BLM / ELM / CLM)</strong> analysis in Table 2.'
    },
    {
      date: '2026-11-28',
      latest: false,
      en: 'Completed systematic <strong>HumanoidDojo-Main</strong> benchmarking (Table 1): <strong>Xiaomi-Robotics-1</strong> leads at <strong>30.8% SR / 44.0 PS</strong>, followed by <strong>Fast-WAM</strong> (27.0% / 38.1) and <strong>π0.5</strong> (21.5% / 36.0).'
    },
    {
      date: '2026-11-20',
      latest: false,
      en: 'Extended evaluation to <strong>HumanoidDojo-Dex</strong> (20-DoF Wuji Hand v1), <strong>HumanoidDojo-Tac</strong> (33-taxel Dex3-1 & 24×32 Wuji TacMaps), and <strong>HumanoidDojo-Real</strong> (4 Unitree G1 tasks).'
    }
  ],

  leaderboardNews: [
    {
      date: '2026/12/08',
      latest: true,
      en: 'Updated <a href="https://robotics.xiaomi.com/robot-static-resource/xiaomi-robotics-1/" target="_blank" rel="noopener">Xiaomi-Robotics-1</a> (30.8% SR / 44.0 PS on Main), <a href="https://www.physicalintelligence.company/blog/pi05" target="_blank" rel="noopener">π0.5</a> (21.5% / 36.0 on Main · 27.5% / 39.9 on Dex · 21.3% / 41.0 on Tac Wuji), and <a href="https://yuantianyuan01.github.io/FastWAM/" target="_blank" rel="noopener">Fast-WAM</a> (27.0% / 38.1 on Main) across all four suites.'
    },
    {
      date: '2026/12/04',
      latest: false,
      en: 'Official release of <strong>HumanoidDojo v1.0</strong> benchmark across Main (40 tasks), Dex (4 tasks), Tac (8 tasks), and Real (4 physical Unitree G1 tasks) with 2,800 demonstrations.'
    },
    {
      date: '2026/12/01',
      latest: false,
      en: 'Add <a href="https://openai.com/" target="_blank" rel="noopener">GPT-6-Astra</a> (4.8% SR / 15.0 PS, agentic IK + decoupled WBC policy) to the HumanoidDojo-Main leaderboard.'
    },
    {
      date: '2026/11/28',
      latest: false,
      en: 'Add <a href="https://github.com/Open-X-Humanoid/XR-1" target="_blank" rel="noopener">XR-1</a> (#1 on Dex at 31.3% SR / 45.6 PS · 18.5% / 28.5 on Main), <a href="https://psi-lab.ai/Psi0/" target="_blank" rel="noopener">Ψ0</a> (#1 on Tac Dex3-1 at 20.0% / 34.8 · 12.0% / 23.0 on Main), and <a href="https://www.nvidia.com/en-us/industries/robotics/isaac-groot/" target="_blank" rel="noopener">GR00T N1.7</a> (1.9% / 7.6) to the simulation leaderboards.'
    },
    {
      date: '2026/11/20',
      latest: false,
      en: 'Add physical Unitree G1 evaluations to <strong>HumanoidDojo-Real</strong>: <a href="https://robotics.xiaomi.com/robot-static-resource/xiaomi-robotics-1/" target="_blank" rel="noopener">Xiaomi-Robotics-1</a>, <a href="https://www.physicalintelligence.company/blog/pi05" target="_blank" rel="noopener">π0.5</a>, and <a href="https://github.com/Open-X-Humanoid/XR-1" target="_blank" rel="noopener">XR-1</a> tie at 20.0% avg SR, followed by <a href="https://psi-lab.ai/Psi0/" target="_blank" rel="noopener">Ψ0</a> (10.0%).'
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
      stat: '28.9% → 18.4% → 3.6%',
      desc: 'Average SR across 6 learned policies drops sharply from Basic (BLM) to Extended (ELM) and Coupled (CLM) tasks—hitting 0.0% on Office CLM.'
    },
    {
      tag: 'TACTILE TRADE-OFF',
      stat: '8.1%→9.6% vs 17.9%→11.9%',
      desc: 'Across 6 policies (Table 5), contact-depth TacMaps raise Dex3-1 mean SR (8.1% → 9.6%) but reduce 20-DoF Wuji Hand mean SR (17.9% → 11.9%).'
    },
    {
      tag: 'REAL-WORLD GAP',
      stat: '20.0% Peak Real SR',
      desc: 'On physical Unitree G1 (Table 6), π0.5, Xiaomi-Robotics-1, and XR-1 tie at 20.0% avg SR with complementary per-task strengths, followed by Ψ0 (10.0%) and GR00T N1.7 (0.0%).'
    }
  ],

  tasksRow1: [
    { id: 'H10 · Pack toy and transport bin', cat: 'Apartment', diff: 'CLM (Coupled)', horizon: '4 Stages', img: 'assets/tasks/h10.jpg', video: 'assets/videos/h10.mp4', en: 'Place teddy bear into storage bin on stool, then bimanually carry bin onto study desk.', metrics: 'Teddy bear remains inside bin; bin supported on desk and released ≥1s.' },
    { id: 'H08 · Open fridge and retrieve apple', cat: 'Apartment', diff: 'ELM (Extended)', horizon: '4 Stages', img: 'assets/tasks/h08.jpg', video: 'assets/videos/h08.mp4', en: 'Open refrigerator door, grasp apple inside, walk to sink and release stably.', metrics: 'Target apple retrieved from fridge and released stably inside sink.' },
    { id: 'H07 · Transfer cup to side table', cat: 'Apartment', diff: 'ELM (Extended)', horizon: '3 Stages', img: 'assets/tasks/h07.jpg', video: 'assets/videos/h07.mp4', en: 'Grasp cup from dining table, walk to living room sofa side table, and release.', metrics: 'Cup supported stably on living side table ≥1s after release.' },
    { id: 'H04 · Open washing machine', cat: 'Apartment', diff: 'ELM (Extended)', horizon: '3 Stages', img: 'assets/tasks/h04.jpg', video: 'assets/videos/h04.mp4', en: 'Bend down, grasp the washing machine door handle, and swing it open along its hinge.', metrics: 'Door opened ≥0.65 rad and held stably for 1s.' },
    { id: 'O04 · Retrieve and transfer file box', cat: 'Office', diff: 'ELM (Extended)', horizon: '3 Stages', img: 'assets/tasks/o04.jpg', video: 'assets/videos/o04.mp4', en: 'Pull slanted file box out along its slot and place it cleanly on desk S01.', metrics: 'File box supported on desk S01 ≥1s without disturbing neighbors.' }
  ],

  tasksRow2: [
    { id: 'R07 · Lift floor basket onto counter', cat: 'Retail', diff: 'ELM (Extended)', horizon: '4 Stages', img: 'assets/tasks/r07.jpg', video: 'assets/videos/r07.mp4', en: 'Squat to grasp floor shopping basket handle, lift, walk, and place onto checkout counter.', metrics: 'Basket base supported on checkout counter ≥1s after release.' },
    { id: 'R08 · Open cooler and retrieve drink', cat: 'Retail', diff: 'ELM (Extended)', horizon: '4 Stages', img: 'assets/tasks/r08.jpg', video: 'assets/videos/r08.mp4', en: 'Grasp cooler handle, open door, retrieve target beverage bottle to checkout counter.', metrics: 'Handle contact door open + same bottle placed stably on counter ≥1s.' },
    { id: 'R09 · Place bottom-shelf item in basket', cat: 'Retail', diff: 'CLM (Coupled)', horizon: '3 Stages', img: 'assets/tasks/r09.jpg', video: 'assets/videos/r09.mp4', en: 'Select boxed product from bottom shelf and carry it to the wall-side shopping basket.', metrics: 'Target box stably supported inside shopping basket ≥1s.' },
    { id: 'R04 · Place bottled drink in basket', cat: 'Retail', diff: 'ELM (Extended)', horizon: '3 Stages', img: 'assets/tasks/r04.jpg', video: 'assets/videos/r04.mp4', en: 'Pick bottled drink from retail shelf and place stably inside the shopping basket.', metrics: 'Target bottle stably supported inside shopping basket ≥1s.' },
    { id: 'O06 · Open drawer and retrieve stapler', cat: 'Office', diff: 'ELM (Extended)', horizon: '3 Stages', img: 'assets/tasks/o06.jpg', video: 'assets/videos/o06.mp4', en: 'Open the office desk drawer, grasp the stapler inside, and place it stably on the desk.', metrics: 'Stapler retrieved from drawer and supported on tabletop ≥1s.' }
  ],

  tasksRow3: [
    { id: 'I09 · Pack parts and transport cart', cat: 'Industry', diff: 'CLM (Coupled)', horizon: '6 Stages', img: 'assets/tasks/i09.jpg', video: 'assets/videos/i09.mp4', en: 'Collect 3 parts into bin, place bin on upper cart tier, push cart to parts table.', metrics: 'All 3 parts in bin + bin on upper cart tier + cart within 20 cm of goal.' },
    { id: 'I07 · Move palletized box to shelf', cat: 'Industry', diff: 'ELM (Extended)', horizon: '3 Stages', img: 'assets/tasks/i07.jpg', video: 'assets/videos/i07.mp4', en: 'Bimanually lift upper-tier palletized box without disturbing neighbors and place on shelf.', metrics: 'Target box stably placed on shelf with zero neighbor toppling.' },
    { id: 'I06 · Move box from conveyor to shelf', cat: 'Industry', diff: 'ELM (Extended)', horizon: '4 Stages', img: 'assets/tasks/i06.jpg', video: 'assets/videos/i06.mp4', en: 'Lift medium carton from conveyor belt with both arms and place into second-tier rack slot.', metrics: 'Handle-free bimanual carry + box supported on target rack tier.' },
    { id: 'H10 · Pack toy and transport bin', cat: 'Apartment', diff: 'CLM (Coupled)', horizon: '4 Stages', img: 'assets/tasks/h10.jpg', video: 'assets/videos/h10.mp4', en: 'Place teddy bear into storage bin on stool, then bimanually carry bin onto study desk.', metrics: 'Teddy bear remains inside bin; bin supported on desk ≥1s.' },
    { id: 'R07 · Lift floor basket onto counter', cat: 'Retail', diff: 'ELM (Extended)', horizon: '4 Stages', img: 'assets/tasks/r07.jpg', video: 'assets/videos/r07.mp4', en: 'Deep whole-body squat to lift floor basket and transfer onto checkout counter.', metrics: 'Zero-fall squat lift + stable placement on counter ≥1s.' }
  ],

  allTasks: [
    {
      "id": "H01 · Lift a box",
      "cat": "Apartment",
      "diff": "BLM (Basic)",
      "horizon": "3 Stages",
      "img": "assets/tasks/h01.jpg",
      "en": "Lift a cardboard box from the table.",
      "metrics": "S3: Hold the box steadily in the air."
    },
    {
      "id": "H02 · Place bowl in sink",
      "cat": "Apartment",
      "diff": "BLM (Basic)",
      "horizon": "3 Stages",
      "img": "assets/tasks/h02.jpg",
      "en": "Place a bowl from the table in the kitchen sink.",
      "metrics": "S3: Release it inside the sink and let it settle."
    },
    {
      "id": "H03 · Transfer a frying pan",
      "cat": "Apartment",
      "diff": "BLM (Basic)",
      "horizon": "3 Stages",
      "img": "assets/tasks/h03.jpg",
      "en": "Transfer a frying pan from the stove to the dining table behind the robot.",
      "metrics": "S3: Set it down, release it, and verify that it remains stable for at least 1 s."
    },
    {
      "id": "H04 · Open washing machine",
      "cat": "Apartment",
      "diff": "ELM (Extended)",
      "horizon": "3 Stages",
      "img": "assets/tasks/h04.jpg",
      "en": "Bend down and open the washing-machine door.",
      "metrics": "S3: Reach and maintain the required opening.",
      "video": "assets/videos/h04.mp4"
    },
    {
      "id": "H05 · Set soap bottle upright",
      "cat": "Apartment",
      "diff": "ELM (Extended)",
      "horizon": "3 Stages",
      "img": "assets/tasks/h05.jpg",
      "en": "Set a fallen soap bottle upright.",
      "metrics": "S3: Set it on its base on the original surface and release it stably."
    },
    {
      "id": "H06 · Move toy from bed to desk",
      "cat": "Apartment",
      "diff": "ELM (Extended)",
      "horizon": "3 Stages",
      "img": "assets/tasks/h06.jpg",
      "en": "Move the upright teddy bear from the bed to the adjacent table.",
      "metrics": "S3: Place and release it stably."
    },
    {
      "id": "H07 · Transfer cup to side table",
      "cat": "Apartment",
      "diff": "ELM (Extended)",
      "horizon": "3 Stages",
      "img": "assets/tasks/h07.jpg",
      "en": "Carry the cup from the dining table to the sofa side table.",
      "metrics": "S3: Place and release it on the side table and verify stability for at least 1 s.",
      "video": "assets/videos/h07.mp4"
    },
    {
      "id": "H08 · Open fridge and retrieve apple",
      "cat": "Apartment",
      "diff": "ELM (Extended)",
      "horizon": "4 Stages",
      "img": "assets/tasks/h08.jpg",
      "en": "Open the refrigerator and transfer the apple to the sink.",
      "metrics": "S4: Release it inside the sink and let it settle.",
      "video": "assets/videos/h08.mp4"
    },
    {
      "id": "H09 · Discard bottle using foot pedal",
      "cat": "Apartment",
      "diff": "CLM (Coupled)",
      "horizon": "4 Stages",
      "img": "assets/tasks/h09.jpg",
      "en": "Use the foot pedal to discard a bottle in the trash bin.",
      "metrics": "S4: Release the pedal, allow the mechanism to reset, and regain stability."
    },
    {
      "id": "H10 · Pack toy and transport bin",
      "cat": "Apartment",
      "diff": "CLM (Coupled)",
      "horizon": "4 Stages",
      "img": "assets/tasks/h10.jpg",
      "en": "Pack a teddy bear into a storage box and move the loaded box to the desk.",
      "metrics": "S4: Set it down and release it, with the teddy bear retained and the box stable for at least 1 s.",
      "video": "assets/videos/h10.mp4"
    },
    {
      "id": "O01 · Attach eraser to whiteboard",
      "cat": "Office",
      "diff": "BLM (Basic)",
      "horizon": "3 Stages",
      "img": "assets/tasks/o01.jpg",
      "en": "Attach a magnetic eraser to the whiteboard.",
      "metrics": "S3: Withdraw the hand and verify that the eraser remains attached."
    },
    {
      "id": "O02 · Place tape roll in bin",
      "cat": "Office",
      "diff": "BLM (Basic)",
      "horizon": "3 Stages",
      "img": "assets/tasks/o02.jpg",
      "en": "Place the tabletop tape roll in the storage basket.",
      "metrics": "S3: Release it inside the basket and let it settle."
    },
    {
      "id": "O03 · Pick up a marker",
      "cat": "Office",
      "diff": "BLM (Basic)",
      "horizon": "1 Stage",
      "img": "assets/tasks/o03.jpg",
      "en": "Pick up and hold the tabletop marker.",
      "metrics": "S1: Grasp the marker, lift it at least 3 cm clear of the table, and hold it unsupported by the environment for at least 0.5 s."
    },
    {
      "id": "O04 · Retrieve and transfer file box",
      "cat": "Office",
      "diff": "ELM (Extended)",
      "horizon": "3 Stages",
      "img": "assets/tasks/o04.jpg",
      "en": "Extract a leaning file box and place it on desk S01.",
      "metrics": "S3: Place and release it stably on the desk.",
      "video": "assets/videos/o04.mp4"
    },
    {
      "id": "O05 · Carry storage bin to table",
      "cat": "Office",
      "diff": "ELM (Extended)",
      "horizon": "3 Stages",
      "img": "assets/tasks/o05.jpg",
      "en": "Carry a storage basket from the drawer cabinet to the meeting table.",
      "metrics": "S3: Release it with the tabletop supporting the basket and verify stability for at least 1 s."
    },
    {
      "id": "O06 · Open drawer and retrieve stapler",
      "cat": "Office",
      "diff": "ELM (Extended)",
      "horizon": "3 Stages",
      "img": "assets/tasks/o06.jpg",
      "en": "Open the right drawer of the printer cabinet and retrieve the large stapler.",
      "metrics": "S3: Hold it steadily outside the drawer for at least 1 s without environmental support.",
      "video": "assets/videos/o06.mp4"
    },
    {
      "id": "O07 · Push office chair",
      "cat": "Office",
      "diff": "ELM (Extended)",
      "horizon": "3 Stages",
      "img": "assets/tasks/o07.jpg",
      "en": "Push a wheeled office chair from the window-side workstation to another desk.",
      "metrics": "S3: Decelerate and bring it to a stable stop in the target area."
    },
    {
      "id": "O08 · Open cabinet and retrieve file",
      "cat": "Office",
      "diff": "ELM (Extended)",
      "horizon": "3 Stages",
      "img": "assets/tasks/o08.jpg",
      "en": "Open the filing cabinet and remove a file box with one hand.",
      "metrics": "S3: Hold it fully outside the cabinet with the same hand for at least 1 s without environmental support."
    },
    {
      "id": "O09 · Erase whiteboard text",
      "cat": "Office",
      "diff": "CLM (Coupled)",
      "horizon": "3 Stages",
      "img": "assets/tasks/o09.jpg",
      "en": "Erase the word “Robot” from the whiteboard.",
      "metrics": "S3: Erase the word and verify that the remaining marks are below the specified threshold."
    },
    {
      "id": "O10 · Place floor cushion on chair",
      "cat": "Office",
      "diff": "CLM (Coupled)",
      "horizon": "3 Stages",
      "img": "assets/tasks/o10.jpg",
      "en": "Place the lightweight floor cushion on the meeting chair.",
      "metrics": "S3: Place and release it stably on the seat."
    },
    {
      "id": "R01 · Scan package barcode",
      "cat": "Retail",
      "diff": "BLM (Basic)",
      "horizon": "1 Stage",
      "img": "assets/tasks/r01.jpg",
      "en": "Scan the barcode on top of the package.",
      "metrics": "S1: Obtain the first valid optical hit on the target barcode. The hit is latched for the episode."
    },
    {
      "id": "R02 · Lift basket from counter",
      "cat": "Retail",
      "diff": "BLM (Basic)",
      "horizon": "3 Stages",
      "img": "assets/tasks/r02.jpg",
      "en": "Lift and hold the shopping basket.",
      "metrics": "S3: Hold the basket steadily in the air."
    },
    {
      "id": "R03 · Place packaged goods in basket",
      "cat": "Retail",
      "diff": "BLM (Basic)",
      "horizon": "3 Stages",
      "img": "assets/tasks/r03.jpg",
      "en": "Place a boxed product from the counter in the adjacent shopping basket.",
      "metrics": "S3: Release it inside the basket and let it settle."
    },
    {
      "id": "R04 · Place bottled drink in basket",
      "cat": "Retail",
      "diff": "ELM (Extended)",
      "horizon": "3 Stages",
      "img": "assets/tasks/r04.jpg",
      "en": "Place a bottled drink from the shelf in the adjacent shopping basket.",
      "metrics": "S3: Release it inside the basket and let it settle.",
      "video": "assets/videos/r04.mp4"
    },
    {
      "id": "R05 · Transfer shelf item to counter",
      "cat": "Retail",
      "diff": "ELM (Extended)",
      "horizon": "3 Stages",
      "img": "assets/tasks/r05.jpg",
      "en": "Transfer a boxed product from the shelf near the checkout to the checkout counter.",
      "metrics": "S3: Place and release it stably on the counter."
    },
    {
      "id": "R06 · Return drink to shelf",
      "cat": "Retail",
      "diff": "ELM (Extended)",
      "horizon": "4 Stages",
      "img": "assets/tasks/r06.jpg",
      "en": "Return a drink from the counter to a reserved shelf slot behind the robot.",
      "metrics": "S4: Place and release it stably without knocking adjacent products off the shelf."
    },
    {
      "id": "R07 · Lift floor basket onto counter",
      "cat": "Retail",
      "diff": "ELM (Extended)",
      "horizon": "4 Stages",
      "img": "assets/tasks/r07.jpg",
      "en": "Bend down to lift a shopping basket from the floor and place it on the checkout counter.",
      "metrics": "S4: Raise it to counter height, release it with the countertop supporting its base, and verify stability for at least 1 s.",
      "video": "assets/videos/r07.mp4"
    },
    {
      "id": "R08 · Open cooler and retrieve drink",
      "cat": "Retail",
      "diff": "ELM (Extended)",
      "horizon": "4 Stages",
      "img": "assets/tasks/r08.jpg",
      "en": "Open the cooler and transfer a bottled drink to the counter.",
      "metrics": "S4: Place and release it stably.",
      "video": "assets/videos/r08.mp4"
    },
    {
      "id": "R09 · Place bottom-shelf item in basket",
      "cat": "Retail",
      "diff": "CLM (Coupled)",
      "horizon": "3 Stages",
      "img": "assets/tasks/r09.jpg",
      "en": "Move a boxed product from the bottom shelf to the shopping basket by the wall.",
      "metrics": "S3: Release it inside the basket and let it settle.",
      "video": "assets/videos/r09.mp4"
    },
    {
      "id": "R10 · Push shopping cart and unload",
      "cat": "Retail",
      "diff": "CLM (Coupled)",
      "horizon": "6 Stages",
      "img": "assets/tasks/r10.jpg",
      "en": "Push the shopping cart to the checkout and unload two boxed products onto the counter.",
      "metrics": "S6: Release box B on the designated countertop and verify stability for at least 1 s."
    },
    {
      "id": "I01 · Sort a hubbed sprocket",
      "cat": "Industry",
      "diff": "BLM (Basic)",
      "horizon": "3 Stages",
      "img": "assets/tasks/i01.jpg",
      "en": "Transfer a hubbed sprocket to the receiving bin on the adjacent cart.",
      "metrics": "S3: Release it inside the bin and verify stability for at least 1 s."
    },
    {
      "id": "I02 · Sort a pneumatic manifold",
      "cat": "Industry",
      "diff": "BLM (Basic)",
      "horizon": "3 Stages",
      "img": "assets/tasks/i02.jpg",
      "en": "Transfer a pneumatic manifold to the receiving bin on the adjacent cart.",
      "metrics": "S3: Release it inside the bin and verify stability for at least 1 s."
    },
    {
      "id": "I03 · Sort a bridge bracket",
      "cat": "Industry",
      "diff": "BLM (Basic)",
      "horizon": "3 Stages",
      "img": "assets/tasks/i03.jpg",
      "en": "Transfer a bridge bracket to the receiving bin on the adjacent cart.",
      "metrics": "S3: Release it inside the bin and verify stability for at least 1 s."
    },
    {
      "id": "I04 · Open door and enter warehouse",
      "cat": "Industry",
      "diff": "ELM (Extended)",
      "horizon": "3 Stages",
      "img": "assets/tasks/i04.jpg",
      "en": "Open the door and enter the warehouse.",
      "metrics": "S3: Bring the whole body into the warehouse and stabilize."
    },
    {
      "id": "I05 · Move box to conveyor",
      "cat": "Industry",
      "diff": "ELM (Extended)",
      "horizon": "3 Stages",
      "img": "assets/tasks/i05.jpg",
      "en": "Carry a cardboard box from the shelf to the conveyor.",
      "metrics": "S3: Release it on the belt and verify support."
    },
    {
      "id": "I06 · Move box from conveyor to shelf",
      "cat": "Industry",
      "diff": "ELM (Extended)",
      "horizon": "4 Stages",
      "img": "assets/tasks/i06.jpg",
      "en": "Move a medium cardboard box from the right side of the conveyor to a reserved shelf slot.",
      "metrics": "S4: Release it and verify support by the shelf.",
      "video": "assets/videos/i06.mp4"
    },
    {
      "id": "I07 · Move palletized box to shelf",
      "cat": "Industry",
      "diff": "ELM (Extended)",
      "horizon": "3 Stages",
      "img": "assets/tasks/i07.jpg",
      "en": "Move a medium cardboard box from the upper pallet stack to the shelf.",
      "metrics": "S3: Place and release it stably.",
      "video": "assets/videos/i07.mp4"
    },
    {
      "id": "I08 · Push cart to conveyor",
      "cat": "Industry",
      "diff": "ELM (Extended)",
      "horizon": "3 Stages",
      "img": "assets/tasks/i08.jpg",
      "en": "Push a four-wheeled cart to the area beside the conveyor.",
      "metrics": "S3: Bring it to a stable stop in the target area."
    },
    {
      "id": "I09 · Pack parts and transport cart",
      "cat": "Industry",
      "diff": "CLM (Coupled)",
      "horizon": "6 Stages",
      "img": "assets/tasks/i09.jpg",
      "en": "Load three parts into a basket and transport it on a two-tier cart.",
      "metrics": "S6: Stop beside the parts table with the basket and all three parts retained.",
      "video": "assets/videos/i09.mp4"
    },
    {
      "id": "I10 · Transfer and stack a box",
      "cat": "Industry",
      "diff": "CLM (Coupled)",
      "horizon": "3 Stages",
      "img": "assets/tasks/i10.jpg",
      "en": "Move a medium cardboard box from the left end of the conveyor to the designated top-tier pallet slot.",
      "metrics": "S3: Release it with support from the underlying box and verify stability for at least 1 s."
    }
  ],

  /* Dynamic Per-Track Schemas & Exact V3 (4) Tables 1, 4, 5, 6 (4 Separate Tracks) */
  trackSchemas: {
    sim: {
      title: 'HumanoidDojo-Main (40 Tasks)',
      c1: 'Apartment', c2: 'Office', c3: 'Retail', c4: 'Industry',
      scoreLabel: 'Avg PS', srLabel: 'Avg SR'
    },
    dex: {
      title: 'HumanoidDojo-Dex (20-DoF Wuji Hand)',
      c1: 'S01', c2: 'S02', c3: 'S03', c4: 'S04',
      scoreLabel: 'Avg PS', srLabel: 'Avg SR'
    },
    tac: {
      title: 'HumanoidDojo-Tac (Tactile Policies)',
      c1: 'Dex3-1', c2: 'Wuji Hand',
      scoreLabel: 'Avg PS', srLabel: 'Avg SR'
    },
    real: {
      title: 'HumanoidDojo-Real (Unitree G1)',
      c1: 'RW1 Drawer', c2: 'RW2 Cushion', c3: 'RW3 Pedal', c4: 'RW4 Kneel',
      scoreLabel: 'Avg SR', srLabel: 'Avg SR'
    }
  },

  leaderboard: {
    sim: [
      { id: 'xiaomi-r1', short: 'XM', model: 'Xiaomi-Robotics-1', type: 'VLA', contributor: 'SONIC · BS 64', score: 44.0, sr: 30.8, c1: 37.6, c1sr: 30.0, c2: 35.1, c2sr: 21.5, c3: 54.9, c3sr: 43.5, c4: 48.4, c4sr: 28.0 },
      { id: 'fastwam', short: 'FW', model: 'Fast-WAM', type: 'WAM', contributor: 'SONIC · BS 128', score: 38.1, sr: 27.0, c1: 41.9, c1sr: 34.5, c2: 33.8, c2sr: 22.5, c3: 29.7, c3sr: 22.5, c4: 47.2, c4sr: 28.5 },
      { id: 'pi05', short: 'π0.5', model: 'π0.5', type: 'VLA', contributor: 'SONIC · BS 128', score: 36.0, sr: 21.5, c1: 39.8, c1sr: 29.0, c2: 31.7, c2sr: 17.5, c3: 31.7, c3sr: 19.5, c4: 40.6, c4sr: 20.0 },
      { id: 'xr1', short: 'XR', model: 'XR-1', type: 'VLA', contributor: 'SONIC · BS 128', score: 28.5, sr: 18.5, c1: 33.1, c1sr: 21.5, c2: 26.6, c2sr: 16.0, c3: 26.8, c3sr: 18.0, c4: 27.6, c4sr: 18.5 },
      { id: 'psi0', short: 'Ψ0', model: 'Ψ0', type: 'VLA', contributor: 'SONIC · BS 128', score: 23.0, sr: 12.0, c1: 24.9, c1sr: 17.0, c2: 20.1, c2sr: 8.0, c3: 22.2, c3sr: 14.0, c4: 24.7, c4sr: 9.0 },
      { id: 'gpt6-astra', short: 'G6', model: 'GPT-6-Astra', type: 'Agent', contributor: 'Agentic · IK+WBC', score: 15.0, sr: 4.8, c1: 23.9, c1sr: 11.0, c2: 17.0, c2sr: 6.0, c3: 3.1, c3sr: 0.0, c4: 15.9, c4sr: 2.0 },
      { id: 'groot17', short: 'GR', model: 'GR00T N1.7', type: 'VLA', contributor: 'SONIC · BS 128', score: 7.6, sr: 1.9, c1: 1.8, c1sr: 0.5, c2: 11.8, c2sr: 3.0, c3: 6.2, c3sr: 0.5, c4: 10.7, c4sr: 3.5 }
    ],
    dex: [
      { id: 'xr1-dex', short: 'XR', model: 'XR-1', type: 'VLA', contributor: 'Wuji Hand · 4 Tasks', score: 45.6, sr: 31.3, c1: 48.3, c1sr: 30.0, c2: 73.5, c2sr: 70.0, c3: 48.7, c3sr: 25.0, c4: 11.8, c4sr: 0.0 },
      { id: 'pi05-dex', short: 'π0.5', model: 'π0.5', type: 'VLA', contributor: 'Wuji Hand · 4 Tasks', score: 39.9, sr: 27.5, c1: 55.0, c1sr: 35.0, c2: 77.9, c2sr: 75.0, c3: 14.7, c3sr: 0.0, c4: 11.8, c4sr: 0.0 },
      { id: 'xiaomi-r1-dex', short: 'XM', model: 'Xiaomi-Robotics-1', type: 'VLA', contributor: 'Wuji Hand · 4 Tasks', score: 32.7, sr: 10.0, c1: 25.8, c1sr: 0.0, c2: 35.9, c2sr: 30.0, c3: 57.4, c3sr: 10.0, c4: 11.8, c4sr: 0.0 },
      { id: 'psi0-dex', short: 'Ψ0', model: 'Ψ0', type: 'VLA', contributor: 'Wuji Hand · 4 Tasks', score: 29.5, sr: 16.3, c1: 15.3, c1sr: 5.0, c2: 55.3, c2sr: 50.0, c3: 31.3, c3sr: 5.0, c4: 16.2, c4sr: 5.0 },
      { id: 'fastwam-dex', short: 'FW', model: 'Fast-WAM', type: 'WAM', contributor: 'Wuji Hand · 4 Tasks', score: 26.3, sr: 22.5, c1: 10.0, c1sr: 0.0, c2: 91.2, c2sr: 90.0, c3: 0.0, c3sr: 0.0, c4: 4.1, c4sr: 0.0 },
      { id: 'groot17-dex', short: 'GR', model: 'GR00T N1.7', type: 'VLA', contributor: 'Wuji Hand · 4 Tasks', score: 1.1, sr: 0.0, c1: 4.5, c1sr: 0.0, c2: 0.0, c2sr: 0.0, c3: 0.0, c3sr: 0.0, c4: 0.0, c4sr: 0.0 }
    ],
    tac: [
      { id: 'psi0-tac1', short: 'Ψ0', model: 'Ψ0', type: 'VLA', contributor: 'w/ Tactile · 4 Tasks/Hand', score: 34.8, sr: 20.0, c1: 34.8, c1sr: 20.0, c2: 23.2, c2sr: 8.8, dex3Tasks: { c1: 8.6, c1sr: 0.0, c2: 39.1, c2sr: 0.0, c3: 30.0, c3sr: 30.0, c4: 61.4, c4sr: 50.0 }, wujiTasks: { c1: 13.5, c1sr: 5.0, c2: 32.9, c2sr: 20.0, c3: 32.1, c3sr: 10.0, c4: 14.4, c4sr: 0.0 } },
      { id: 'xr1-tac1', short: 'XR', model: 'XR-1', type: 'VLA', contributor: 'w/ Tactile · 4 Tasks/Hand', score: 16.6, sr: 11.3, c1: 16.6, c1sr: 11.3, c2: 38.9, c2sr: 20.0, dex3Tasks: { c1: 22.9, c1sr: 20.0, c2: 16.8, c2sr: 5.0, c3: 0.0, c3sr: 0.0, c4: 26.7, c4sr: 20.0 }, wujiTasks: { c1: 34.8, c1sr: 5.0, c2: 73.5, c2sr: 70.0, c3: 30.3, c3sr: 5.0, c4: 17.1, c4sr: 0.0 } },
      { id: 'xiaomi-r1-tac1', short: 'XM', model: 'Xiaomi-Robotics-1', type: 'VLA', contributor: 'w/ Tactile · 4 Tasks/Hand', score: 13.7, sr: 6.3, c1: 13.7, c1sr: 6.3, c2: 7.1, c2sr: 1.3, dex3Tasks: { c1: 6.4, c1sr: 5.0, c2: 3.6, c2sr: 0.0, c3: 0.0, c3sr: 0.0, c4: 44.8, c4sr: 20.0 }, wujiTasks: { c1: 4.3, c1sr: 0.0, c2: 1.8, c2sr: 0.0, c3: 10.3, c3sr: 5.0, c4: 11.8, c4sr: 0.0 } },
      { id: 'pi05-tac1', short: 'π0.5', model: 'π0.5', type: 'VLA', contributor: 'w/ Tactile · 4 Tasks/Hand', score: 12.1, sr: 11.3, c1: 12.1, c1sr: 11.3, c2: 41.0, c2sr: 21.3, dex3Tasks: { c1: 6.4, c1sr: 5.0, c2: 0.0, c2sr: 0.0, c3: 20.0, c3sr: 20.0, c4: 21.9, c4sr: 20.0 }, wujiTasks: { c1: 19.0, c1sr: 0.0, c2: 73.5, c2sr: 70.0, c3: 59.7, c3sr: 15.0, c4: 11.8, c4sr: 0.0 } },
      { id: 'fastwam-tac1', short: 'FW', model: 'Fast-WAM', type: 'WAM', contributor: 'w/ Tactile · 4 Tasks/Hand', score: 10.3, sr: 8.8, c1: 10.3, c1sr: 8.8, c2: 24.4, c2sr: 20.0, dex3Tasks: { c1: 29.3, c1sr: 25.0, c2: 0.0, c2sr: 0.0, c3: 10.0, c3sr: 10.0, c4: 1.9, c4sr: 0.0 }, wujiTasks: { c1: 10.0, c1sr: 0.0, c2: 82.4, c2sr: 80.0, c3: 0.0, c3sr: 0.0, c4: 5.3, c4sr: 0.0 } },
      { id: 'groot17-tac1', short: 'GR', model: 'GR00T N1.7', type: 'VLA', contributor: 'w/ Tactile · 4 Tasks/Hand', score: 0.0, sr: 0.0, c1: 0.0, c1sr: 0.0, c2: 0.0, c2sr: 0.0, dex3Tasks: { c1: 0.0, c1sr: 0.0, c2: 0.0, c2sr: 0.0, c3: 0.0, c3sr: 0.0, c4: 0.0, c4sr: 0.0 }, wujiTasks: { c1: 0.0, c1sr: 0.0, c2: 0.0, c2sr: 0.0, c3: 0.0, c3sr: 0.0, c4: 0.0, c4sr: 0.0 } }
    ],
    real: [
      { id: 'xiaomi-r1-real', short: 'XM', model: 'Xiaomi-Robotics-1', type: 'VLA', contributor: 'Real SR', score: 20.0, sr: 20.0, c1: 40.0, c2: 20.0, c3: 20.0, c4: 0.0 },
      { id: 'pi05-real', short: 'π0.5', model: 'π0.5', type: 'VLA', contributor: 'Real SR', score: 20.0, sr: 20.0, c1: 20.0, c2: 0.0, c3: 60.0, c4: 0.0 },
      { id: 'xr1-real', short: 'XR', model: 'XR-1', type: 'VLA', contributor: 'Real SR', score: 20.0, sr: 20.0, c1: 20.0, c2: 0.0, c3: 60.0, c4: 0.0 },
      { id: 'psi0-real', short: 'Ψ0', model: 'Ψ0', type: 'VLA', contributor: 'Real SR', score: 10.0, sr: 10.0, c1: 0.0, c2: 20.0, c3: 0.0, c4: 20.0 },
      { id: 'groot17-real', short: 'GR', model: 'GR00T N1.7', type: 'VLA', contributor: 'Real SR', score: 0.0, sr: 0.0, c1: 0.0, c2: 0.0, c3: 0.0, c4: 0.0 }
    ]
  },

  /* Table 2 Difficulty Breakdown (BLM / ELM / CLM Average SR & PS across 4 envs, V3(6)) */
  modelDetails: {
    'xiaomi-r1': {
      citation: 'X. R. Team et al. (2026)',
      summary: 'Highest overall SR (30.8%) and PS (44.0) on HumanoidDojo-Main, with a standout +21 pp lead in Retail (43.5% SR / 54.9 PS).',
      blm: '46.3% / 53.2', elm: '31.0% / 47.0', clm: '6.9% / 22.8',
      rollouts: [
        { env: 'Apartment', score: '30.0% SR · 37.6 PS', video: 'assets/videos/h10.mp4', poster: 'assets/tasks/h10.jpg', task: 'H10 · Pack toy & transport bin' },
        { env: 'Office', score: '21.5% SR · 35.1 PS', video: 'assets/videos/o06.mp4', poster: 'assets/tasks/o07.jpg', task: 'O07 · Push office chair' },
        { env: 'Retail', score: '43.5% SR · 54.9 PS', video: 'assets/videos/r07.mp4', poster: 'assets/tasks/r07.jpg', task: 'R07 · Lift floor basket' },
        { env: 'Industry', score: '28.0% SR · 48.4 PS', video: 'assets/videos/i09.mp4', poster: 'assets/tasks/i09.jpg', task: 'I09 · Pack parts & push cart' }
      ]
    },
    'fastwam': {
      citation: 'Yuan et al. (2026)',
      summary: 'Strongest World-Action Model (27.0% SR / 38.1 PS), achieving the highest SR in Apartment (34.5%), Office (22.5%), and Industry (28.5%).',
      blm: '37.9% / 42.1', elm: '30.0% / 43.1', clm: '3.1% / 19.8',
      rollouts: [
        { env: 'Apartment', score: '34.5% SR · 41.9 PS', video: 'assets/videos/h08.mp4', poster: 'assets/tasks/h08.jpg', task: 'H08 · Open fridge & retrieve apple' },
        { env: 'Office', score: '22.5% SR · 33.8 PS', video: 'assets/videos/o04.mp4', poster: 'assets/tasks/o08.jpg', task: 'O04 · Retrieve slanted file box' },
        { env: 'Retail', score: '22.5% SR · 29.7 PS', video: 'assets/videos/r08.mp4', poster: 'assets/tasks/r08.jpg', task: 'R08 · Open cooler & retrieve drink' },
        { env: 'Industry', score: '28.5% SR · 47.2 PS', video: 'assets/videos/i07.mp4', poster: 'assets/tasks/i07.jpg', task: 'I07 · Move palletized box' }
      ]
    },
    'pi05': {
      citation: 'Black et al. (2025)',
      summary: 'Balanced generalist VLA (21.5% SR / 36.0 PS), leading all policies on Coupled Loco-Manipulation (CLM) tasks in Apartment (20.0% SR) and Industry (12.5% SR).',
      blm: '32.9% / 40.8', elm: '20.0% / 37.1', clm: '8.1% / 25.9',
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
      blm: '34.6% / 40.4', elm: '15.3% / 26.7', clm: '2.5% / 15.3',
      rollouts: [
        { env: 'Apartment', score: '21.5% SR · 33.1 PS', video: 'assets/videos/h04.mp4', poster: 'assets/tasks/h06.jpg', task: 'H04 · Open washing machine' },
        { env: 'Office', score: '16.0% SR · 26.6 PS', video: 'assets/videos/o04.mp4', poster: 'assets/tasks/o08.jpg', task: 'O04 · Retrieve file box' },
        { env: 'Retail', score: '18.0% SR · 26.8 PS', video: 'assets/videos/r04.mp4', poster: 'assets/tasks/r10.jpg', task: 'R05 · Shelf box to counter' },
        { env: 'Industry', score: '18.5% SR · 27.6 PS', video: 'assets/videos/i09.mp4', poster: 'assets/tasks/i09.jpg', task: 'I09 · Pack parts & push cart' }
      ]
    },
    'psi0': {
      citation: 'Wei, Jing, et al. (2026)',
      summary: 'Humanoid-focused VLA evaluated across all 4 settings (12.0% SR / 23.0 PS on Main, #1 on Dex3-1 Tac at 20.0% SR / 34.8 PS, and the only policy to solve RW4 on physical Unitree G1).',
      blm: '19.2% / 23.6', elm: '12.0% / 26.2', clm: '1.3% / 14.1',
      rollouts: [
        { env: 'Apartment', score: '17.0% SR · 24.9 PS', video: 'assets/videos/h10.mp4', poster: 'assets/tasks/h10.jpg', task: 'H10 · Pack toy & transport bin' },
        { env: 'Office', score: '8.0% SR · 20.1 PS', video: 'assets/videos/o06.mp4', poster: 'assets/tasks/o07.jpg', task: 'O07 · Push office chair' },
        { env: 'Retail', score: '14.0% SR · 22.2 PS', video: 'assets/videos/r07.mp4', poster: 'assets/tasks/r07.jpg', task: 'R07 · Lift floor basket' },
        { env: 'Industry', score: '9.0% SR · 24.7 PS', video: 'assets/videos/i06.mp4', poster: 'assets/tasks/i06.jpg', task: 'I06 · Conveyor box to shelf' }
      ]
    },
    'gpt6-astra': {
      citation: 'OpenAI (2026) · Agentic Policy',
      summary: 'Agentic policy using IK + decoupled WBC with conditional experience graphs extracted from 2 expert trajectories per task (4.8% SR / 15.0 PS overall), with standout wins on O07 (60.0% SR / 71.4 PS) and I04 (20.0% / 80.0).',
      blm: 'Agentic (2-Demo Exp.)', elm: 'IK + Decoupled WBC', clm: 'Table 11 Per-Task',
      rollouts: [
        { env: 'Apartment', score: '11.0% SR · 23.9 PS', video: 'assets/videos/h07.mp4', poster: 'assets/tasks/h07.jpg', task: 'H07 · Transfer cup to side table' },
        { env: 'Office', score: '6.0% SR · 17.0 PS', video: 'assets/videos/o06.mp4', poster: 'assets/tasks/o06.jpg', task: 'O06 · Open drawer & stapler' },
        { env: 'Retail', score: '0.0% SR · 3.1 PS', video: 'assets/videos/r08.mp4', poster: 'assets/tasks/r08.jpg', task: 'R08 · Open cooler' },
        { env: 'Industry', score: '2.0% SR · 15.9 PS', video: 'assets/videos/i07.mp4', poster: 'assets/tasks/i07.jpg', task: 'I07 · Palletized box to shelf' }
      ]
    },
    'groot17': {
      citation: 'NVIDIA (2025)',
      summary: 'Generalist VLA baseline (1.9% SR / 7.6 PS on Main; 0.0% on Real), highlighting the difficulty of multi-stage whole-body loco-manipulation.',
      blm: '2.5% / 7.6', elm: '2.3% / 8.4', clm: '0.0% / 5.6',
      rollouts: [
        { env: 'Apartment', score: '0.5% SR · 1.8 PS', video: 'assets/videos/h04.mp4', poster: 'assets/tasks/h04.jpg', task: 'H04 · Open washing machine' },
        { env: 'Office', score: '3.0% SR · 11.8 PS', video: 'assets/videos/o04.mp4', poster: 'assets/tasks/o04.jpg', task: 'O04 · Retrieve file box' },
        { env: 'Retail', score: '0.5% SR · 6.2 PS', video: 'assets/videos/r04.mp4', poster: 'assets/tasks/r04.jpg', task: 'R04 · Bottled drink in basket' },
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
    '56 Tasks · 164 Verifiable Stages!',
    '2,800 VR Teleop Demos ready!',
    'Escape the Black Hole → 100% Daybreak 🌅',
    'SONIC Whole-Body Control active!',
    'Click any model logo to visit its official page ↗'
  ],

  bibtex: `@article{guo2026humanoiddojo,
  title   = {HumanoidDojo: A Comprehensive Humanoid Loco-Manipulation Benchmark for Whole-Body Coordination and Long-Horizon Tasks},
  author  = {Guo, Erxin and Kang, Jiaxu and Huang, Yucheng and Pei, Jiangbo and Wen, Feifan and Chen, Senrong and Sun, Maosheng and Wei, Yujie and Guan, Zerong and Li, Kaiyang and Song, Xuhua and Zheng, Wenxun and Zhou, Shangchen and Cao, Guiping and Guan, Weili and Zhang, Ruiheng and Su, Xiu and Long, Xiaoxiao and Zhang, Qiang and Zhao, Sicheng and Xia, Xiaobo and Yang, Jufeng and Zhao, Bo and Liu, Tongliang and Lin, Liang and Lu, Cewu and Gong, Yihong and Wang, Tianmiao and Yang, Shuo},
  journal = {arXiv preprint arXiv:2612.xxxxx},
  year    = {2026},
  url     = {https://humanoiddojo.github.io/}
}`
};
