export type BillingFilterTag = 'monthly' | 'quarterly' | 'annual' | 'payg' | 'high_traffic';

export interface BrandPlan {
  name: string;
  priceText: string;
  trafficText: string;
  cycleText: string;
  note: string;
  /** 内部标记：若该套餐行本身存在数据冲突，则暂不在公开页面渲染 */
  isConflicted?: boolean;
}

export interface BrandCoupon {
  code: string;
  rule: string;
}

export interface BrandItem {
  rank: number;
  slug: string;
  name: string;
  englishName: string;
  isTopFive: boolean;
  /** 是否已上线独立评测页（9家暂未上线，页面不显示“待补充”等提示） */
  hasReviewPage: boolean;
  /** 公开展示的已确认价格口径；若总览与详情价格存在硬冲突则为 null，暂不展示 */
  publicPriceDisplay: string | null;
  /** 明确的付款周期与折算说明（如飞V 99元/年折合8.25元/月，65GB为全年额度） */
  publicBillingNote: string | null;
  /** 已确认的不限时支持状态；若总览与套餐表冲突则为 null，暂不展示 */
  publicPayAsYouGo: boolean | null;
  /** 设备限制说明（保留原始口径及一次性包例外） */
  deviceLimitNote: string;
  /** 通用订阅边界说明 */
  universalSubNote: string;
  coupons: BrandCoupon[];
  tgUrl: string | null;
  /** 基于原始资料整理的客观简介（区分商家宣传，不虚构实测） */
  summary: string;
  /** 品牌特点标签（仅基于原始资料） */
  features: string[];
  /** 已确认可用于公开展示的套餐列表 */
  plans: BrandPlan[];
  /** 用于全站筛选器的已确认套餐类型标签 */
  filterTags: BillingFilterTag[];
  /** 原始资料保留字段（仅供内部核验，不覆盖原文） */
  raw: {
    overviewPriceText: string;
    detailMinSubText: string;
    detailPayAsYouGoText: string;
    internalConflicts: string[];
  };
}
