export interface ScenarioPick {
  brandSlug: string;
  planHighlight: string;
  reason: string;
}

export interface UseCaseScenario {
  id: string;
  title: string;
  subtitle: string;
  selectionTip: string;
  picks: ScenarioPick[];
}

export const USE_CASE_SCENARIOS: UseCaseScenario[] = [
  {
    id: 'student-budget',
    title: '学生党 / 预算有限',
    subtitle: '注重低门槛起步价、轻量年付或小额不限时备用，控制长期支出',
    selectionTip: '预算敏感用户建议优先看清“年付折算月价”与“流量是按月刷新还是全年总额”，首次入手可先用小档周期验证本地宽带表现。',
    picks: [
      { brandSlug: 'flyv', planHighlight: '8.25元 65GB/年（实付 ¥99/年）', reason: '年付标准轻量版折算月价低，65GB 为全年额度，适合偶尔查资料、浏览国际网站；若需按月使用也提供 ¥25/月 150GB 入门档。' },
      { brandSlug: 'twilight-network', planHighlight: '20元 120GB/月', reason: '常规月付起步清晰（¥20/月 120GB），并支持 ¥57/季 与 ¥109/年（70GB/年）轻量档，灵活度高。' },
      { brandSlug: 'breezenet', planHighlight: '100元 100GB（不限时）', reason: '微风·不限时 100GB 永不过期，适合寒暑假或论文季间歇使用；同时提供 ¥99/年（60GB/月）清风年付档。' },
      { brandSlug: 'flycat', planHighlight: '84元年付、50GB/月', reason: '飞猫·学生版标注 ¥84/年且每月自动刷新 50GB，面向低流量学生群体。' },
    ],
  },
  {
    id: 'daily-streaming',
    title: '日常使用 / 追剧',
    subtitle: '兼顾 100GB–300GB 月度流量、多设备兼容及流媒体与 AI 工具访问',
    selectionTip: '流媒体与 AI 解锁效果会随地区出口与平台风控波动，商家标注解锁能力后，仍建议先按月付测试目标平台（如 Netflix、Disney+、YouTube 4K）。',
    picks: [
      { brandSlug: 'wavenet', planHighlight: '30元 150GB/月', reason: '提供自研客户端降低配置门槛，入门 150GB/月起，进阶档 400GB/月适合日常办公与中等频率视频。' },
      { brandSlug: 'invisible', planHighlight: '24元 144GB/月', reason: '商家标注 IEPL 纯专线、1 倍流量与周期套餐不限设备，白银纪元 144GB/月与黄金序列 360GB/月适配主力日常。' },
      { brandSlug: 'lingdongyun', planHighlight: '20元 100GB/月', reason: '商家标注 IEPL 优化线路与 1.0 倍率计费，拂风 100GB/月与驭浪 300GB/月覆盖从轻度社交到海外影音需求。' },
    ],
  },
  {
    id: 'remote-dev',
    title: '远程办公 / 开发者',
    subtitle: '关注专线架构、多平台客户端适配与高频查文档/AI 工具稳定性',
    selectionTip: '远程办公与开发场景建议准备“1 家主力 + 1 家不限时备用”，避免单一线路波动影响会议或代码拉取；若需 Clash 等通用订阅，请注意高付费套餐审核要求。',
    picks: [
      { brandSlug: 'laddercloud', planHighlight: 'IEPL 专线，自研全平台客户端', reason: '商家主打 VLESS 与 IEPL 专线及全平台自研客户端，中阶 350GB/月面向 AI 工具与远程办公，并配有不限时买断包作备用。' },
      { brandSlug: 'firefly', planHighlight: 'IPLC 专线，原生 IP，不限设备', reason: '商家标注 IPLC 专线、VLESS 协议、原生 IP 与不限设备，Firefly Plus 300GB/月适配办公与 AI 工具场景。' },
      { brandSlug: 'worryfree', planHighlight: '支持主流客户端', reason: '据公开资料支持主流客户端并设有 Telegram 群组，具体在售套餐规格建议前往官网核对后再选型。' },
    ],
  },
  {
    id: 'gaming-heavy',
    title: '游戏加速 / 重度用户',
    subtitle: '面向高流量下载、多设备并行及对延迟敏感的专线架构需求',
    selectionTip: '重度大流量用户应重点对比每 100GB 的单价与计费倍率（优先确认 1x 倍率），游戏联机延迟受本地运营商路由影响较大，切勿未测试直接购买大额长周期。',
    picks: [
      { brandSlug: 'civetcat', planHighlight: '45元 300GB/月', reason: '商家标注 IPLC 专线与 1 倍流量，月付 Big（¥45/月 300GB）与季付档适合较高流量及多设备场景。' },
      { brandSlug: 'kuajie', planHighlight: '全专线链路，最高 1500GB/月', reason: '商家标注已升级全专线链路，凌云 700GB 与无界 1500GB 覆盖大流量重度需求，新人与续费均提供 8 折优惠码。' },
      { brandSlug: 'flashleap', planHighlight: '全 IPLC 专线，商家标注晚高峰不限速', reason: '商家标注全 IPLC 专线与 x1 倍率，瞬移 600GB/月与跃迁 1.0TB/月适合重度影音与高流量用户。' },
    ],
  },
];
