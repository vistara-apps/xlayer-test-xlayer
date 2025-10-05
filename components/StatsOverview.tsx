'use client';

import { TrendingUp, DollarSign, Activity, Users } from 'lucide-react';
import { formatCurrency, formatNumber } from '@/lib/utils';

const stats = [
  {
    label: 'Total Value Locked',
    value: '$12,450,000',
    change: '+12.5%',
    icon: DollarSign,
    trend: 'up',
  },
  {
    label: '24h Volume',
    value: '$3,850,000',
    change: '+8.2%',
    icon: Activity,
    trend: 'up',
  },
  {
    label: 'Active Pools',
    value: '24',
    change: '+3',
    icon: TrendingUp,
    trend: 'up',
  },
  {
    label: 'Total Users',
    value: '8,542',
    change: '+156',
    icon: Users,
    trend: 'up',
  },
];

export function StatsOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.label} className="stat-card">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-accent/10 rounded-lg">
                <Icon className="w-5 h-5 text-accent" />
              </div>
              <span className={`text-xs font-semibold px-2 py-1 rounded ${
                stat.trend === 'up' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
              }`}>
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-fg mb-1">{stat.value}</p>
            <p className="text-sm text-muted">{stat.label}</p>
          </div>
        );
      })}
    </div>
  );
}
