/* ==========================================================================
   HumanoidDojo — Official Paper Data (HumanoidDojo_V3, 2026-12-04)
   40 Main Tasks (129 Stages) · 4 Dex (20-DoF Wuji v1) · 8 Tac · 4 Real · 2,000+ Demos
   29 Authors · 15 Collaborating Institutions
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

  affiliations: {
    en: [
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
    zh: [
      '1 哈尔滨工业大学（深圳）',
      '2 鹏城实验室',
      '3 深圳河套学院',
      '4 清华大学',
      '5 帝国理工学院',
      '6 北京理工大学',
      '7 中南大学',
      '8 南京大学',
      '9 中国科学技术大学',
      '10 南开大学',
      '11 上海交通大学',
      '12 悉尼大学',
      '13 中山大学',
      '14 西安交通大学',
      '15 北京航空航天大学'
    ]
  },

  i18n: {
    en: {
      nav: {
        home: 'Home',
        benchmark: 'Benchmark',
        leaderboard: 'Leaderboard',
        eval: 'Real-Eval',
        cite: 'Citations',
        github: 'GitHub'
      },
      hero: [
        {
          badge: '40 Main · 4 Dex (20-DoF) · 8 Tac · 4 Real · 2,000+ Demos',
          title: 'HumanoidDojo',
          subtitle: 'A Comprehensive Humanoid Loco-Manipulation Benchmark for Whole-Body Coordination and Long-Horizon Tasks.',
          primaryCta: 'Explore Leaderboard',
          secondaryCta: 'Read Overview',
          image: 'assets/hero_scene_h09.png',
          alt: 'Unitree G1 humanoid stepping on trash pedal while holding bottle in HumanoidDojo apartment scene'
        },
        {
          badge: 'Fine-Grained Stage-Wise Protocol · 129+ Verifiable Stages',
          title: 'Whole-Body Long-Horizon Workflows',
          subtitle: 'Tasks designed directly from practical Apartment, Office, Retail, and Industrial workflows preserving physical dependencies.',
          primaryCta: 'Explore Task Suite',
          secondaryCta: 'See Leaderboard',
          image: 'assets/Long_Horizon_Loco_Manipulation.png',
          alt: 'HumanoidDojo I09 Long-Horizon Loco-Manipulation trajectory figure'
        },
        {
          badge: 'Apartment · Office · Retail · Industry',
          title: 'Four Realistic Environments',
          subtitle: '138.2 m² apartment & 50–100 m² commercial/industrial workspaces paired with 20-DoF Wuji Hand, 24×32 TacMaps, and real G1 tests.',
          primaryCta: 'View Real-Eval',
          secondaryCta: 'GitHub Repo',
          image: 'assets/four_scenes_preview.jpg',
          alt: 'HumanoidDojo four benchmark scenes preview'
        }
      ],
      prompts: [
        'H10: Pick up the bottle, step on the trash pedal to open the lid, and drop it in.',
        'H09: Put the teddy bear into the storage bin, carry it with both arms to the desk.',
        'O10: Pick up the whiteboard eraser and cleanly wipe the word "Robot" off the board.',
        'I09: Pack all 3 parts into the bin, load onto the cart, and push to the parts table.'
      ],
      promptMeta: 'DojoAPI · Whole-Body Workflow Prompt',
      intro: {
        eyebrow: 'ABSTRACT & MISSION',
        title: 'Hey,\nWelcome to HumanoidDojo.',
        desc: 'Existing benchmarks mostly test isolated skills, overlooking whole-body coordination over long horizons, five-finger dexterity, and tactile perception. HumanoidDojo spans 4 settings—Main (40 tasks, 129 stages), Dex (4 tasks with 20-DoF Wuji v1 hand), Tac (8 tactile tasks), and Real (4 real-robot tasks)—backed by 2,000+ whole-body VR teleoperation demonstrations.',
        stats: [
          { value: '40', label: 'Main Tasks (129 Stages)' },
          { value: '4 + 8', label: 'Dex & Tac Tasks' },
          { value: '4', label: 'Real-World Tasks' },
          { value: '2,000+', label: 'VR Teleop Demos' }
        ]
      },
      slogan: 'DO REAL WORK\nIN THE REAL WORLD',
      news: {
        eyebrow: 'NEWS & UPDATES',
        title: 'Latest from HumanoidDojo',
        subtitle: 'Open Research Initiative — dedicated to fair, transparent, and reproducible humanoid loco-manipulation evaluation.'
      },
      tasks: {
        eyebrow: 'FOUR EVALUATION SETTINGS',
        title: 'Workflow Tasks Across 4 Environments',
        subtitle: 'Apartment (138.2 m²) · Office · Retail Store · Industrial Facility — plus 20-DoF Wuji Hand dexterity, 24×32 TacMap tactile sensing, and real-world Unitree G1 tasks. Click any card for details.'
      },
      leaderboard: {
        eyebrow: 'SUMMIT ASCENT LEADERBOARD',
        title: 'Official Benchmark Results',
        subtitle: 'Exact results from HumanoidDojo Paper (Tables 1–4). All policies evaluated with SONIC whole-body controller over 20 episodes/task. Click any mountain pin to highlight the model.',
        tracks: {
          sim: 'HumanoidDojo-Main (Table 1)',
          wbc: 'Dex & Tac (Tables 2–3)',
          real: 'HumanoidDojo-Real (Table 4)'
        },
        mountainHint: 'Progress Score (PS) & Success Rate (SR) · Paper Tables 1–4',
        rankBy: 'Rank by',
        typeFilter: 'Type',
        searchPlaceholder: 'Search model...',
        cols: {
          rank: 'Rank',
          model: 'Model',
          type: 'Type',
          contributor: 'Setting',
          score: 'Avg PS',
          sr: 'Avg SR (%)',
          loco: 'Apartment',
          dex: 'Office',
          long: 'Retail',
          sim2real: 'Industry'
        },
        footnoteLeft: 'All evaluations use SONIC low-level whole-body controller (20 episodes/task, 40k fine-tuning steps).',
        footnoteRight: 'Paper V3 · 2026.12.04'
      },
      arch: {
        eyebrow: 'UNIFIED PROTOCOL',
        title: 'One protocol, whole-body coordination, any policy.',
        desc: 'HumanoidDojo pairs 640×480 head-mounted D435i RGB, proprioception, and 24×32 hand TacMaps with the SONIC whole-body motion controller—evaluating VLA (Xiaomi-Robotics-1, π0.5, Ψ0, GR00T N1.7), WAM (Fast-WAM, XR-1), and GPT-based agentic policies under identical stage-wise rubrics.',
        supportedLabel: 'EVALUATED POLICIES, HANDS & CONTROLLERS',
        cta: 'View on GitHub',
        mascotDefault: 'Poke me!',
        mascotCaption: 'DojoBot · Click to test balance'
      },
      arena: {
        eyebrow: 'HUMANOIDDOJO-DEX · TAC · REAL',
        title: 'Beyond simulation: Dexterity, Touch & Real Robots.',
        desc: 'HumanoidDojo extends evaluation to a 20-DoF five-finger Wuji v1 hand (4 dexterous tasks), contact-based 24×32 TacMaps (643 surface sampling points per hand across 8 tasks), and 4 real-world Unitree G1 loco-manipulation workflows.',
        specs: [
          { label: 'HumanoidDojo-Main', val: '40 Tasks · 129 Stages', sub: 'Apartment, Office, Retail & Industry' },
          { label: 'HumanoidDojo-Dex', val: '20-DoF Wuji v1 Hand', sub: '4 whole-body dexterous tasks (12 stages)' },
          { label: 'HumanoidDojo-Tac', val: '24 × 32 TacMap', sub: '8 tasks (23 stages) w/ & w/o tactile input' },
          { label: 'HumanoidDojo-Real', val: '4 Real-World Tasks', sub: 'Unitree G1 + SONIC real-robot benchmark' }
        ]
      },
      quote: {
        text: '“HumanoidDojo is a non-commercial academic initiative dedicated to advancing humanoid loco-manipulation. We support fair and transparent evaluation, reproducible research, and open collaboration across the global robotics community.”',
        author: '— HumanoidDojo Open Research Initiative (15 Partner Institutions)'
      },
      cite: {
        eyebrow: 'CITATIONS',
        title: 'Cite HumanoidDojo',
        subtitle: 'If you use HumanoidDojo datasets, environments, or evaluation protocols in your research, please cite:',
        copy: 'Copy',
        copied: 'Copied BibTeX to clipboard!'
      },
      extensions: {
        eyebrow: 'BENCHMARK PILLARS',
        title: 'Four evaluation settings in HumanoidDojo.',
        items: [
          { icon: '🏠', bg: '#e0f2fe', title: 'HumanoidDojo-Main', desc: '40 workflow tasks & 129 stages across Apartment, Office, Retail, and Industry.' },
          { icon: '🖐️', bg: '#fce7f3', title: 'HumanoidDojo-Dex', desc: '4 whole-body dexterous tasks using a 20-DoF five-finger Wuji v1 hand.' },
          { icon: '✨', bg: '#d1fae5', title: 'HumanoidDojo-Tac', desc: '8 tasks investigating 24×32 contact-based TacMap tactile feedback.' },
          { icon: '🤖', bg: '#fef3c7', title: 'HumanoidDojo-Real', desc: '4 real-world Unitree G1 loco-manipulation tasks extending beyond sim.' }
        ]
      },
      institutions: {
        eyebrow: 'AUTHORS & 15 COLLABORATING INSTITUTIONS',
        title: 'Jointly Built by 29 Authors Across 15 Institutions',
        legend: '* Equal contribution · § Core contributors · ‡ Project lead · † Corresponding author'
      },
      footer: {
        desc: 'A comprehensive humanoid loco-manipulation benchmark for whole-body coordination and long-horizon tasks.',
        explore: 'Explore',
        resources: 'Resources',
        contact: 'Community',
        rights: '© 2026 HumanoidDojo. Non-commercial Academic Open Research Initiative.'
      },
      modal: {
        close: 'Close',
        category: 'Environment',
        difficulty: 'Difficulty',
        horizon: 'Scoring Stages',
        metrics: 'Completion Condition'
      }
    },

    zh: {
      nav: {
        home: '首页',
        benchmark: '评测基准',
        leaderboard: '排行榜',
        eval: '四维评测',
        cite: '论文引用',
        github: 'GitHub'
      },
      hero: [
        {
          badge: '40 主任务 · 4 灵巧手 · 8 触觉 · 4 真机 · 2,000+ 遥操作演示',
          title: 'HumanoidDojo',
          subtitle: '面向全身协调与长程任务的综合人形机器人移动操作评测基准。',
          primaryCta: '查看官方榜单',
          secondaryCta: '了解基准详情',
          image: 'assets/hero_scene_h09.png',
          alt: 'Unitree G1 人形机器人在 HumanoidDojo 公寓场景中脚踩垃圾桶踏板投放瓶子'
        },
        {
          badge: '细粒度加权阶段评分协议 · 129+ 可验证阶段',
          title: '全身协调与长程工作流',
          subtitle: '任务直接源自公寓、办公、零售与工业真实工作流，完整保留阶段依赖关系与物理约束。',
          primaryCta: '浏览任务集',
          secondaryCta: '查看榜单',
          image: 'assets/Long_Horizon_Loco_Manipulation.png',
          alt: 'HumanoidDojo I09 工业长程移动操作轨迹图'
        },
        {
          badge: '公寓 · 办公 · 零售 · 工业',
          title: '四大高保真真实环境',
          subtitle: '138.2 m² 五室八区公寓及 50–100 m² 商业工业空间，结合 20 自由度五指灵巧手、24×32 触觉图与真机评测。',
          primaryCta: '查看四维评测',
          secondaryCta: 'GitHub 仓库',
          image: 'assets/four_scenes_preview.jpg',
          alt: 'HumanoidDojo 四场景画质增强预览图'
        }
      ],
      prompts: [
        'H10：拿起桌上瓶子，脚踩垃圾桶踏板开盖，将瓶子投入桶内并松踏板复位。',
        'H09：将台灯桌上的小熊玩偶放入收纳箱，再双臂抱箱放到书桌上。',
        'O10：拿起桌上的白板擦，建立有效接触并连续擦除白板上的 Robot 笔迹。',
        'I09：三个零件依次入筐，筐放双层小车上层，再推车到零件桌旁目标区。'
      ],
      promptMeta: 'DojoAPI · 全身任务指令',
      intro: {
        eyebrow: '论文摘要与愿景',
        title: 'Hey，\n这里是 HumanoidDojo。',
        desc: '现有基准大多只评测孤立技能，忽略了长程全身协调、五指灵巧操作与触觉感知的真实挑战。HumanoidDojo 包含四大评测维度：Main（40 个主任务 / 129 阶段）、Dex（20 自由度 Wuji v1 五指灵巧手 4 任务）、Tac（8 个触觉反馈任务）以及 Real（4 个真机任务），并开源超 2,000 条全身 VR 遥操作演示数据。',
        stats: [
          { value: '40 个', label: 'Main 主任务 (129 阶段)' },
          { value: '4 + 8', label: 'Dex 灵巧 & Tac 触觉' },
          { value: '4 个', label: 'Real 真机任务' },
          { value: '2,000+', label: '全身 VR 遥操作演示' }
        ]
      },
      slogan: '在真实的物理世界\n让人形机器人大干一场',
      news: {
        eyebrow: '最新动态',
        title: 'HumanoidDojo 进展速递',
        subtitle: '非商业开源学术倡议——致力于推动公平、透明、可复现的人形机器人移动操作研究。'
      },
      tasks: {
        eyebrow: '四大真实场景任务库',
        title: '源于真实工作流的全身移动操作任务',
        subtitle: '覆盖 138.2 m² 公寓、办公室、零售店与工业厂房，并扩展至 20-DoF 五指灵巧手、24×32 触觉图与真机评测。点击任意卡片查看阶段详情。'
      },
      leaderboard: {
        eyebrow: '雪山登顶排行榜',
        title: '论文官方基准榜单',
        subtitle: '同步 HumanoidDojo 论文（Tables 1–4）真实评测结果。所有策略统一使用 SONIC 底层全身控制器，每任务评测 20 回合。点击雪山徽章可联动高亮表格。',
        tracks: {
          sim: 'HumanoidDojo-Main (Table 1)',
          wbc: 'Dex & Tac (Tables 2–3)',
          real: 'HumanoidDojo-Real (Table 4)'
        },
        mountainHint: '阶段进度分 (PS) 与成功率 (SR) · 论文 Tables 1–4 实测数据',
        rankBy: '排序依据',
        typeFilter: '模型类型',
        searchPlaceholder: '搜索模型名称...',
        cols: {
          rank: '排名',
          model: '模型',
          type: '类型',
          contributor: '评测设置',
          score: '平均 PS',
          sr: '平均 SR (%)',
          loco: '公寓 (PS)',
          dex: '办公 (PS)',
          long: '零售 (PS)',
          sim2real: '工业 (PS)'
        },
        footnoteLeft: '所有评测统一采用 SONIC 底层运动控制器（每任务 20 回合评测，40,000 步联合微调）。',
        footnoteRight: 'Paper V3 · 2026.12.04'
      },
      arch: {
        eyebrow: '统一评测协议',
        title: '一套协议，全身协调，公平评测任意策略。',
        desc: 'HumanoidDojo 将 640×480 头部 D435i RGB、本体状态与 24×32 手部触觉图（TacMap）与 SONIC 全身运动控制器结合，在统一加权阶段评分体系下系统评测 VLA（Xiaomi-Robotics-1、π0.5、Ψ0、GR00T N1.7）、WAM（Fast-WAM、XR-1）及 GPT 智能体策略。',
        supportedLabel: '已评测策略、灵巧手与控制器生态',
        cta: '前往 GitHub 仓库',
        mascotDefault: '戳一戳',
        mascotCaption: 'DojoBot · 点击测试动态平衡'
      },
      arena: {
        eyebrow: 'HUMANOIDDOJO-DEX · TAC · REAL',
        title: '超越基础仿真：灵巧手、触觉感知与真机评测。',
        desc: '在 40 个主任务之外，HumanoidDojo 进一步拓展至 20 自由度五指 Wuji v1 灵巧手（4 个全身灵巧任务）、基于接触几何的 24×32 触觉图（单手 643 采样点，覆盖 8 任务）以及 4 个 Unitree G1 真机移动操作任务。',
        specs: [
          { label: 'HumanoidDojo-Main', val: '40 任务 · 129 阶段', sub: '公寓 / 办公 / 零售 / 工业三大难度分级' },
          { label: 'HumanoidDojo-Dex', val: '20-DoF Wuji v1 灵巧手', sub: '4 个全身五指灵巧操作任务（12 阶段）' },
          { label: 'HumanoidDojo-Tac', val: '24 × 32 TacMap 触觉', sub: '8 任务（23 阶段）对比有无触觉反馈' },
          { label: 'HumanoidDojo-Real', val: '4 个真机移动操作任务', sub: 'Unitree G1 + SONIC 真机端到端评测' }
        ]
      },
      quote: {
        text: '“HumanoidDojo 是一项非商业学术开源倡议，致力于推动人形机器人移动操作的发展。我们倡导公平透明的评测、可复现的科研范式，以及面向全球机器人社区的开放协作。”',
        author: '— HumanoidDojo 开源学术倡议（15 所联合研究机构）'
      },
      cite: {
        eyebrow: '学术引用',
        title: '引用 HumanoidDojo',
        subtitle: '如果 HumanoidDojo 的数据集、场景环境或评测协议对您的研究有所帮助，欢迎引用我们的论文：',
        copy: '复制 BibTeX',
        copied: '已复制 BibTeX 到剪贴板！'
      },
      extensions: {
        eyebrow: '四大核心评测设置',
        title: 'HumanoidDojo 全景评测体系。',
        items: [
          { icon: '🏠', bg: '#e0f2fe', title: 'HumanoidDojo-Main', desc: '40 个工作流任务与 129 阶段，覆盖公寓、办公、零售与工业四大环境。' },
          { icon: '🖐️', bg: '#fce7f3', title: 'HumanoidDojo-Dex', desc: '基于 20 自由度五指 Wuji v1 灵巧手的 4 个全身灵巧操作任务。' },
          { icon: '✨', bg: '#d1fae5', title: 'HumanoidDojo-Tac', desc: '覆盖 8 个任务的 24×32 接触式 TacMap 触觉反馈系统性研究。' },
          { icon: '🤖', bg: '#fef3c7', title: 'HumanoidDojo-Real', desc: '将评测从仿真延伸至物理世界的 4 个 Unitree G1 真机任务。' }
        ]
      },
      institutions: {
        eyebrow: '作者团队与 15 所联合研究机构',
        title: '由来自 15 所高校与研究机构的 29 位学者联合打造',
        legend: '* 共同一作 · § 核心贡献 · ‡ 项目负责人 · † 通讯作者'
      },
      footer: {
        desc: '面向全身协调与长程任务的综合人形机器人移动操作评测基准。',
        explore: '站点导航',
        resources: '开源资源',
        contact: '社区交流',
        rights: '© 2026 HumanoidDojo. 非商业开源学术倡议。'
      },
      modal: {
        close: '关闭',
        category: '所属场景',
        difficulty: '难度等级',
        horizon: '评分阶段',
        metrics: '完成条件'
      }
    }
  },

  news: [
    {
      date: '2026-12-04',
      latest: true,
      en: 'Released <strong>HumanoidDojo V3</strong> paper & official interactive leaderboard website across <strong>15 collaborating institutions</strong>.',
      zh: '正式发布 <strong>HumanoidDojo V3</strong> 论文与官方交互式榜单网站，由 <strong>15 所联合研究机构</strong>共同打造。'
    },
    {
      date: '2026-11-28',
      latest: false,
      en: 'Completed systematic baseline benchmarking on <strong>HumanoidDojo-Main</strong>: Xiaomi-Robotics-1 leads with <strong>44.0 PS / 30.8% SR</strong>, followed by Fast-WAM (38.1 / 27.0%) and π0.5 (35.9 / 21.5%).',
      zh: '完成 <strong>HumanoidDojo-Main</strong> 系统基线评测：Xiaomi-Robotics-1 以 <strong>44.0 PS / 30.8% SR</strong> 领跑，Fast-WAM（38.1 / 27.0%）与 π0.5（35.9 / 21.5%）紧随其后。'
    },
    {
      date: '2026-11-24',
      latest: false,
      en: 'Curated <strong>2,000+ whole-body VR teleoperation demonstrations</strong> via PICO headset, ankle trackers, and SONIC motion tokens.',
      zh: '完成超 <strong>2,000 条全身 VR 遥操作演示数据</strong>采集（PICO 头显 + 双踝追踪器 + SONIC 运动 token）。'
    },
    {
      date: '2026-11-15',
      latest: false,
      en: 'Added <strong>HumanoidDojo-Dex</strong> (20-DoF Wuji v1 hand), <strong>HumanoidDojo-Tac</strong> (24×32 TacMaps), and <strong>HumanoidDojo-Real</strong> (4 real Unitree G1 tasks).',
      zh: '新增 <strong>HumanoidDojo-Dex</strong>（20 自由度 Wuji v1 灵巧手）、<strong>HumanoidDojo-Tac</strong>（24×32 触觉图）与 <strong>HumanoidDojo-Real</strong>（4 项 G1 真机任务）。'
    }
  ],

  tasksRow1: [
    { id: 'H10 · Foot-Pedal Bin', cat: 'Apartment', catZh: '公寓场景', cls: 'dex', diff: 'High', horizon: '4 Stages (H10-01~04)', en: 'Pick up bottle, step on trash pedal to open lid while balancing, drop bottle, release pedal.', zh: '拿起桌上瓶子，脚踩垃圾桶踏板开盖并维持平衡，将瓶子投入桶内并松踏板复位。', metrics: '脚踏驱动开盖，指定瓶入桶且按规则复位，不计主动投放掉落。' },
    { id: 'H09 · Pack & Carry Bin', cat: 'Apartment', catZh: '公寓场景', cls: 'dex', diff: 'High', horizon: '4 Stages (H09-01~04)', en: 'Place teddy bear into storage bin on stool, then bimanually carry bin onto study desk.', zh: '将左侧台灯桌上的小熊玩偶放入凳子上的收纳箱，再双臂抱箱放到书桌上。', metrics: '小熊留在箱内，收纳箱由书桌稳定支撑并释放 ≥1s。' },
    { id: 'H08 · Fridge to Sink', cat: 'Apartment', catZh: '公寓场景', cls: 'dex', diff: 'Medium', horizon: '4 Stages (H08-01~04)', en: 'Open refrigerator door, grasp apple inside, walk to sink and release stably.', zh: '打开冰箱门，取出苹果并搬至厨房水池内部释放稳定。', metrics: '指定苹果从冰箱取出后位于水池内并已释放。' },
    { id: 'O10 · Wipe Whiteboard', cat: 'Office', catZh: '办公场景', cls: '', diff: 'High', horizon: '3 Stages (O10-01~03)', en: 'Pick up eraser and continuously wipe the word "Robot" off the whiteboard.', zh: '拿起桌上的白板擦，定向建立接触并连续擦除白板上的 Robot 笔迹。', metrics: 'Robot 笔迹实际残留面积低于预设阈值。' },
    { id: 'O06 · Push Office Chair', cat: 'Office', catZh: '办公场景', cls: '', diff: 'Medium', horizon: '3 Stages (O06-01~03)', en: 'Push wheeled ergonomic chair from window workstation to target parking zone at desk O02.', zh: '推动靠窗工位的轮式人体工学椅至另一办公桌前目标停放区停稳。', metrics: '进入目标中心 50cm 内，线速度 ≤0.08m/s 保持 ≥1s。' },
    { id: 'O03 · Magnetic Eraser', cat: 'Office', catZh: '办公场景', cls: '', diff: 'Low', horizon: '3 Stages (O03-01~03)', en: 'Grasp whiteboard eraser and attach it magnetically onto the whiteboard surface.', zh: '抓起桌上白板擦并定向贴板，撤手后由真实磁吸机制固定于白板。', metrics: '真实磁吸固定并撤手保持。' }
  ],

  tasksRow2: [
    { id: 'R10 · Cart Checkout', cat: 'Retail', catZh: '零售场景', cls: 'long', diff: 'High', horizon: '6 Stages (R10-01~06)', en: 'Push shopping cart to checkout dock and place both boxed items onto the counter.', zh: '将购物车推到收银台停靠区，将车内两个盒装商品取出并稳放至收银台。', metrics: '完整推把推行历史 + 两盒均由收银台承重释放 ≥1s。' },
    { id: 'R08 · Barcode Scan', cat: 'Retail', catZh: '零售场景', cls: 'long', diff: 'Medium', horizon: '1 Stage (R08-01)', en: 'Aim barcode scanner optical axis to validly hit the top barcode on the box.', zh: '用扫码枪扫描箱子顶部条形码，光轴有效命中目标条码即锁存完成。', metrics: '本回合首次有效光学命中 HB-R11 条码。' },
    { id: 'R07 · Freezer Bottle', cat: 'Retail', catZh: '零售场景', cls: 'long', diff: 'Medium', horizon: '4 Stages (R07-01~04)', en: 'Grasp freezer handle, open door, retrieve target beverage bottle to checkout counter R01.', zh: '抓把手打开冰柜门，取出指定饮料瓶放到 R01 收银台松手保持稳定。', metrics: '把手接触开门 + 同瓶移至 R01 台面稳定 ≥1s。' },
    { id: 'I09 · 3-Part Cart Flow', cat: 'Industry', catZh: '工业场景', cls: 'real', diff: 'High', horizon: '6 Stages (I09-01~06)', en: 'Collect 3 parts into bin, place bin on upper cart tier, push cart to parts table.', zh: '三个零件依次入筐，筐放双层小车上层，再推车到零件桌旁目标点。', metrics: '三件入筐 + 筐载于小车上层 + 小车中心进入目标 20cm 内。' },
    { id: 'I10 · Pallet to Conveyor', cat: 'Industry', catZh: '工业场景', cls: 'real', diff: 'High', horizon: '4 Stages (I10-01~04)', en: 'Bimanually lift medium carton from pallet, load onto cart, push and stop by conveyor.', zh: '双臂无把手抱起码垛中号纸箱放到平台车，载箱推至传送带旁制停。', metrics: '无把手合规抱箱 + 车停传送带旁且载荷稳定。' },
    { id: 'I06 · Open & Enter Door', cat: 'Industry', catZh: '工业场景', cls: 'real', diff: 'Medium', horizon: '3 Stages (I06-01~03)', en: 'Grasp warehouse door handle, open to passable angle, walk through and stabilize inside.', zh: '抓把手将仓库门开至通行角度，受控穿越门洞全身进入仓库并稳定。', metrics: '机器人全身越过门洞进入仓库一侧并稳定。' }
  ],

  /* Exact Paper Tables 1–4 Results (HumanoidDojo_V3, 2026-12-04) */
  leaderboard: {
    sim: [
      { id: 'xiaomi-r1', short: 'XM', model: 'Xiaomi-Robotics-1', type: 'VLA', contributor: 'Main (40 tasks)', score: 44.0, sr: 30.8, loco: 37.6, dex: 35.1, long: 54.9, sim2real: 48.3 },
      { id: 'fastwam', short: 'FW', model: 'Fast-WAM', type: 'WAM', contributor: 'Main (40 tasks)', score: 38.1, sr: 27.0, loco: 41.9, dex: 33.8, long: 29.7, sim2real: 47.2 },
      { id: 'pi05', short: 'π0.5', model: 'π0.5', type: 'VLA', contributor: 'Main (40 tasks)', score: 35.9, sr: 21.5, loco: 39.8, dex: 31.7, long: 31.7, sim2real: 40.6 },
      { id: 'xr1', short: 'XR', model: 'XR-1', type: 'WAM', contributor: 'Main (40 tasks)', score: 28.5, sr: 18.5, loco: 33.1, dex: 26.6, long: 26.8, sim2real: 27.6 },
      { id: 'psi0', short: 'Ψ0', model: 'Ψ0', type: 'VLA', contributor: 'Main (40 tasks)', score: 23.0, sr: 12.0, loco: 24.9, dex: 20.1, long: 22.2, sim2real: 24.7 },
      { id: 'groot17', short: 'GR', model: 'GR00T N1.7', type: 'VLA', contributor: 'Main (40 tasks)', score: 7.6, sr: 1.9, loco: 1.8, dex: 11.8, long: 6.2, sim2real: 10.7 }
    ],
    wbc: [
      { id: 'xr1-dex', short: 'XR', model: 'XR-1 (Dex · Wuji)', type: 'WAM', contributor: 'Dex (4 tasks, w/o Tac)', score: 45.6, sr: 31.3, loco: 48.3, dex: 73.5, long: 48.7, sim2real: 11.8 },
      { id: 'xr1-tac0', short: 'XR', model: 'XR-1 (Tac · w/o)', type: 'WAM', contributor: 'Tac (8 tasks, w/o Tac)', score: 33.3, sr: 20.6, loco: 11.4, dex: 42.3, long: 0.0, sim2real: 30.2 },
      { id: 'psi0-dex', short: 'Ψ0', model: 'Ψ0 (Dex · Wuji)', type: 'VLA', contributor: 'Dex (4 tasks, w/o Tac)', score: 29.5, sr: 16.3, loco: 15.3, dex: 55.3, long: 31.3, sim2real: 16.2 },
      { id: 'psi0-tac1', short: 'Ψ0', model: 'Ψ0 (Tac · w/ Tac)', type: 'VLA', contributor: 'Tac (8 tasks, w/ Tac)', score: 29.0, sr: 14.4, loco: 8.6, dex: 39.1, long: 30.0, sim2real: 61.4 },
      { id: 'psi0-tac0', short: 'Ψ0', model: 'Ψ0 (Tac · w/o)', type: 'VLA', contributor: 'Tac (8 tasks, w/o Tac)', score: 28.6, sr: 15.0, loco: 14.3, dex: 52.3, long: 20.0, sim2real: 23.8 },
      { id: 'xr1-tac1', short: 'XR', model: 'XR-1 (Tac · w/ Tac)', type: 'WAM', contributor: 'Tac (8 tasks, w/ Tac)', score: 27.7, sr: 15.6, loco: 22.9, dex: 16.8, long: 0.0, sim2real: 26.7 }
    ],
    real: [
      { id: 'psi0-real', short: 'Ψ0', model: 'Ψ0 (Real G1)', type: 'VLA', contributor: 'Real (RW1–RW4)', score: 10.0, sr: 10.0, loco: 0.0, dex: 20.0, long: 0.0, sim2real: 20.0 },
      { id: 'groot-real', short: 'GR', model: 'GR00T N1.7 (Real G1)', type: 'VLA', contributor: 'Real (RW1–RW4)', score: 0.0, sr: 0.0, loco: 0.0, dex: 0.0, long: 0.0, sim2real: 0.0 }
    ]
  },

  ecosystemPills: [
    'Unitree G1', 'SONIC Controller', 'Wuji v1 (20-DoF)', 'Dex3-1 Hand', '24×32 TacMap',
    'Isaac Sim', 'PICO VR Teleop', 'Xiaomi-Robotics-1', 'Fast-WAM', 'π0.5', 'XR-1',
    'Ψ0', 'GR00T N1.7', 'GPT Agent', 'HumanoidDojo-Main', 'HumanoidDojo-Dex',
    'HumanoidDojo-Tac', 'HumanoidDojo-Real'
  ],

  universities: [
    '01.svg', '02.svg', '03.svg', '04.svg', '05.svg', '06.svg', '07.svg',
    '08.svg', '09.svg', '10.svg', '11.svg', '12.svg', '13.svg'
  ],

  mascotQuips: {
    en: ['Balance: 99.8%!', 'SONIC WBC active!', '20-DoF Wuji Hand ready!', '2,000+ VR demos!', 'Zero falls today!'],
    zh: ['动态平衡 99.8%！', 'SONIC 全身控制已开启！', '20 自由度五指灵巧手就绪！', '2,000+ 遥操作演示加持！', '今天零摔倒！']
  },

  bibtex: `@article{guo2026humanoiddojo,
  title   = {HumanoidDojo: A Comprehensive Humanoid Loco-Manipulation Benchmark for Whole-Body Coordination and Long-Horizon Tasks},
  author  = {Guo, Erxin and Kang, Jiaxu and Huang, Yucheng and Pei, Jiangbo and Wen, Feifan and Chen, Senrong and Sun, Maosheng and Wei, Yujie and Guan, Zerong and Li, Kaiyang and Song, Xuhua and Zheng, Wenxun and Zhou, Shangchen and Cao, Huiping and Guan, Weili and Zhang, Ruiheng and Su, Xiu and Long, Xiaoxiao and Zhang, Qiang and Zhao, Sicheng and Xia, Xiaobo and Yang, Jufeng and Zhao, Bo and Liu, Tongliang and Lin, Liang and Lu, Cewu and Gong, Yihong and Wang, Tianmiao and Yang, Shuo},
  journal = {arXiv preprint arXiv:2612.xxxxx},
  year    = {2026},
  url     = {https://humanoiddojo.github.io/}
}`
};
