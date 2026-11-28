import { BRANDS_PART_1 } from './brands-part1';
import { BRANDS_PART_2 } from './brands-part2';
import type { BrandItem } from './brands-types';

export type { BrandItem, BrandPlan, BrandCoupon, BillingFilterTag } from './brands-types';

export const BRANDS: BrandItem[] = [...BRANDS_PART_1, ...BRANDS_PART_2].sort((a, b) => a.rank - b.rank);

export const TOP_FIVE_BRANDS: BrandItem[] = BRANDS.filter((b) => b.isTopFive);

export const REVIEWED_BRANDS: BrandItem[] = BRANDS.filter((b) => b.hasReviewPage);

export function getBrandBySlug(slug: string): BrandItem | undefined {
  return BRANDS.find((b) => b.slug === slug);
}

export function getPayAsYouGoBrands(): BrandItem[] {
  return BRANDS.filter((b) => b.publicPayAsYouGo === true && b.plans.some((p) => p.cycleText.includes('不限时') || p.cycleText.includes('一次性')));
}
