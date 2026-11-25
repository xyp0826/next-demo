import type { ProductCategory, RangeKey } from '@/types';

export const RANGE_OPTIONS: ReadonlyArray<{ value: RangeKey; label: string }> = [
  { value: '7d', label: '近 7 天' },
  { value: '30d', label: '近 30 天' },
  { value: '90d', label: '近 90 天' },
];

export const RANGE_LABELS: Record<RangeKey, string> = {
  '7d': '近 7 天',
  '30d': '近 30 天',
  '90d': '近 90 天',
};

export const CATEGORY_OPTIONS: ReadonlyArray<{ value: ProductCategory | 'all'; label: string }> = [
  { value: 'all', label: '全部' },
  { value: 'Electronics', label: '电子产品' },
  { value: 'Furniture', label: '家具' },
  { value: 'Accessories', label: '配件' },
];

export const PRODUCT_STATUS_LABELS = {
  active: '在售',
  draft: '草稿',
  archived: '已归档',
} as const;
