import type { Product, RangeKey, RevenuePoint, Stat } from '@/types';

const END_DATE = new Date('2026-11-21T00:00:00Z');

function seededNoise(seed: number) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

function formatDay(daysAgo: number) {
  const date = new Date(END_DATE);
  date.setUTCDate(date.getUTCDate() - daysAgo);
  return `${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(date.getUTCDate()).padStart(2, '0')}`;
}

function buildSeries(totalDays: number, points: number, base: number, growth: number): RevenuePoint[] {
  return Array.from({ length: points }, (_, index) => {
    const ratio = points === 1 ? 1 : index / (points - 1);
    const daysAgo = Math.round((1 - ratio) * totalDays);
    const noise = seededNoise(index + totalDays * 3.7);
    const revenue = Math.round(base * (1 + growth * ratio) * (0.88 + noise * 0.24));

    return {
      label: formatDay(daysAgo),
      revenue,
      orders: Math.round(revenue / 38),
    };
  });
}

export const revenueByRange: Record<RangeKey, RevenuePoint[]> = {
  '7d': buildSeries(7, 7, 12_400, 0.18),
  '30d': buildSeries(30, 10, 11_200, 0.32),
  '90d': buildSeries(90, 12, 10_100, 0.55),
};

export const stats: Stat[] = [
  { id: 'revenue', label: '总收入', value: '$284,120', change: 12.4, trend: 'up' },
  { id: 'orders', label: '订单数', value: '6,482', change: 8.2, trend: 'up' },
  { id: 'users', label: '活跃用户', value: '28,940', change: 5.7, trend: 'up' },
  { id: 'conversion', label: '转化率', value: '3.84%', change: -0.6, trend: 'down' },
];

export const products: Product[] = [
  {
    id: 'PRD-1042',
    name: 'Aero 无线降噪耳机',
    category: 'Electronics',
    price: 249,
    stock: 128,
    status: 'active',
    updatedAt: '2026-11-20T09:24:00.000Z',
  },
  {
    id: 'PRD-1043',
    name: 'Lumen 智能台灯',
    category: 'Electronics',
    price: 89,
    stock: 64,
    status: 'active',
    updatedAt: '2026-11-19T15:02:00.000Z',
  },
  {
    id: 'PRD-1044',
    name: 'Nordic 橡木书桌',
    category: 'Furniture',
    price: 520,
    stock: 12,
    status: 'active',
    updatedAt: '2026-11-18T11:48:00.000Z',
  },
  {
    id: 'PRD-1045',
    name: 'Halo 人体工学椅',
    category: 'Furniture',
    price: 680,
    stock: 7,
    status: 'draft',
    updatedAt: '2026-11-17T08:31:00.000Z',
  },
  {
    id: 'PRD-1046',
    name: 'Pulse 磁吸充电底座',
    category: 'Accessories',
    price: 39,
    stock: 240,
    status: 'active',
    updatedAt: '2026-11-20T18:15:00.000Z',
  },
  {
    id: 'PRD-1047',
    name: 'Canvas 双肩背包',
    category: 'Accessories',
    price: 119,
    stock: 0,
    status: 'archived',
    updatedAt: '2026-11-15T13:07:00.000Z',
  },
  {
    id: 'PRD-1048',
    name: 'Echo 便携音箱',
    category: 'Electronics',
    price: 159,
    stock: 45,
    status: 'active',
    updatedAt: '2026-11-16T16:42:00.000Z',
  },
  {
    id: 'PRD-1049',
    name: 'Terra 边几',
    category: 'Furniture',
    price: 210,
    stock: 26,
    status: 'draft',
    updatedAt: '2026-11-14T10:26:00.000Z',
  },
];
