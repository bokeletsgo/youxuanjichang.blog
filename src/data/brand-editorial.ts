/**
 * 21 家已上线独立评测页的专属事实分析笔记
 * 严格依据原始公开资料提炼，不编造测速、使用经历或未证实优势，不改写原始商业数据。
 */
export interface BrandEditorialProfile {
  planAnalysis: string;
  audienceFit: string;
  cautionNotes: string[];
  homeAnchor: {
    text: string;
    contextPrefix: string;
    contextSuffix: string;
  };
  relatedGuide: {
    href: string;
    label: string;
  };
}

export const BRAND_EDITORIAL: Record<string, BrandEditorialProfile> = {
  flyv: {
    planAnalysis: '飞V 的套餐结构覆盖四个清晰层级：百元以内的年付轻量版（¥99/年、65GB/年）、¥25–¥190/月的四档常规月付（150GB 至 1.8TB）、¥189–¥799 的三档一次性不限时流量包，以及面向跨境直播/外贸的 ¥680/年 原生 IP 独享专线。',
    audienceFit: '适合预算敏感且仅偶尔查资料的轻量年付用户，或需要 150GB–1.8TB 月度流量梯度及一次性备用流量包的个人与工作室。',
    cautionNotes: [
      '8.25 元为年付标准轻量版 ¥99/年 的折算月价，需一次支付全年费用，且 65GB 为全年总流量而非每月刷新。',
      '若每月有稳定影音、网课或远程办公流量需求，建议直接评估 ¥25/月 150GB 入门方案，而非轻量年包。',
      '优惠码 fly20（8 折）具体适用档位及各套餐流量重置日，下单前请以官网结算页为准。',
    ],
    homeAnchor: {
      text: '高性价比机场推荐',
      contextPrefix: '如需横向对比其他百元内年付小包或入门月付档，可前往首页的',
      contextSuffix: '按周期筛选。',
    },
    relatedGuide: { href: '/guides/billing-cycles/', label: '月付、季付、年付与不限时套餐对比指南' },
  },
  'twilight-network': {
    planAnalysis: '暮光加速采用较为规整的“月付/季付周期 + 三档不限时包 + 年付轻量 + 独享定制”结构。基础版 ¥20/月（120GB）起，季付 ¥57/季具备自然折让，最高至尊版达 1.5TB/月；另有 ¥109/年（70GB/年）低频备用档。',
    audienceFit: '适合偏好 Shadowsocks 协议、希望在月付/季付间灵活切换的日常用户，以及需要 150GB–800GB 不限时备用流量的人群。',
    cautionNotes: [
      '年付轻量版 ¥109/年 标注为 70GB/年（全年总额度），适合低频备用，不适合高频视频用户。',
      '商家标注全节点 1x 计费、不限设备与流媒体/AI 支持，实际可用性建议先用 ¥20 月付基础版在本地宽带验证。',
      '优惠码 mm88（8 折）的适用范围与重置周期请以结算页显示为准。',
    ],
    homeAnchor: {
      text: '稳定机场推荐',
      contextPrefix: '如果你想把暮光加速与同价位 20 元档专线方案并排对照，可以查阅首页的',
      contextSuffix: '列表。',
    },
    relatedGuide: { href: '/knowledge/proxy-protocols-guide/', label: 'Shadowsocks、VLESS 与 Trojan 协议对比' },
  },
  flycat: {
    planAnalysis: '飞猫云同时提供周期月/季付（¥25/月 150GB 至 ¥150/月 1TB）、面向低流量人群的 ¥84/年 学生版（标注每月自动刷新 50GB）以及 ¥550/¥680 两档大额一次性流量包。',
    audienceFit: '学生版适合预算有限、每月 50GB 足够日常查资料的用户；星耀/星环档（150GB–300GB）则覆盖常规主力与多协议需求。',
    cautionNotes: [
      '学生版 ¥84/年 需一次支付全年费用，建议先确认自身能接受年付周期风险后再入手。',
      '飞猫不限时套餐起步为 ¥550（500GB）与 ¥680（1TB），一次性投入较高，轻量备用用户建议对比百元档不限时小包。',
      '商家标注支持 SS/Trojan/VLESS 协议，但通用订阅仍受“高付费套餐+邀请码审核”边界限制。',
    ],
    homeAnchor: {
      text: '机场套餐对比',
      contextPrefix: '若想对比不同品牌的年付学生档与月付起步价，欢迎回到首页的',
      contextSuffix: '按条件筛选。',
    },
    relatedGuide: { href: '/guides/use-cases/', label: '学生党与日常追剧使用场景指南' },
  },
  breezenet: {
    planAnalysis: '微风网络在 25 元档起步给出了 200GB/月（乘风），同时提供季付/半年付/年付完整周期梯度，以及 ¥99/年 清风档（每月自动重置 60GB）和 ¥100 起步的三档永不过期不限时流量包（100GB/270GB/570GB）。',
    audienceFit: '适合看重入门月付大流量（200GB 起）的日常用户，或希望以 ¥100 低门槛购入 100GB 永不过期流量包作应急备用的用户。',
    cautionNotes: [
      '清风档 ¥99/年 标注按购买日算起每月自动重置 60GB，而微风不限时 ¥100 为 100GB 用完为止，两者适合不同消耗频率。',
      '商家介绍涵盖 IPLC/IEPL 专线与 BGP 优化中转，具体各节点路由表现建议先用月付或 ¥100 不限时小包实测。',
      '下单前可复制优惠码 weifeng90（9 折）并在结算页确认是否适用于目标档位。',
    ],
    homeAnchor: {
      text: '高性价比机场推荐',
      contextPrefix: '想查看更多提供 ¥100 级别不限时包或 200GB 起步月付的方案，可参考首页的',
      contextSuffix: '。',
    },
    relatedGuide: { href: '/guides/pay-as-you-go/', label: '不限时按量付费流量包汇总专题' },
  },
  dalaoyun: {
    planAnalysis: '大佬云已确认的公开套餐包含 ¥96/年 活动包（60GB/月）、¥19.99–¥73/月 四档月付（100GB 至 600GB/月）以及 ¥268（200GB）/ ¥498（500GB）两档一次性不限时流量包，并配有公开 Telegram 交流群。',
    audienceFit: '适合希望配合限时 7 折优惠码（dly888）低成本试水月付，或看重公开 TG 社群沟通渠道的用户。',
    cautionNotes: [
      '原始公开资料特别备注：专线、VLESS、解锁与售后均为商家说法，且历史记录包含零速和解锁失败情况，务必优先用月付档验证。',
      '财云·福利版（¥19.99/月 100GB）具体重置日以官网为准，初云及以上档位标注每 30 天重置流量。',
      '在未通过短周期实测确认本地宽带稳定性前，不建议直接购买年付或大额不限时包。',
    ],
    homeAnchor: {
      text: '机场推荐',
      contextPrefix: '在比较 20 元以内月付档位与防坑要点时，也可结合首页的',
      contextSuffix: '总览做横向权衡。',
    },
    relatedGuide: { href: '/knowledge/how-to-avoid-runaway-airports/', label: '如何识别异常信号与主备容灾策略' },
  },
  wavenet: {
    planAnalysis: '浪网月付从 ¥30/月（150GB/月）覆盖至 ¥200/月（2TB/月），另设 ¥119/年（80GB/月）年付标准档、三档一次性流量包及 ¥640/月 独立 IP 定制线路，并配套自研客户端降低新手配置门槛。',
    audienceFit: '适合不想折腾第三方客户端、偏好自研客户端一键登录的日常追剧用户，以及有 2TB 大流量或独立 IP 跨境业务需求的进阶用户。',
    cautionNotes: [
      '设备限制存在明确例外：周期订阅不限设备，但一次性小流量包（¥239/180GB）标注限 1 台设备，标准流量包（¥569/450GB）标注适配 2 台设备。',
      '优惠码 lw888（6 折，限时）折扣力度较大，建议在官网结算页核实有效期及适用套餐范围。',
      '入门月付原价为 ¥30/月，相对高于 20 元档入门机场，更适合结合限时折扣或先核实本地体验后再续费。',
    ],
    homeAnchor: {
      text: '高速机场推荐',
      contextPrefix: '若希望对比其他支持自研客户端或 VLESS 专线架构的品牌，可查阅首页的',
      contextSuffix: '。',
    },
    relatedGuide: { href: '/tutorials/official-clients-overview/', label: '官方自研客户端 vs 通用订阅指南' },
  },
  invisible: {
    planAnalysis: '隐形人月付梯度从白银纪元 ¥24/月（144GB/月）延伸至钻石穹顶 ¥185/月（1600GB/月），同时提供 ¥109/年（80GB/年）年付备用档及三档一次性不限时流量包，并设有 Telegram 群组。',
    audienceFit: '适合日常学习办公及中高频视频用户（白银 144GB / 黄金 360GB），或需要 750GB–1600GB 高流量档位的多设备用户。',
    cautionNotes: [
      '设备数条款需重点留意：周期套餐不限设备，但三档一次性流量包在资料中分别明确标注限 1 台、2 台、3 台设备。',
      '星耀风暴年付档（¥109/年）流量为 80GB/年 全年总额，仅适合低频备用。',
      '服务商资料提及运营年限与企业级 IEPL 纯专线均为商家表述，建议先通过月付档实测本地运营商晚高峰表现。',
    ],
    homeAnchor: {
      text: '稳定机场推荐',
      contextPrefix: '如需与同档位 24–25 元月付专线方案进行参数对照，可查看首页的',
      contextSuffix: '。',
    },
    relatedGuide: { href: '/knowledge/traffic-billing-and-reset/', label: '流量倍率、重置周期与设备限制避坑指南' },
  },
  lingdongyun: {
    planAnalysis: '灵动云的周期梯度非常完整，拂风（¥20/月 100GB）至凌霄（¥180/月 1.5TB）全线支持月/季/半年/年付；另配有 ¥99/年 穿云档（每 30 天自动刷新 70GB）、三档不限时流量包及私人定制节点。',
    audienceFit: '适合希望先用 ¥20/月 100GB 起步、后续按实际消耗平滑升级至 300GB–1.5TB 的日常影音与 AI 工具用户。',
    cautionNotes: [
      '官方资料标注采用 IEPL 优化线路与 SS 协议、全节点 1.0 倍率，且提供公开 TG 群组便于关注节点公告。',
      '穿云年付档 ¥99/年 虽标注每 30 天刷新 70GB，但仍需一次性支付年费，建议先月付验证再决定是否转年付。',
      '至尊私人定制（¥680/月）标注需 2–3 个工作日交付，下单前请先与客服确认带宽与公网 IP 规格。',
    ],
    homeAnchor: {
      text: '机场排行榜',
      contextPrefix: '如果想把灵动云与前十名内的其他 20 元档品牌集中对比，可以返回首页',
      contextSuffix: '查看筛选结果。',
    },
    relatedGuide: { href: '/knowledge/iepl-iplc-bgp-guide/', label: 'IEPL、IPLC 专线与 BGP 中转原理解析' },
  },
  laddercloud: {
    planAnalysis: '梯子云周期套餐从 ¥25/月（125GB/月）覆盖至 ¥190/月（1.6TB/月），支持月/季/半年/年及两年/三年多周期，同时提供 ¥89/年 年度保活档（60GB/年）与 ¥169 起步的三档永不限时买断包。',
    audienceFit: '适合远程办公与开发者群体（主打 VLESS、IEPL 与自研全平台客户端），以及需要不限时买断包做阶段性补充流量的用户。',
    cautionNotes: [
      '优惠码按周期分档：2hy80（年付以上 8 折）与 2hy85（年付以下 85 折）均标注限时，且虽然提供两年/三年档，但出于资金风险控制，仍不建议未充分验证就购入多年付。',
      '天梯随行年度保活方案（¥89/年）为 60GB/年 全年总额，仅作低频保活使用。',
      '如需在 Clash 等第三方客户端使用通用订阅，需满足高付费套餐与邀请码审核要求。',
    ],
    homeAnchor: {
      text: '稳定机场推荐',
      contextPrefix: '若你正在为远程办公筛选更多专线方案，可前往首页的',
      contextSuffix: '进一步对比。',
    },
    relatedGuide: { href: '/tutorials/windows-mac-client-guide/', label: 'Windows 与 macOS 官方客户端配置教程' },
  },
  firefly: {
    planAnalysis: '萤火虫（Firefly）套餐简洁直观：¥96/年 年付版（60GB/月，折合 ¥8/月）、¥25–¥150/月 四档月付（150GB 至 1000GB/月）以及 ¥100 一次性 100GB 不限时流量包。',
    audienceFit: '适合追求清晰套餐梯度的日常办公与 AI 工具用户（Lite 150GB / Plus 300GB），或需要 ¥100 轻量不限时备用的用户。',
    cautionNotes: [
      '资料显示 Firefly 为 2026 年新开服务，虽然商家标注 IPLC、VLESS、原生 IP 与不限设备，新站更建议先用月付 Lite（¥25）或 ¥100 不限时包小额验证。',
      '年付版 ¥96/年 需一次支付全年费用，请结合自身风险承受能力选择。',
      '下单前可测试优惠码 firefly（8 折）在结算页的生效规则。',
    ],
    homeAnchor: {
      text: '高速机场推荐',
      contextPrefix: '如需对比其他同样主打 IPLC 与 VLESS 架构的选项，可浏览首页的',
      contextSuffix: '。',
    },
    relatedGuide: { href: '/guides/pay-as-you-go/', label: '不限时流量包机场整理' },
  },
  civetcat: {
    planAnalysis: '灵猫网络专注纯周期订阅（不提供不限时流量包），分为月付 Small/Big（¥25 / ¥45）、季付 Small/Big（¥65 / ¥125）以及三档年付（¥85 / ¥195 / ¥295），结构偏向轻中度与多设备日常。',
    audienceFit: '适合月流量需求在 150GB–300GB 左右、偏好先月付或季付验证的日常及游戏/多设备用户。',
    cautionNotes: [
      '原始套餐表所有档位均标注“流量重置口径未说明”，下单前务必在官网结算页确认季付/年付的流量是按月重置还是按整个周期计算。',
      '灵猫网络不支持一次性不限时流量包，若需要长期备用线路请参考支持按量付费的品牌。',
      '作为 2026 年开始运营的品牌，建议优先选择 ¥25 月付 Small 档试跑晚高峰表现。',
    ],
    homeAnchor: {
      text: '机场套餐对比',
      contextPrefix: '如果你想对比更多明确标注按月重置或支持不限时包的品牌，可前往首页',
      contextSuffix: '筛选。',
    },
    relatedGuide: { href: '/knowledge/traffic-billing-and-reset/', label: '流量重置周期与计费口径避坑指南' },
  },
  kuajie: {
    planAnalysis: '跨界云提供轻云（120GB）、跃云（300GB）、凌云（700GB）与无界（1500GB）四档周期订阅，全线均设月付、季付（约 9 折）、年付（约 8 折），不设不限时流量包，并提供公开 TG 群组。',
    audienceFit: '适合有 300GB–1500GB 中高流量需求、且看重续费也能享受长期折扣（新人 kuajie 8 折 / 续费 kuajie80 8 折）的重度用户。',
    cautionNotes: [
      '原始套餐表各档流量均标注“重置口径未说明”，购买季付或年付前请务必在官网确认是否每 30 天刷新。',
      '无不限时流量包，低频备用用户可考虑其他支持一次性包的品牌。',
      '跨界云为 2026 年新开业服务，建议先以轻云 ¥20/月 配合新人 8 折码实测后再决定是否续季付。',
    ],
    homeAnchor: {
      text: '高速机场推荐',
      contextPrefix: '如需对比更多 700GB–1.5TB 级别大流量专线档位，可查阅首页的',
      contextSuffix: '。',
    },
    relatedGuide: { href: '/guides/use-cases/', label: '游戏加速与重度大流量场景选型' },
  },
  flashleap: {
    planAnalysis: '闪跃套餐体系完整，涵盖两档年付（¥96/年 60GB/月、¥180/年 120GB/月）、四档多周期订阅（¥24/月 150GB 至 ¥134/月 1.0TB/月，支持月/季/半年/年付）以及两档不限时流量包（¥150 100GB、¥288 300GB）。',
    audienceFit: '适合需要 150GB–1.0TB 流量梯度、关注 IPLC 专线与流媒体/AI 解锁（商家标注）的中重度用户，以及需要 300GB 不限时备用的用户。',
    cautionNotes: [
      '全 IPLC 专线、x1 倍率、晚高峰不限速及原生 IP 解锁均为商家公开标注，不同地区宽带体验建议先以 ¥24 闪动月付验证。',
      '优惠码 shanyue（8 折）是否适用于年付版或不限时包，请在结算页确认。',
    ],
    homeAnchor: {
      text: '稳定机场推荐',
      contextPrefix: '想把闪跃与其他 24–25 元档 IPLC 专线服务做参数对比，可查看首页的',
      contextSuffix: '。',
    },
    relatedGuide: { href: '/knowledge/iepl-iplc-bgp-guide/', label: 'IEPL 与 IPLC 专线线路原理解析' },
  },
  globalcloud: {
    planAnalysis: '全球云周期月付从 ¥20/月（120GB/月）覆盖至 ¥180/月（1500GB/月），另配 ¥99/年 轻量版（59GB）、三档不限时包（¥100 100GB 起）与 ¥680/月 独享私人专线，并设有公开 Telegram 群组。',
    audienceFit: '适合希望在 20 元起步价兼顾大流量上限（最高 1500GB/月）与 ¥100 轻量不限时备用的用户。',
    cautionNotes: [
      '轻量版 ¥99/年（59GB）在原始资料中注明“重置方式未说明”，下单前请向官网或 TG 群确认是每月 59GB 还是全年 59GB。',
      '商家主打 IPLC/IEPL、VLESS 与 70+ 节点，建议先通过 ¥20 月付入门方案配合优惠码 qq88（8 折）实测验证。',
    ],
    homeAnchor: {
      text: '机场推荐',
      contextPrefix: '如需在 20 元起步价区间对比更多带 TG 群组的方案，可前往首页的',
      contextSuffix: '列表。',
    },
    relatedGuide: { href: '/guides/cheap-airports/', label: '便宜实用梯子选购指南' },
  },
  shenxing: {
    planAnalysis: '神行加速月付从 ¥19.88/月（100GB/月）覆盖至 ¥68.88/月（666GB/月），全线支持月/季/半年/年付；另设 ¥96/年 特惠版（60GB/月）与 ¥99（100GB）/ ¥298（333GB）两档不限时流量包。',
    audienceFit: '适合预算控制在 20 元以内、需要高流量单价优势（最高 666GB 仅 ¥68.88/月）或 ¥99 不限时小包备用的用户。',
    cautionNotes: [
      '优惠码 sx0077（7 折）在资料中明确注明：神行-年付特惠版（¥96/年）不参与 7 折优惠。',
      '神行加速主打自研客户端，资料明确标注“第三方客户端需联系客服”，且通用订阅需高付费套餐审核。',
      '提供公开 Telegram 群组，入手前可先观察近期维护公告与用户反馈。',
    ],
    homeAnchor: {
      text: '高性价比机场推荐',
      contextPrefix: '想查看更多 20 元以下月付起步或 ¥99 级别不限时方案，可查阅首页的',
      contextSuffix: '。',
    },
    relatedGuide: { href: '/tutorials/official-clients-overview/', label: '官方自研客户端与第三方客户端边界说明' },
  },
  jiliancloud: {
    planAnalysis: '极连云已确认公开的套餐包含 ¥96/年 轻量体验（60GB/月）、¥30.50–¥120.50/月 中高阶月付（200GB 至 1000GB/月）以及 ¥399 一次性 1000GB 不限时套餐，支持支付宝与 USDT 支付。',
    audienceFit: '适合需要大容量不限时流量包（¥399/1000GB 折合单价较低）或 200GB–1000GB 中高流量月付的用户。',
    cautionNotes: [
      '入门月付档位现价及重置规则请以服务商官网结算页为准。',
      '¥399 不限时 1000GB 一次性投入相对百元小包更高，建议先通过短周期档位验证稳定性后再考虑大额流量包。',
      '支持优惠码 JLY11（8 折），具体适用套餐请在结算页核对。',
    ],
    homeAnchor: {
      text: '机场套餐对比',
      contextPrefix: '如需横向比较各家 500GB–1000GB 大容量不限时包的单价，可回到首页',
      contextSuffix: '查看。',
    },
    relatedGuide: { href: '/guides/pay-as-you-go/', label: '不限时按量付费流量包整理' },
  },
  guangnian: {
    planAnalysis: '光年梯采用纯月付周期体系（不提供不限时流量包），从入门版 ¥18/月（110GB/月）线性梯度延伸至至尊版 ¥130/月（900GB/月），另设 ¥680/月 独享私人专线。',
    audienceFit: '适合不想研究复杂优惠码或年付套路、偏好直接按月付费（¥18 起步）的轻中度至重度用户。',
    cautionNotes: [
      '当前资料显示光年梯暂无公开优惠码，且暂无 Telegram 群组，价格透明但缺少社群前置参考。',
      '不支持不限时流量包；商家标注全 IPLC 专线与 x1 倍率，建议直接以 ¥18 入门版单月验证本地线路。',
    ],
    homeAnchor: {
      text: '优选机场',
      contextPrefix: '如果你想把无优惠码的 ¥18 裸价月付与其他带折扣的 20 元档放在一起算账，可前往',
      contextSuffix: '首页对比。',
    },
    relatedGuide: { href: '/guides/cheap-airports/', label: '便宜实用梯子选购指南' },
  },
  yuzhou: {
    planAnalysis: '宇宙云产品线覆盖极广：两档年付小包（¥96/年 60GB/月、¥188/年 100GB/月）、四档月/季/半年/年付（¥25/月 160GB 至 ¥200/月 1.5TB/月，每 30 天刷新）、两档不限时包（¥110 120GB / ¥220 240GB）以及 ¥600 一次性家宽定制套餐。',
    audienceFit: '适合有长期续费计划（新老用户均有专属分层优惠码）或有家宽原生 IP 定制需求的用户。',
    cautionNotes: [
      '优惠码区分严格：YUZHOU553（新用户 8 折）；yuzhouyun（老用户 95 折，限星云年付及行星、恒星不限时）；yuzhou（老用户 9 折，限行星、恒星、星系、寰宇），结账时请按身份与套餐选用。',
      '家宽定制套餐标注价格随配置灵活调整，下单前需先咨询客服确认规格。',
    ],
    homeAnchor: {
      text: '机场排行榜',
      contextPrefix: '若想对比更多提供不限时流量包与多周期梯度的品牌，可前往首页',
      contextSuffix: '进行筛选。',
    },
    relatedGuide: { href: '/guides/billing-cycles/', label: '月付、季付、年付与不限时对比指南' },
  },
  '2mao': {
    planAnalysis: '二猫云以 ¥20/月 白猫套餐（130GB/月）起步，覆盖至 ¥160/月 黑猫版（850GB/月），均支持月/季/半年/年付；另设 ¥96/年 年付小包（每 30 天刷新 60GB）、¥100/¥199 不限时包与 ¥700 美国家宽定制。',
    audienceFit: '适合偏好专线月付试错、看重公开 Telegram 交流群及美国家宽原生 IP 扩展选项的用户。',
    cautionNotes: [
      '二猫云定位新开业专线型月付机场，建议先以 ¥20 白猫月付配合优惠码 ermao888（85 折）测试晚高峰表现。',
      '美国家宽定制为一次性 500GB 且支持 8 折重置流量，属高客单价需求，请先与客服核实 IP 归属与用途限制。',
    ],
    homeAnchor: {
      text: '机场推荐',
      contextPrefix: '如果你想在 20 元月付区间继续筛选其他带 TG 社群的备选，可查阅首页的',
      contextSuffix: '。',
    },
    relatedGuide: { href: '/tutorials/troubleshooting-connection/', label: '连接超时与流媒体/AI 解锁排查指南' },
  },
  '1fly': {
    planAnalysis: '一翻云月付轻享版 ¥20/月（150GB/月）起，最高极致版 ¥95/月（1.2TB/月，大流量单价表现突出）；此外推出 ¥48/季 限时季付折扣、¥98/年 60GB/月 年付小包以及 ¥100–¥400 三档不限时包。',
    audienceFit: '适合预算敏感、希望用低成本季付（¥48/季）或高流量月付（600GB ¥55/月、1.2TB ¥95/月）控制单位流量成本的用户。',
    cautionNotes: [
      '限时季付折扣（¥48/季）较常规季付 ¥55 优惠，但首次接触仍建议先以 ¥20 单月确认本地线路可用性。',
      '资料显示暂无公开 Telegram 群组，日常维护与工单响应建议先通过官网渠道评估。',
      '支持优惠码 1FLYYUN（9 折），具体是否可叠加限时季付以官网结算页为准。',
    ],
    homeAnchor: {
      text: '高性价比机场推荐',
      contextPrefix: '如需对比更多 150GB 起步且支持 ¥100 不限时包的平价方案，可返回首页的',
      contextSuffix: '。',
    },
    relatedGuide: { href: '/guides/cheap-airports/', label: '便宜实用梯子选购指南' },
  },
  sujie: {
    planAnalysis: '速界专门设置了 ¥15/月（50GB/月）单月试用档与 ¥90/年 限时年付（70GB/月，支持 10 元重置）；常规档从极速版 ¥25/月（130GB/月）覆盖至跃迁版 ¥200/月（1.0TB/月），不支持不限时流量包。',
    audienceFit: '适合想用 ¥15 极低门槛先测试本地 IEPL 线路表现的新手，或流量需求在 130GB–550GB 的周期订阅用户。',
    cautionNotes: [
      '单月试用 15 元档在资料中明确注明“暂不参加优惠活动”，且速界当前暂无公开优惠码与 Telegram 群组。',
      '不支持一次性不限时流量包；极速版与限时年付均支持当月用完后付费重置流量。',
      '建议先购买 ¥15 单月试用验证客户端兼容性与晚高峰速度，再决定是否升级常规周期档。',
    ],
    homeAnchor: {
      text: '优选机场',
      contextPrefix: '若想同时对比其他提供 15 元左右单月体验或支持优惠码的品牌，请前往',
      contextSuffix: '首页总览。',
    },
    relatedGuide: { href: '/tutorials/android-ios-client-guide/', label: 'Android 与 iOS 手机端官方客户端教程' },
  },
};
