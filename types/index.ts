export type RangeKey = '7d' | '30d' | '90d';

export type ProductCategory = 'Electronics' | 'Furniture' | 'Accessories';

export type ProductStatus = 'active' | 'draft' | 'archived';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  stock: number;
  status: ProductStatus;
  updatedAt: string;
}

export interface RevenuePoint {
  label: string;
  revenue: number;
  orders: number;
}

export interface MetricSnapshot {
  timestamp: string;
  activeUsers: number;
  requestsPerSecond: number;
  errorRate: number;
  p95Latency: number;
}

export interface Stat {
  id: string;
  label: string;
  value: string;
  change: number;
  trend: 'up' | 'down';
}
