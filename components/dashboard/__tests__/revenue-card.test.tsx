import { render, screen } from '@testing-library/react';

import { RevenueCard } from '@/components/dashboard/revenue-card';
import { revenueByRange } from '@/lib/mock-data';
import { useDashboardStore } from '@/stores/dashboard-store';

jest.mock('@/components/charts/echart', () => ({
  EChart: ({ ariaLabel }: { ariaLabel?: string }) => <div role="img" aria-label={ariaLabel} />,
}));

describe('RevenueCard', () => {
  beforeEach(() => {
    useDashboardStore.getState().reset();
  });

  it('展示当前范围的标题与累计营收', () => {
    render(<RevenueCard />);

    expect(screen.getByText('营收趋势')).toBeInTheDocument();
    expect(screen.getByText(/近 7 天累计/)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: '营收与订单量趋势图' })).toBeInTheDocument();
    expect(revenueByRange['7d'].length).toBeGreaterThan(0);
  });
});
