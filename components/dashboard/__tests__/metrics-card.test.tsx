import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { MetricsCard } from '@/components/dashboard/metrics-card';
import { useMetrics } from '@/hooks/use-metrics';
import type { MetricSnapshot } from '@/types';

jest.mock('@/hooks/use-metrics', () => ({ useMetrics: jest.fn() }));
jest.mock('@xiaoyuepeng/ui', () => {
  const actual = jest.requireActual('@xiaoyuepeng/ui');
  return { ...actual, message: { success: jest.fn() } };
});

const mockedUseMetrics = jest.mocked(useMetrics);
const mockedMessage = jest.requireMock('@xiaoyuepeng/ui').message as { success: jest.Mock };

const snapshot: MetricSnapshot = {
  timestamp: '2026-11-21T08:00:00.000Z',
  activeUsers: 1234,
  requestsPerSecond: 567,
  errorRate: 0.42,
  p95Latency: 180,
};

function mockMetrics(overrides: Record<string, unknown> = {}) {
  mockedUseMetrics.mockReturnValue({
    data: snapshot,
    error: undefined,
    isLoading: false,
    isValidating: false,
    mutate: jest.fn(),
    ...overrides,
  } as unknown as ReturnType<typeof useMetrics>);
}

describe('MetricsCard', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('渲染指标数值', () => {
    mockMetrics();
    render(<MetricsCard />);

    expect(screen.getByText('1,234')).toBeInTheDocument();
    expect(screen.getByText('567')).toBeInTheDocument();
    expect(screen.getByText('0.42%')).toBeInTheDocument();
    expect(screen.getByText('180 ms')).toBeInTheDocument();
  });

  it('点击刷新时触发 mutate 并提示成功', async () => {
    const mutate = jest.fn();
    mockMetrics({ mutate });
    const user = userEvent.setup();

    render(<MetricsCard />);
    await user.click(screen.getByRole('button', { name: '立即刷新实时指标' }));

    expect(mutate).toHaveBeenCalledTimes(1);
    expect(mockedMessage.success).toHaveBeenCalledWith('实时指标已刷新');
  });

  it('请求失败时展示错误提示', () => {
    mockMetrics({ data: undefined, error: new Error('boom') });
    render(<MetricsCard />);

    expect(screen.getByRole('alert')).toHaveTextContent('实时指标加载失败');
  });

  it('首次加载时展示骨架屏', () => {
    mockMetrics({ data: undefined, isLoading: true });
    const { container } = render(<MetricsCard />);

    expect(container.querySelectorAll('[aria-hidden="true"].animate-pulse')).toHaveLength(4);
  });
});
