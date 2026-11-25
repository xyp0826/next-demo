'use client';

import useSWR from 'swr';

import { fetcher } from '@/lib/fetcher';
import type { MetricSnapshot } from '@/types';

export function useMetrics() {
  return useSWR<MetricSnapshot>('/api/metrics', fetcher, {
    refreshInterval: 5_000,
    keepPreviousData: true,
  });
}
