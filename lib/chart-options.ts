import type { EChartsOption } from 'echarts';

import type { RevenuePoint } from '@/types';

const FONT_FAMILY =
  'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "PingFang SC", sans-serif';

export function buildRevenueOption(points: RevenuePoint[]): EChartsOption {
  return {
    textStyle: { fontFamily: FONT_FAMILY },
    animationDuration: 500,
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(15, 23, 42, 0.92)',
      borderWidth: 0,
      padding: [8, 12],
      textStyle: { color: '#f8fafc', fontSize: 12 },
      axisPointer: { type: 'line', lineStyle: { color: '#cbd5e1', type: 'dashed' } },
      valueFormatter: (value) =>
        typeof value === 'number' ? value.toLocaleString('en-US') : String(value),
    },
    legend: {
      data: ['营收', '订单量'],
      top: 0,
      right: 0,
      icon: 'circle',
      itemWidth: 8,
      itemHeight: 8,
      textStyle: { color: '#475569', fontSize: 12 },
    },
    grid: { top: 44, right: 8, bottom: 0, left: 0, containLabel: true },
    xAxis: {
      type: 'category',
      boundaryGap: true,
      data: points.map((point) => point.label),
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisTick: { show: false },
      axisLabel: { color: '#94a3b8', fontSize: 11 },
    },
    yAxis: [
      {
        type: 'value',
        name: '营收',
        nameTextStyle: { color: '#cbd5e1', fontSize: 11 },
        axisLabel: {
          color: '#94a3b8',
          fontSize: 11,
          formatter: (value: number) => `$${Math.round(value / 1000)}k`,
        },
        splitLine: { lineStyle: { color: '#e2e8f0', type: 'dashed' } },
      },
      {
        type: 'value',
        name: '订单',
        nameTextStyle: { color: '#cbd5e1', fontSize: 11 },
        axisLabel: { color: '#94a3b8', fontSize: 11 },
        splitLine: { show: false },
      },
    ],
    series: [
      {
        name: '营收',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        showSymbol: false,
        data: points.map((point) => point.revenue),
        lineStyle: { width: 2.5, color: '#6366f1' },
        itemStyle: { color: '#6366f1' },
        emphasis: { focus: 'series' },
        areaStyle: {
          color: {
            type: 'linear' as const,
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(99, 102, 241, 0.28)' },
              { offset: 1, color: 'rgba(99, 102, 241, 0)' },
            ],
          },
        },
      },
      {
        name: '订单量',
        type: 'bar',
        yAxisIndex: 1,
        barWidth: '32%',
        data: points.map((point) => point.orders),
        itemStyle: { color: '#c7d2fe', borderRadius: [4, 4, 0, 0] },
        emphasis: { itemStyle: { color: '#a5b4fc' } },
      },
    ],
  };
}
