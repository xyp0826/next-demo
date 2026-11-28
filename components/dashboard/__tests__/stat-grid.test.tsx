import { render, screen } from '@testing-library/react';

import { StatGrid } from '@/components/dashboard/stat-grid';
import { stats } from '@/lib/mock-data';

describe('StatGrid', () => {
  it('渲染全部指标卡片与环比变化', () => {
    render(<StatGrid />);

    stats.forEach((stat) => {
      expect(screen.getByText(stat.label)).toBeInTheDocument();
      expect(screen.getByText(stat.value)).toBeInTheDocument();
    });

    expect(screen.getByText('+12.4%')).toBeInTheDocument();
    expect(screen.getByText('-0.6%')).toBeInTheDocument();
    expect(screen.getAllByText('较上周期')).toHaveLength(stats.length);
  });
});
