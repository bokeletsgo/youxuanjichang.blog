import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../data/site';
import { REVIEWED_BRANDS } from '../data/brands';

export function GET(context: APIContext) {
  const coreItems = [
    {
      title: '优选机场｜稳定高速机场推荐、高性价比机场排行榜',
      link: '/',
      description: '30家机场公开套餐对比、前五名深度横评、月付/年付/不限时筛选、选购方法论与跑路预警总览。',
      pubDate: new Date(SITE.lastUpdated),
    },
    {
      title: '稳定机场选购指南：如何判断一家机场是否真正稳妥？',
      link: '/guides/stable-airports/',
      description: '从晚高峰抗压架构、公开社群透明度、7天自测方法到1+1主备容灾的稳定性选购框架。',
      pubDate: new Date(SITE.lastUpdated),
    },
    {
      title: '高速机场选购与线路分析：影响晚高峰速度的 5 个真实因素',
      link: '/guides/high-speed-airports/',
      description: '拆解三网入口匹配、IEPL/IPLC专线、带宽超售比与协议开销对真实速度的影响。',
      pubDate: new Date(SITE.lastUpdated),
    },
    {
      title: '高性价比机场套餐对比：每 100GB 真实单价与隐性成本算账',
      link: '/guides/high-value-airports/',
      description: '基于已确认入门月付套餐核算每 100GB 原价单价、优惠码规则与计费口径差异。',
      pubDate: new Date(SITE.lastUpdated),
    },
    {
      title: '大流量机场套餐对比：500GB 至 2TB 重度与团队方案单价横评',
      link: '/guides/high-traffic-airports/',
      description: '对比 20 家已确认 500GB 至 2TB/月高流量档位的每 100GB 单价与选购避坑。',
      pubDate: new Date(SITE.lastUpdated),
    },
    {
      title: '新手机场选购与多设备限制完全指南',
      link: '/guides/beginner-and-devices/',
      description: '零基础 4 步首购路线图、官方客户端门槛与全部 30 家设备数例外条款梳理。',
      pubDate: new Date(SITE.lastUpdated),
    },
    {
      title: '2025–2026 机场跑路名单与高风险预警追踪',
      link: '/warnings/runaway-list/',
      description: '汇总 2025 年、2026 年及 10 月最新标记的已确认跑路与高跑路预警机场名单。',
      pubDate: new Date(SITE.lastUpdated),
    },
    {
      title: '便宜实用梯子选购指南：低预算怎么选才不踩坑',
      link: '/guides/cheap-airports/',
      description: '拆解低价梯子常见定价口径，用真实算例对比 15–20 元月付与百元内年付方案。',
      pubDate: new Date(SITE.lastUpdated),
    },
    {
      title: '不限时按量付费机场整理：长期备用与低频用户的省心方案',
      link: '/guides/pay-as-you-go/',
      description: '汇总提供一次性不限时流量包的实用机场名单、单 GB 成本与设备限制例外。',
      pubDate: new Date(SITE.lastUpdated),
    },
    {
      title: '科学上网机场是什么？零基础入门知识与核心概念详解｜优选机场知识库',
      link: '/knowledge/what-is-airport/',
      description: '零基础讲清什么是机场、节点、订阅链接、客户端与智能分流等基础概念。',
      pubDate: new Date(SITE.lastUpdated),
    },
    {
      title: '机场和 VPN 有什么区别？原理、速度、价格对比与新手选择建议｜优选机场知识库',
      link: '/knowledge/airport-vs-vpn/',
      description: '从协议、智能分流、线路架构与计费门槛六维对比机场与传统 VPN。',
      pubDate: new Date(SITE.lastUpdated),
    },
    {
      title: '什么是机场节点？常见节点类型、倍率标识与地区选择方法｜优选机场知识库',
      link: '/knowledge/what-is-airport-node/',
      description: '读懂直连/中转/专线节点与倍率标签，按用途选择合适地区节点。',
      pubDate: new Date(SITE.lastUpdated),
    },
    {
      title: '从购买机场到成功连接的完整使用教程：新手 5 步上手导航｜优选机场知识库',
      link: '/tutorials/airport-beginner-workflow/',
      description: '串联选购、各平台客户端教程、规则分流验证与排错的完整新手流程导航。',
      pubDate: new Date(SITE.lastUpdated),
    },
    {
      title: 'Shadowrocket（小火箭）使用教程：iOS 订阅导入、分流规则与排错指南｜优选机场知识库',
      link: '/tutorials/shadowrocket-guide/',
      description: 'Shadowrocket 安全下载红线、通用订阅导入、全局路由模式与 AI 分流设置。',
      pubDate: new Date(SITE.lastUpdated),
    },
    {
      title: 'VLESS 与 Reality 协议原理解析：去冗余加密、抗探测与客户端适配｜优选机场知识库',
      link: '/knowledge/vless-reality-guide/',
      description: '解析 VLESS 与 Reality 的技术演进、与 SS/Trojan 差异及客户端兼容。',
      pubDate: new Date(SITE.lastUpdated),
    },
    {
      title: 'Hysteria 2 协议原理解析：QUIC加速机制与运营商UDP限速应对｜优选机场知识库',
      link: '/knowledge/hysteria2-udp-guide/',
      description: '解析 Hysteria 2 基于 QUIC/UDP 的弱网加速原理与宽带 UDP QoS 限速应对。',
      pubDate: new Date(SITE.lastUpdated),
    },
    {
      title: 'ChatGPT 无法访问与地区风控排查指南：错误码、IP纯净度与分流配置｜优选机场知识库',
      link: '/knowledge/chatgpt-access-guide/',
      description: 'ChatGPT 地区不可用、人机验证循环与独立 AI 策略组完整分流配置。',
      pubDate: new Date(SITE.lastUpdated),
    },
    {
      title: 'Claude 无法访问、地区限制与风控排查指南：网络隔离与分流要点｜优选机场知识库',
      link: '/knowledge/claude-access-guide/',
      description: 'Anthropic 地区限制、共享 IP 风控成因及 Claude 固定节点与终端 TUN 隔离方案。',
      pubDate: new Date(SITE.lastUpdated),
    },
    {
      title: 'Google Gemini 无法使用与地区限制排查指南：IP识别、分流与IPv6处理｜优选机场知识库',
      link: '/knowledge/gemini-access-guide/',
      description: '排查 Google 地理位置库偏移、Gemini 完整关联域名与本地 IPv6 泄漏。',
      pubDate: new Date(SITE.lastUpdated),
    },
    {
      title: 'DNS泄漏是什么？检测方法、常见成因与Mihomo彻底修复指南｜优选机场知识库',
      link: '/knowledge/dns-leak-test-and-fix/',
      description: '详解 DNS 泄漏检测步骤、浏览器 DoH 与 IPv6 冲突排查及 Mihomo 防泄漏修复方案。',
      pubDate: new Date(SITE.lastUpdated),
    },
    {
      title: 'Mihomo / Clash Fake-IP 工作原理详解：DNS流程与fake-ip-filter避坑指南｜优选机场知识库',
      link: '/knowledge/fake-ip-explained/',
      description: '四步还原 Fake-IP 虚拟 IP 映射原理、ping 198.18 原因及 fake-ip-filter 实用清单。',
      pubDate: new Date(SITE.lastUpdated),
    },
    {
      title: '代理客户端 TUN 虚拟网卡模式详解：与系统代理的区别及排错指南｜优选机场知识库',
      link: '/knowledge/tun-mode-guide/',
      description: '对比系统代理与 TUN 模式，详解 stack 选择、dns-hijack 与局域网/WSL2 排错。',
      pubDate: new Date(SITE.lastUpdated),
    },
    {
      title: 'Clash Verge Rev 使用教程：安装、订阅导入与Mihomo内核配置指南｜优选机场知识库',
      link: '/tutorials/clash-verge-rev-guide/',
      description: '从 GitHub 官方安装、订阅导入、Mihomo 内核到订阅覆写分流规则的完整桌面端教程。',
      pubDate: new Date(SITE.lastUpdated),
    },
    {
      title: 'Mihomo（Clash Meta）核心配置教程：YAML结构、策略组与Rule-Providers实战｜优选机场知识库',
      link: '/tutorials/mihomo-config-guide/',
      description: '详解 Mihomo 五大配置区块、AI 专用策略组、MRS 规则集与规则匹配黄金法则。',
      pubDate: new Date(SITE.lastUpdated),
    },
    {
      title: 'DNS污染与Mihomo分流原理解析：为什么节点正常却打不开网页或AI服务？｜优选机场知识库',
      link: '/knowledge/dns-pollution-and-mihomo-guide/',
      description: '解析 DNS 污染、Mihomo（Clash Meta）Fake-IP 与 Redir-Host 差异、TUN 模式与 ChatGPT/Claude/Gemini 报错排查。',
      pubDate: new Date(SITE.lastUpdated),
    },
    {
      title: 'IPLC / IEPL 专线与 BGP 中转有什么区别？机场线路原理解析',
      link: '/knowledge/iepl-iplc-bgp-guide/',
      description: '通俗解析直连、BGP 中转、IPLC 与 IEPL 专线的工作原理、带宽成本与落地 IP 关系。',
      pubDate: new Date(SITE.lastUpdated),
    },
    {
      title: '机场官方自研客户端 vs 通用订阅客户端：区别与选择指南',
      link: '/tutorials/official-clients-overview/',
      description: '解释官方客户端一键登录模式与高付费通用订阅审核边界。',
      pubDate: new Date(SITE.lastUpdated),
    },
  ];

  const brandItems = REVIEWED_BRANDS.slice(0, 10).map((b) => ({
    title: `${b.name}（${b.englishName}）套餐价格、优惠码与选购整理`,
    link: `/airports/${b.slug}/`,
    description: b.summary,
    pubDate: new Date(SITE.lastUpdated),
  }));

  return rss({
    title: `${SITE.name} - ${SITE.tagline}`,
    description: '优选机场独立中文博客：稳定高速高性价比机场推荐、线路协议知识、官方客户端教程与跑路预警。',
    site: context.site ?? SITE.url,
    items: [...coreItems, ...brandItems],
    customData: '<language>zh-cn</language>',
  });
}
