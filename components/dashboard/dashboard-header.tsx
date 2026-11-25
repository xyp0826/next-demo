'use client';

import { ChartBarSquareIcon, MoonIcon, SunIcon } from '@heroicons/react/24/solid';
import { useEffect, useState } from 'react';

import { Avatar, Badge, Switch } from '@xiaoyuepeng/ui';

export function DashboardHeader() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.xyTheme = isDark ? 'dark' : '';
  }, [isDark]);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm">
            <ChartBarSquareIcon className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900">运营数据看板</p>
            <p className="text-xs text-slate-500">React · Next.js · Tailwind CSS · ECharts</p>
          </div>
        </div>

        <div className="hidden items-center gap-3 sm:flex">
          <Badge status="success" text="实时监控中" />
          <Badge status="processing" text="Next.js 15" />
          <Switch
            size="small"
            checked={isDark}
            onChange={setIsDark}
            checkedChildren={<MoonIcon className="h-3.5 w-3.5" aria-hidden="true" />}
            unCheckedChildren={<SunIcon className="h-3.5 w-3.5" aria-hidden="true" />}
            aria-label="切换组件库暗色模式"
          />
          <Avatar size="middle" alt="当前用户">管</Avatar>
        </div>
      </div>
    </header>
  );
}
