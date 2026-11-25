import {
  ArrowTrendingDownIcon,
  ArrowTrendingUpIcon,
  BanknotesIcon,
  CursorArrowRaysIcon,
  ShoppingCartIcon,
  UsersIcon,
} from '@heroicons/react/24/outline';
import { Card } from '@/components/ui/card';
import { stats } from '@/lib/mock-data';
import { cn, formatPercent } from '@/lib/utils';

const iconMap: Record<string, { Icon: typeof BanknotesIcon; tone: string }> = {
  revenue: { Icon: BanknotesIcon, tone: 'bg-brand-50 text-brand-600' },
  orders: { Icon: ShoppingCartIcon, tone: 'bg-emerald-50 text-emerald-600' },
  users: { Icon: UsersIcon, tone: 'bg-sky-50 text-sky-600' },
  conversion: { Icon: CursorArrowRaysIcon, tone: 'bg-amber-50 text-amber-600' },
};

export function StatGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const { Icon, tone } = iconMap[stat.id] ?? iconMap.revenue;
        const isUp = stat.trend === 'up';

        return (
          <Card key={stat.id} className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm text-slate-500">{stat.label}</p>
                <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
                  {stat.value}
                </p>
              </div>
              <span className={cn('flex h-9 w-9 items-center justify-center rounded-xl', tone)}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>

            <p
              className={cn(
                'mt-4 inline-flex items-center gap-1 text-xs font-medium',
                isUp ? 'text-emerald-600' : 'text-rose-600',
              )}
            >
              {isUp ? (
                <ArrowTrendingUpIcon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ArrowTrendingDownIcon className="h-4 w-4" aria-hidden="true" />
              )}
              {formatPercent(stat.change)}
              <span className="font-normal text-slate-400">较上周期</span>
            </p>
          </Card>
        );
      })}
    </div>
  );
}
