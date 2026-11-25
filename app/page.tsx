import { ArchitectureCard } from '@/components/dashboard/architecture-card';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';
import { MetricsCard } from '@/components/dashboard/metrics-card';
import { ProductsCard } from '@/components/dashboard/products-card';
import { RevenueCard } from '@/components/dashboard/revenue-card';
import { StatGrid } from '@/components/dashboard/stat-grid';

export default function DashboardPage() {
  return (
    <div className="min-h-screen">
      <DashboardHeader />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <section aria-labelledby="overview-heading">
          <h2 id="overview-heading" className="text-lg font-semibold text-slate-900">
            今日概览
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            图表范围可切换，实时指标每 5 秒自动刷新。
          </p>
        </section>

        <StatGrid />

        <div className="grid gap-6 xl:grid-cols-3">
          <RevenueCard />
          <MetricsCard />
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <ProductsCard />
          <ArchitectureCard />
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 text-xs text-slate-500 sm:px-6 lg:px-8">
          Stack: Next.js App Router · Tailwind CSS · Headless UI · Heroicons · ECharts · Mermaid ·
          Zustand · React Query · SWR · Storybook · Jest
        </div>
      </footer>
    </div>
  );
}
