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
