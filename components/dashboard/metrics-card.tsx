'use client';

import {
  BoltIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  SignalIcon,
  UsersIcon,
} from '@heroicons/react/24/outline';

import { Button, message } from '@xiaoyuepeng/ui';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useMetrics } from '@/hooks/use-metrics';
import { cn, formatDateTime } from '@/lib/utils';

export function MetricsCard() {
  const { data, error, isLoading, isValidating, mutate } = useMetrics();

  const rows = data
    ? [
        {
          label: '活跃用户',
          value: data.activeUsers.toLocaleString('en-US'),
          Icon: UsersIcon,
          tone: 'bg-brand-50 text-brand-600',
        },
        {
          label: '请求 / 秒',
          value: `${data.requestsPerSecond}`,
          Icon: BoltIcon,
          tone: 'bg-emerald-50 text-emerald-600',
        },
        {
          label: '错误率',
          value: `${data.errorRate.toFixed(2)}%`,
          Icon: ExclamationTriangleIcon,
          tone: 'bg-amber-50 text-amber-600',
        },
        {
          label: 'P95 延迟',
          value: `${data.p95Latency} ms`,
          Icon: ClockIcon,
          tone: 'bg-sky-50 text-sky-600',
        },
      ]
    : [];

  return (
    <Card className="flex flex-col">
      <CardHeader className="flex-row items-start justify-between gap-4">
        <div>
          <CardTitle>实时指标</CardTitle>
          <CardDescription>SWR 每 5 秒轮询 /api/metrics</CardDescription>
        </div>
        <Button
          variant="text"
          size="small"
          loading={isValidating}
          onClick={() => {
            void mutate();
            message.success('实时指标已刷新');
          }}
          aria-label="立即刷新实时指标"
        >
          刷新
        </Button>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col justify-between gap-4">
        {error ? (
          <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600">
            实时指标加载失败，请稍后重试。
          </p>
        ) : null}

        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
          {rows.map(({ label, value, Icon, tone }) => (
            <li key={label} className="flex items-center gap-3">
              <span className={cn('flex h-9 w-9 items-center justify-center rounded-lg', tone)}>
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="flex-1 text-sm text-slate-500">{label}</span>
              <span className="text-sm font-semibold tabular-nums text-slate-900">{value}</span>
            </li>
          ))}

          {!data && isLoading
            ? Array.from({ length: 4 }, (_, index) => (
                <li key={index} className="flex animate-pulse items-center gap-3" aria-hidden="true">
                  <span className="h-9 w-9 rounded-lg bg-slate-100" />
                  <span className="h-3 flex-1 rounded bg-slate-100" />
                  <span className="h-3 w-12 rounded bg-slate-100" />
                </li>
              ))
            : null}
        </ul>

        <div className="flex items-center justify-between text-xs text-slate-400">
          <span className="inline-flex items-center gap-1">
            <SignalIcon className="h-3.5 w-3.5" aria-hidden="true" />
            自动刷新
          </span>
          <span className="tabular-nums">
            {data ? formatDateTime(data.timestamp) : '等待数据…'}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
