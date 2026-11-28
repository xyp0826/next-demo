import { renderHook, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { SWRConfig } from 'swr';

import { useMetrics } from '@/hooks/use-metrics';
import type { MetricSnapshot } from '@/types';

const fetchMock = jest.fn();

function createWrapper() {
  return function Wrapper({ children }: { children: ReactNode }) {
    return (
      <SWRConfig value={{ provider: () => new Map(), dedupingInterval: 0 }}>{children}</SWRConfig>
    );
  };
}

const snapshot: MetricSnapshot = {
  timestamp: '2026-11-21T08:00:00.000Z',
  activeUsers: 1234,
  requestsPerSecond: 567,
  errorRate: 0.42,
  p95Latency: 180,
};

describe('useMetrics', () => {
  beforeEach(() => {
    fetchMock.mockReset();
    global.fetch = fetchMock as unknown as typeof fetch;
    fetchMock.mockResolvedValue({ ok: true, json: async () => snapshot } as Response);
  });

  it('拉取实时指标快照', async () => {
    const { result } = renderHook(() => useMetrics(), { wrapper: createWrapper() });

    await waitFor(() => expect(result.current.data).toEqual(snapshot));

    expect(fetchMock).toHaveBeenCalledWith('/api/metrics');
  });
});
