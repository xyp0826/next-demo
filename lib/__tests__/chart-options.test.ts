import { buildRevenueOption } from '@/lib/chart-options';
import { revenueByRange } from '@/lib/mock-data';

describe('buildRevenueOption', () => {
  it('maps every revenue point to the chart series', () => {
    const option = buildRevenueOption(revenueByRange['7d']);
    const series = option.series as Array<{ name: string; data?: unknown[] }>;
    const xAxis = option.xAxis as { data?: string[] };

    expect(series).toHaveLength(2);
    expect(series[0]?.name).toBe('营收');
    expect(series[0]?.data).toHaveLength(7);
    expect(series[1]?.data).toHaveLength(7);
    expect(xAxis.data).toHaveLength(7);
  });
});
