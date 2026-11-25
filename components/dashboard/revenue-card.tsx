'use client';

import { useMemo } from 'react';

import { EChart } from '@/components/charts/echart';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RangeSelect } from '@/components/ui/range-select';
import { buildRevenueOption } from '@/lib/chart-options';
import { RANGE_LABELS } from '@/lib/constants';
import { revenueByRange } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils';
import { useDashboardStore } from '@/stores/dashboard-store';

export function RevenueCard() {
  const range = useDashboardStore((state) => state.range);
  const setRange = useDashboardStore((state) => state.setRange);

  const points = revenueByRange[range];
  const total = points.reduce((sum, point) => sum + point.revenue, 0);
  const option = useMemo(() => buildRevenueOption(points), [points]);

  return (
    <Card className="xl:col-span-2">
      <CardHeader className="flex-row items-start justify-between gap-4">
        <div>
          <CardTitle>营收趋势</CardTitle>
          <CardDescription>
            {RANGE_LABELS[range]}累计 {formatCurrency(total)}，含订单量对比
          </CardDescription>
        </div>
        <RangeSelect value={range} onChange={setRange} />
      </CardHeader>

      <CardContent>
        <EChart option={option} height={320} ariaLabel="营收与订单量趋势图" />
      </CardContent>
    </Card>
  );
}
