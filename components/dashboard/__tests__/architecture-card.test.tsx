import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { ArchitectureCard } from '@/components/dashboard/architecture-card';
import { useDashboardStore } from '@/stores/dashboard-store';

jest.mock('@/components/charts/mermaid-diagram', () => ({
  MermaidDiagram: ({ ariaLabel }: { ariaLabel?: string }) => (
    <div role="img" aria-label={ariaLabel} />
  ),
}));

describe('ArchitectureCard', () => {
  beforeEach(() => {
    useDashboardStore.getState().reset();
  });

  it('默认不展示弹窗', () => {
    render(<ArchitectureCard />);

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Next.js 数据看板系统架构图' })).toBeInTheDocument();
  });

  it('点击按钮打开数据流弹窗并可关闭', async () => {
    const user = userEvent.setup();
    render(<ArchitectureCard />);

    await user.click(screen.getByRole('button', { name: '查看数据流' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('数据流时序')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '关闭' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
