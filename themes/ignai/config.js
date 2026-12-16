/**
 * IGNAI 主题配置
 * 基于 proxio 骨架，爆改为 IGNAI 品牌社区官网
 *
 * 配置结构：
 *   1. 首页区块开关（与 LayoutIndex 中各 Section 一一对应）
 *   2. 首页区块内容（被各 Section 组件或 src/content/ 引用）
 *   3. Footer / 404 / 导航
 *   4. Blog 组件兼容（从 proxio 继承的 Blog.js 使用的键）
 */
const CONFIG = {
  // ========================================================================
  // 1. 首页区块开关（true=显示, false=隐藏）
  //    每个开关对应 themes/ignai/index.js LayoutIndex 中一个 Section
  // ========================================================================
  IGNAI_HERO_ENABLE: true,
  IGNAI_WHATIS_ENABLE: true,
  IGNAI_CULTURE_ENABLE: true,
  IGNAI_EVENTS_ENABLE: true,
  IGNAI_ARTICLES_ENABLE: true,
  IGNAI_ARTICLES_HOME_COUNT: 4,
  IGNAI_FIELDNOTES_ENABLE: true,
  IGNAI_MEMBERS_ENABLE: false,
  IGNAI_JOIN_ENABLE: true,

  // ========================================================================
  // 2. 首页区块内容
  //    注：Hero / WhatIs / Culture / Events / FieldNotes / Members / Join
  //    的文案实际来自 src/content/ 目录，以下仅为 siteConfig() 可查的后备值
  // ========================================================================

  // -- Hero --
  IGNAI_HERO_EYEBROW: 'AI Community & Open Lab',
  IGNAI_HERO_NAME: 'IGNAI',
  IGNAI_HERO_SLOGAN: 'BUILD. TEST. CHANGE.',
  IGNAI_HERO_SUMMARY: 'IGNAI 是一个从长沙出发、面向全国青年创造者开放的 AI Community & Open Lab。',
  IGNAI_HERO_DESCRIPTION: '组队解决真实问题，做出原型与 Demo，再带进现场验证。',
  IGNAI_HERO_CTA_1: '发起一次共创',
  IGNAI_HERO_CTA_1_URL: '/join',
  IGNAI_HERO_CTA_2: '看作品与现场',
  IGNAI_HERO_CTA_2_URL: '/records',
  IGNAI_HERO_BANNER_IMAGE: '',
  IGNAI_HERO_BANNER_IFRAME_URL: '',
  IGNAI_HERO_SIGNALS: [
    {
      eyebrow: 'Local roots',
      title: '本地连接',
      description: '连接长沙、高校、开发者与行动者。'
    },
    {
      eyebrow: 'Global signal',
      title: '国际信号',
      description: '保持开放，吸收全球 AI 趋势。'
    },
    {
      eyebrow: 'Human warmth',
      title: '真实温度',
      description: '让连接发生在真实的人之间。'
    }
  ],

  // -- What is IGNAI (Feature cards) --
  IGNAI_FEATURE_CARDS: [
    {
      eyebrow: 'AI Learners',
      title: 'AI 学习者',
      description: '正在学习 AI、工具和未来工作方式的人。'
    },
    {
      eyebrow: 'Builders',
      title: '项目行动者',
      description: '做产品、Agent、工具和真实项目的人。'
    },
    {
      eyebrow: 'Storytellers',
      title: '表达者',
      description: '愿意分享观点、记录实践、传播信号的人。'
    },
    {
      eyebrow: 'Connectors',
      title: '连接者',
      description: '连接本地资源、全球趋势和更多行动机会的人。'
    }
  ],

  // -- Blog / Events（LayoutPostList 和 LayoutSearch 使用）--
  IGNAI_BLOG_TITLE: '近期活动',
  IGNAI_BLOG_TEXT_1: '活动、分享与行动记录',

  // -- CTA / Join --
  IGNAI_CTA_TITLE: 'Join the fire.',
  IGNAI_CTA_TITLE_2: 'Bring your signal.',
  IGNAI_CTA_DESCRIPTION: '带上问题、技能或未验证的想法，找到队友，一起做出 Demo 并带进真实场景。',
  IGNAI_CTA_BUTTON: true,
  IGNAI_CTA_BUTTON_URL: '/join',
  IGNAI_CTA_BUTTON_TEXT: '发起一次共创',
  IGNAI_CTA_BENEFITS: [
    '参与 AI 研究与科创实践',
    '共创产品与 Agent 原型',
    '探索新的生活与工作方式',
    '记录、分享并迭代实践'
  ],

  // -- Brands（横向滚动品牌词，预留）--
  IGNAI_BRANDS: [
    'AI Learners',
    'Builders',
    'Storytellers',
    'Connectors',
    'Agent',
    'Product',
    'Startup',
    'Content'
  ],

  // ========================================================================
  // 2b. Rig 风格首页文案（适配 IGNAI 社区）
  // ========================================================================

  // -- Rig Hero --
  RIG_HERO_TITLE: '把 AI 做出来，<br/>把改变带进现实。',
  RIG_HERO_SUB:
    '从长沙出发，面向全国青年创造者开放的 AI Community & Open Lab。研究 AI、组队做产品、公开 Demo，也把新的生活与协作方式带进真实场景，测试、复盘、再迭代。',
  RIG_HERO_CTA_1: '发起一次共创',
  RIG_HERO_CTA_1_URL: '/join',
  RIG_HERO_CTA_2: '看社区现场',
  RIG_HERO_CTA_2_URL: '#moments',
  RIG_HERO_PATHS: [
    {
      label: '挑战 · 组队',
      desc: '围绕真实问题集结队友，快速拆解、动手开干。',
      href: '/records'
    },
    {
      label: '产品 · Demo',
      desc: '把 AI 产品、Agent 和工作流做出来，现场展示。',
      href: '/join'
    },
    {
      label: '生活 · 社会实践',
      desc: '把新的学习、工作与协作方式带进真实生活验证。',
      href: '/join'
    }
  ],
  RIG_TRUST_ITEMS: [
    'Based in Changsha · Open to the world',
    'Research · Build · Experiment',
    'AI · Products · Future ways of living'
  ],
  RIG_HERO_TICKER: [
    '研究 · 科创',
    '产品 · Demo',
    '生活 · 社会实践',
    '黑客松',
    '共学营',
    '社区现场',
    'Build · Test · Change'
  ],

  RIG_WHO_INDEX: '01',
  RIG_WHO_BADGE: 'WHO WE ARE',
  RIG_WHO_TITLE: '从长沙出发。<br/>面向全国青年创造者。',
  RIG_WHO_P1:
    'IGNAI 是一个从长沙出发、面向全国青年创造者开放的 AI Community & Open Lab。我们研究 AI、组队做产品、公开 Demo，也把新的生活与协作方式放进真实场景里测试、复盘、再迭代。',
  RIG_WHO_P2:
    '从真实问题出发，研究技术、做出原型、进入场景验证，再把经验分享出来。AI 不只值得讨论，也值得由更多青年亲手创造、测试和改变。',
  RIG_WHO_LINK: '看我们怎么做事',
  RIG_WHO_LINK_URL: '#programs',
  RIG_WHO_STATS: [
    { value: '1000+', label: '高活跃会员' },
    { value: '20+', label: '线下 AI 活动' },
    { value: '长沙', label: '出发，连接全国' }
  ],

  // -- Rig Problem Section --
  RIG_PROBLEM_BADGE: 'The Problem',
  RIG_PROBLEM_TITLE: 'AI 变化很快，<br/>真实实践要跟上。',
  RIG_PROBLEM_CARDS: [
    {
      label: '信息停在观点',
      number: '001',
      title: '新模型很多，真实理解和判断从哪来？',
      desc: '一起研究、拆解、讨论，再把值得验证的问题带进实践。'
    },
    {
      label: '原型缺少场景',
      number: '002',
      title: 'Demo 做出来了，接下来怎么知道它有没有用？',
      desc: '把工具、Agent 和产品原型放进具体场景，收集反馈并继续迭代。'
    },
    {
      label: '未来生活待探索',
      number: '003',
      title: 'AI 会怎样改变学习、工作与人与人的协作？',
      desc: '把生活议题变成小规模、可参与、能复盘的共同实践。'
    }
  ],

  // -- Rig Capabilities --
  RIG_LAB_INDEX: '02',
  RIG_LAB_BADGE: 'WHAT WE DO',
  RIG_LAB_TITLE: '少停在讨论，<br/>多把东西做出来。',
  RIG_LAB_SUB: '从问题到可运行的原型：研究、组队、现场验证。Open Lab 把挑战、黑客松、产品共创和生活实践接在同一条路上。',
  RIG_LAB_CARDS: [
    {
      label: '01',
      title: '研究 · 科创',
      desc: '拆解 AI 与新技术，从真实问题出发，找到可以动手验证的解法。',
      meta: '研究 · 判断',
      href: '/records'
    },
    {
      label: '02',
      title: '产品 · Demo',
      desc: '组队把工具、Agent 和产品原型做出来，放进场景使用并持续迭代。',
      meta: '组队 · 原型',
      href: '/join'
    },
    {
      label: '03',
      title: '生活 · 社会实践',
      desc: '一起试新的学习、工作与协作方式，观察它们怎样改变人与社区。',
      meta: '现场 · 复盘',
      href: '/events'
    }
  ],
  RIG_CAPS_BADGE: 'Capabilities',
  RIG_CAPS_TITLE: '我们一起做过什么。',
  RIG_CAPS_CARDS: [
    {
      label: '[ 01 ]',
      title: '研究真实问题。',
      desc: '从 AI、新技术与身边的问题出发，形成值得验证的判断。'
    },
    {
      label: '[ 02 ]',
      title: '创造可用原型。',
      desc: '把产品、Agent 与工作流带进真实场景，观察效果并持续迭代。'
    },
    {
      label: '[ 03 ]',
      title: '实验新的生活方式。',
      desc: '共同探索 AI 时代的学习、工作、创造与社区协作。'
    }
  ],

  // -- Rig Terminal --
  RIG_TERM_TITLE: 'Built for builders',
  RIG_TERM_LINES: [
    { type: 'prompt', text: 'ignai init' },
    {
      type: 'ascii',
      text: '  ██████╗  ██╗  ██████╗\n  ██╔══██╗ ██║ ██╔════╝\n  ██████╔╝ ██║ ██║ ███╗\n  ██╔══██╗ ██║ ██║  ██║\n  ██║  ██║ ██║ ╚██████║\n  ╚═╝  ╚═╝ ╚═╝  ╚═════╝'
    },
    { type: 'plain', text: '> 找到一个真实问题' },
    { type: 'plain', text: '> 集结跨学科队友' },
    { type: 'plain', text: '> 原型构建与 Demo 冲刺' },
    { type: 'success', text: '> 进入真实场景测试 OK' },
    { type: 'plain', text: '> 收集反馈 · 公开复盘 · 下一轮迭代' },
    { type: 'success', text: '✓ BUILD · TEST · CHANGE' },
    {
      type: 'typing',
      prompts: ['发起一次共创', '和队友做出 Demo', '把想法带进真实场景']
    }
  ],

  // -- Rig FAQ --
  RIG_FAQ_BADGE: 'FAQ',
  RIG_FAQ_TITLE: '常见问题。',
  RIG_FAQ_ITEMS: [
    {
      q: '没有编程基础可以参加吗？',
      a: '可以。学生、设计师、产品人、内容创作者和开发者都可以带着问题或技能参与，具体活动的要求请查看活动详情。'
    },
    {
      q: 'IGNAI 是什么？',
      a: 'IGNAI 是一个从长沙出发、面向全国青年创造者开放的 AI Community & Open Lab。我们研究 AI、组队做产品和 Agent，也把生活与社会议题带进真实场景实践。'
    },
    {
      q: 'IGNAI 和洋来社是什么关系？',
      a: 'IGNAI 是社区对外使用的名称，寓意 Ignite Before AGI。洋来社是社区更亲近的称呼，来自“younger 来玩”的谐音。'
    },
    {
      q: '这里的 Open Lab 是什么？',
      a: '它不只关注科研或技术验证。成员可以一起试用工具、做产品原型、讨论社会议题，也可以实验新的学习、工作和协作方式；重要的是把想法带进真实场景，再记录和复盘结果。'
    },
    {
      q: '谁可以加入？',
      a: '任何人。学生、开发者、设计师、创业者、产品经理——只要对 AI 有热情和好奇心，都欢迎。'
    },
    {
      q: 'Open Lab 会做什么？',
      a: '从 AI 研究、科创和产品原型，到围绕生活、工作与社区协作的小型实验。形式可以不同，但都会尽量从真实问题出发，并留下可复盘的过程。'
    },
    {
      q: '需要在长沙才能参加吗？',
      a: '线下活动主要在长沙，但线上内容和社区讨论对所有人开放。我们也鼓励远程成员参与。'
    },
    {
      q: '如何找到共学和黑客松活动？',
      a: '活动页面汇集社区发起、参与或协助传播的共学、黑客松和项目展示。每场活动的组织方、形式、时间与报名方式以对应详情为准。',
      href: '/events',
      link: '查看活动'
    },
    {
      q: 'IGNAI 合作的 AI 产品经理共学营如何学习？',
      a: '与观猹联合发起的共学营使用直播、作业打卡和学习群讨论，围绕 AI 产品、用户需求与实践项目展开。具体安排以各期主办方信息为准。',
      href: '/records/guanchai-ai-product-manager-camp',
      link: '阅读共学记录'
    },
    {
      q: '怎么加入？',
      a: '从一个问题、一项技能或一个未验证的想法开始，通过加入入口联系社区，一起找到适合的研究、产品或生活实践方向。'
    }
  ],

  RIG_CASES_INDEX: '04',
  RIG_CASES_BADGE: 'COLLABORATION',
  RIG_CASES_TITLE: '合作发生在<br/>真实现场。',
  RIG_CASES_SUB: '承办、协办、共学和产业分享。这些是已经发生过的合作，细节留在社区现场。',
  RIG_CASES_LINK: '看合作方式',
  RIG_CASES_LINK_URL: '/partners',
  RIG_CASES: [
    {
      category: '承办执行',
      title: '智极松 MiniCamp 长沙站',
      copy: '一日黑客松式共创的整体承办、现场协作与内容记录。',
      href: '/events/zhijisong-minicamp-changsha-2026'
    },
    {
      category: '线下协办',
      title: '三人行必有 AI 黑客松',
      copy: '长沙赛区的本地传播、项目征集、报名引导与现场协办。',
      href: '/records/sanrenxing-ai-community-bridge'
    },
    {
      category: '社区合作',
      title: 'LEV0 Hackathon',
      copy: '成员进入现场完成开发、展示与评审，并获得二等奖。',
      href: '/records/lev0-minicamp-award-record'
    },
    {
      category: '联合发起',
      title: '观猹 AI 产品经理共学营',
      copy: '7 天直播与作业打卡，把学习关系留在课程之外。',
      href: '/records/guanchai-ai-product-manager-camp'
    }
  ],

  // -- Rig CTA --
  RIG_CTA_INDEX: '05',
  RIG_CTA_BADGE: 'YOUR NEXT MOVE',
  RIG_CTA_TITLE: '下一件要一起做的事，从这里开始。',
  RIG_CTA_SUB: '带上问题、技能或一个未验证的想法。找到队友、做出 Demo、放进真实世界测试。',
  RIG_CTA_BTN: '发起一次共创',
  RIG_CTA_BTN_URL: '/join',
  RIG_CTA_BTN_2: '谈一次合作',
  RIG_CTA_BTN_2_URL: '/partners',

  // ========================================================================
  // 3. Footer / 404 / 导航
  // ========================================================================

  // -- Footer --
  IGNAI_FOOTER_SLOGAN: 'BUILD. TEST. CHANGE.',
  IGNAI_FOOTER_SUBTITLE: '俗名：洋来社',
  IGNAI_FOOTER_LOCATION: 'Based in Changsha, connected to the world.',
  IGNAI_FOOTER_LINKS: [
    {
      name: '社区',
      menus: [
        { title: '首页', href: '/' },
        { title: '关于', href: '/about' },
        { title: '活动', href: '/events' },
        { title: '加入', href: '/join' }
      ]
    },
    {
      name: '现场与合作',
      menus: [
        { title: '社区现场', href: '/records' },
        { title: '合作方式', href: '/partners' }
      ]
    }
  ],
  IGNAI_FOOTER_PRIVACY_POLICY_TEXT: '',
  IGNAI_FOOTER_PRIVACY_POLICY_URL: '',
  IGNAI_FOOTER_PRIVACY_LEGAL_NOTICE_TEXT: '',
  IGNAI_FOOTER_PRIVACY_LEGAL_NOTICE_URL: '',
  IGNAI_FOOTER_PRIVACY_TERMS_OF_SERVICE_TEXT: '',
  IGNAI_FOOTER_PRIVACY_TERMS_OF_SERVICE_URL: '',

  // -- 404 --
  IGNAI_404_TITLE: '页面走丢了',
  IGNAI_404_TEXT: '抱歉，您要查找的页面不存在。',
  IGNAI_404_BACK: '回到主页',

  // -- 导航菜单（Header.js 直接读取此数组）--
  // 当前 Notion 里仍有 NotionNext 模板默认 Menu，所以上线默认使用本地导航。
  // 后续清理 Notion Menu 后，可通过配置中心开启 IGNAI_NAV_USE_NOTION_MENU。
  IGNAI_NAV_USE_NOTION_MENU: false,
  IGNAI_NAV_ITEMS: [
    { label: '关于', href: '/about' },
    { label: '活动', href: '/events' },
    { label: '现场', href: '/records' },
    { label: '文章', href: '/archive' },
    { label: '合作', href: '/partners' }
  ],

  // ========================================================================
  // 4. proxio 兼容键
  //    Blog.js 组件（从 proxio 继承）通过 siteConfig() 读取以下键
  // ========================================================================
  PROXIO_BLOG_ENABLE: true,
  PROXIO_BLOG_TITLE: '近期活动',
  PROXIO_BLOG_TEXT_1: '活动、分享与行动记录',
  PROXIO_BLOG_COUNT: 4,
  PROXIO_BLOG_PLACEHOLDER_IMG_URL_1: '',
  PROXIO_BLOG_PLACEHOLDER_IMG_URL_2: '',
  PROXIO_BLOG_PLACEHOLDER_IMG_URL_3: '',
  PROXIO_BLOG_PLACEHOLDER_IMG_URL_4: '',
  PROXIO_POST_REDIRECT_ENABLE: false,
  PROXIO_POST_REDIRECT_URL: '',
  PROXIO_NEWSLETTER: false
}

export default CONFIG
