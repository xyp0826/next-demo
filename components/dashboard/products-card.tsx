'use client';

import { useState } from 'react';

import { Badge, Button, message, Table, Tag, type TableColumn } from '@xiaoyuepeng/ui';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useProducts } from '@/hooks/use-products';
import { CATEGORY_OPTIONS, PRODUCT_STATUS_LABELS } from '@/lib/constants';
import { formatCurrency } from '@/lib/utils';
import type { Product, ProductStatus } from '@/types';

const statusColors: Record<ProductStatus, 'success' | 'warning' | 'default'> = {
  active: 'success',
  draft: 'warning',
  archived: 'default',
};

const columns: TableColumn<Product>[] = [
  {
    title: '商品',
    key: 'name',
    render: (_, record) => (
      <>
        <p className="font-medium text-slate-900">{record.name}</p>
        <p className="text-xs text-slate-400">
          {record.id} · {record.category}
        </p>
      </>
    ),
  },
  {
    title: '价格',
    dataIndex: 'price',
    align: 'right',
    render: (value) => (
      <span className="tabular-nums text-slate-700">{formatCurrency(value as number)}</span>
    ),
  },
  {
    title: '库存',
    dataIndex: 'stock',
    align: 'right',
    render: (value) => {
      const stock = value as number;
      return <span className="tabular-nums text-slate-700">{stock > 0 ? stock : '—'}</span>;
    },
  },
  {
    title: '状态',
    dataIndex: 'status',
    render: (value) => {
      const status = value as ProductStatus;
      return <Badge status={statusColors[status]} text={PRODUCT_STATUS_LABELS[status]} />;
    },
  },
];

export function ProductsCard() {
  const [category, setCategory] = useState<string>('all');
  const { data, isPending, isError, refetch, isFetching } = useProducts(category);

  return (
    <Card className="flex flex-col">
      <CardHeader className="flex-row items-start justify-between gap-3">
        <div>
          <CardTitle>商品列表</CardTitle>
          <CardDescription>React Query 缓存 · GET /api/products</CardDescription>
        </div>
        <Button
          variant="text"
          size="small"
          loading={isFetching}
          onClick={() => {
            void refetch();
            message.success('商品列表已刷新');
          }}
          aria-label="刷新商品列表"
        >
          刷新
        </Button>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-3">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="商品分类筛选">
          {CATEGORY_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setCategory(option.value)}
              aria-pressed={category === option.value}
              className="cursor-pointer"
            >
              <Tag color={category === option.value ? 'primary' : 'default'} bordered={false} round>
                {option.label}
              </Tag>
            </button>
          ))}
        </div>

        {isError ? (
          <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600">
            商品列表加载失败，请点击刷新重试。
          </p>
        ) : null}

        <Table<Product>
          columns={columns}
          dataSource={data ?? []}
          rowKey="id"
          loading={isPending}
          bordered
          size="middle"
          pagination={false}
          emptyText="该分类下暂无商品。"
        />

        <p className="text-xs text-slate-400">
          共 {data?.length ?? 0} 件商品 · {CATEGORY_OPTIONS.find((option) => option.value === category)?.label}
        </p>
      </CardContent>
    </Card>
  );
}
