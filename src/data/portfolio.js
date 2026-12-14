export const site = {
  name: '徐赫璘',
  englishName: 'XU HELIN',
  role: 'UI / 视觉设计师',
  location: '苏州',
  age: '33',
  phone: '18204622276',
  phoneHref: 'tel:18204622276',
  email: '617930369@qq.com',
  emailHref: 'mailto:617930369@qq.com',
  education: '天津财经大学 · 本科',
  years: '9',
  heroVideo: {
    // 后续有正式视频时，把 src 改成 mp4 地址即可；
    // 留空时会使用浏览器实时生成的科技感动态视频流作为背景。
    src: '/hero-bg.mp4',
  },
};

export const navItems = [
  { label: '首页', href: '#home' },
  { label: '个人经历', href: '#profile' },
  { label: '精选项目', href: '#projects' },
  { label: '个人优势', href: '#strengths' },
];

export const profile = {
  eyebrow: '01 / PROFILE',
  title: '个人经历',
  lead: '从需求分析、方案定义到设计规范与高还原度交付，我长期在复杂业务中完成清晰、克制且有科技质感的界面体验。',
  description:
    '9 年 UI / 视觉设计实战经验，主导过数据可视化大屏、移动端、B 端系统、官网及品牌物料等多类项目。熟悉产品、设计与研发协作流程，能够独立完成从用户调研、交互梳理、视觉定义到组件库搭建与落地跟进的全流程设计。',
  avatarNote: '可替换为个人照片',
  contacts: [
    { label: '电话', value: '18204622276', href: 'tel:18204622276' },
    { label: '邮箱', value: '617930369@qq.com', href: 'mailto:617930369@qq.com' },
    { label: '城市', value: '苏州' },
    { label: '意向', value: 'UI 设计师' },
  ],
  metrics: [
    { value: 9, suffix: '年+', label: '深耕设计行业' },
    { value: 3, suffix: '家', label: '互联网公司历练' },
    { value: 92, suffix: '%', label: '设计还原度' },
  ],
};

export const experiences = [
  {
    period: '2024.08 — 至今',
    company: '独立设计师',
    role: 'UI 设计师',
    points: [
      '独立承接政务、制造业等行业的数据可视化大屏与 B 端系统设计，覆盖需求沟通至交付验收全流程，按期验收率 100%',
      '搭建 Figma + Codex AI 提效工作流，方案初稿产出效率提升约 90%，缩短前期沟通与定稿周期',
    ],
  },
  {
    period: '2021.05 — 2024.07',
    company: '上海思亮信息技术股份有限公司',
    role: 'UI 设计师',
    points: [
      '主导政府、智慧停车等多业务线的数据可视化大屏、B 端系统、移动端产品与官网设计',
      '牵头搭建多产品线统一设计规范与可复用组件库，统一视觉与交互模式',
      '深度对接产品、开发、测试及客户方，跟进开发落地细节，保障设计高还原度交付',
      '基于用户反馈与业务数据迭代界面，并支持品牌物料与宣传海报设计',
    ],
  },
  {
    period: '2020.04 — 2021.05',
    company: '上海云联百川大数据科技有限公司',
    role: 'UI 设计师',
    points: [
      '负责 PC 端后台管理系统与移动端产品的界面设计，独立完成原型梳理、风格定义到界面输出',
      '基于系统功能需求与用户反馈，持续优化界面布局、交互细节与视觉呈现',
      '主导建立产品设计规范与基础组件库，规范设计流程，提升团队协作效率',
      '负责品牌形象、宣传海报与活动物料设计',
    ],
  },
  {
    period: '2017.06 — 2019.12',
    company: '上海飙翼网络科技发展有限公司',
    role: 'UI 设计师',
    points: [
      '负责公司主要 APP、网页与一站式多元解纷系统的 UI 设计，覆盖需求分析到上线全流程',
      '参与品牌 LOGO 与 VI 系统设计，保证品牌形象的一致性与辨识度',
      '制定并维护 APP、网页的图标、颜色、版式与交互规范',
      '持续进行用户调研和竞品分析，结合数据优化设计，并定期开展内部设计分享与培训',
      '负责推广产品官网、活动页及小程序的迭代，定期进行内部设计分享与培训，促进团队学习与成长',
    ],
  },
];

export const projects = [
{
    id: 'police',
    index: '01',
    title: '派出所警员能量水晶系统',
    category: '政企管理系统',
    meta: '状态监测 · 数据统计 · 预警',
    period: '2022.04 — 2022.06',
    description:
      '独立完成警员状态监测、数据统计与预警提示系统的界面设计，包括布局、视觉风格、图标体系、交互逻辑与动效设计。针对警务人员高频操作场景优化信息层级，并配合开发团队完成走查与验收。',
    metrics: [
      { label: '数据查看效率', value: '+35%' },
      { label: '设计还原度', value: '95%+' },
      { label: '用户满意度', value: '4.7/5' },
      { label: '交付状态', value: '高质量交付' },
    ],
    tags: ['政企系统', '数据监测', '组件体系', '体验优化'],
    visual: 'police',
  },

  {
    id: 'hydrant',
    index: '02',
    title: '消防栓管理平台',
    category: '数据可视化大屏',
    meta: '政企监管 · 2D/3D 地图',
    period: '2023.06 — 2023.08',
    description:
      '负责消防栓管理平台可视化大屏设计，针对消防监管场景完成用户与业务需求分析，明确 2D/3D 地图监测、设备状态预警、数据统计等核心功能。通过信息层级、色彩体系与图表设计，让关键告警信息更容易被快速识别。',
    metrics: [
      { label: '告警识别效率', value: '+40%' },
      { label: '设计还原度', value: '95%+' },
      { label: '交付状态', value: '按期上线' },
      { label: '客户验收', value: '通过' },
    ],
    tags: ['可视化大屏', '2D/3D 地图', '数据图表', '政企交付'],
    visual: 'hydrant',
  },
  {
    id: 'charge',
    index: '03',
    title: '立马订甲壳充',
    category: '新能源充电小程序',
    meta: '0 → 1 全流程设计',
    period: '2024.05 — 2024.07',
    description:
      '主导新能源车主充电小程序从 0 到 1 的 UI / 交互设计。通过用户访谈与问卷调研梳理核心痛点，确定充电桩查找、预约充电、在线支付等核心功能，并围绕“高效找桩 + 操作便捷”完成扁平化分层设计与统一动效体系。',
    metrics: [
      { label: '找桩下单路径', value: '-30%' },
      { label: '操作失误率', value: '-25%' },
      { label: '设计还原度', value: '95%+' },
      { label: '用户满意度', value: '4.6/5' },
    ],
    tags: ['用户访谈', '交互设计', '设计规范', '动效设计'],
    visual: 'charge',
  },


];

export const strengths = [
  {
    title: '资深设计经验',
    tag: '9 年实战',
    icon: 'layers',
    description:
      '主导过可视化大屏、移动端、B 端系统、官网与品牌物料等多类项目，具备从需求分析到落地交付的完整闭环能力。',
    points: ['数据可视化大屏', '移动端产品', 'B 端系统'],
    wide: true,
  },
  {
    title: '全栈设计能力',
    tag: '工具 + 3D + 动效',
    icon: 'palette',
    description:
      '熟练使用 Figma、Sketch、PS 等工具，具备较好的 3D 建模与动效制作能力，可独立完成高质量视觉输出。',
    points: ['Figma / Sketch / PS', '3D 建模', '交互动效'],
    wide: false,
  },
  {
    title: 'AI 辅助设计',
    tag: '高效迭代',
    icon: 'brain',
    description:
      '掌握 AI 设计工作流，可借助工具提升创意生成与方案迭代效率，快速响应多任务需求。',
    points: ['创意发散', '方案迭代', '效率提升'],
    wide: false,
  },
  {
    title: '数据与体系化思维',
    tag: '规范 + 组件库',
    icon: 'database',
    description:
      '擅长通过用户调研与数据分析优化界面，具备设计规范与组件库搭建经验，保障设计一致性与落地效率。',
    points: ['用户调研', '数据分析', '设计系统'],
    wide: false,
  },
  {
    title: '高效跨团队协作',
    tag: '高还原度交付',
    icon: 'users',
    description:
      '熟悉产品、开发工作流程，能主动对齐需求、跟进落地细节，保障设计方案高还原度交付。',
    points: ['需求对齐', '落地跟进', '验收走查'],
    wide: true,
  },
];
