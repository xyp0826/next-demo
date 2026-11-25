import { NextResponse } from 'next/server';

import type { MetricSnapshot } from '@/types';

export const dynamic = 'force-dynamic';

function randomBetween(min: number, max: number) {
  return Math.round(min + Math.random() * (max - min));
}

export async function GET() {
  const snapshot: MetricSnapshot = {
    timestamp: new Date().toISOString(),
    activeUsers: randomBetween(1_800, 2_600),
    requestsPerSecond: randomBetween(320, 780),
    errorRate: Number((Math.random() * 0.8).toFixed(2)),
    p95Latency: randomBetween(120, 260),
  };

  return NextResponse.json(snapshot);
}
