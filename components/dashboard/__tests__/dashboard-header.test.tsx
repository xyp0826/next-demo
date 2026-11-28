import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { DashboardHeader } from '@/components/dashboard/dashboard-header';

describe('DashboardHeader', () => {
  beforeEach(() => {
    document.documentElement.dataset.xyTheme = '';
  });

  it('展示标题、状态徽章与用户头像', () => {
    render(<DashboardHeader />);

    expect(screen.getByText('运营数据看板')).toBeInTheDocument();
    expect(screen.getByText('实时监控中')).toBeInTheDocument();
    expect(screen.getByText('Next.js 15')).toBeInTheDocument();
    expect(screen.getByText('管')).toBeInTheDocument();
  });

  it('切换开关时同步组件库暗色主题属性', async () => {
    const user = userEvent.setup();
    render(<DashboardHeader />);

    const toggle = screen.getByRole('switch', { name: '切换组件库暗色模式' });
    expect(toggle).toHaveAttribute('aria-checked', 'false');

    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-checked', 'true');
    expect(document.documentElement.dataset.xyTheme).toBe('dark');

    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-checked', 'false');
    expect(document.documentElement.dataset.xyTheme).toBe('');
  });
});
