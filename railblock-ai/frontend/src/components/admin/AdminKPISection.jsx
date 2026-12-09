import React from 'react';
import {
  Wrench,
  AlertOctagon,
  Layers,
  AlertTriangle,
  Percent,
  CheckCircle2,
  TrendingUp,
  Activity
} from 'lucide-react';

export default function AdminKPISection({ onKpiClick }) {
  const kpis = [
    {
      id: 'total-maint',
      label: 'TOTAL MAINTENANCE',
      value: '24',
      subtext: '+8% this week',
      subtextColor: 'text-emerald-700 font-semibold',
      icon: Wrench,
      accentColor: 'border-l-4 border-[#0f4833]',
      iconBg: 'bg-emerald-50 text-[#0f4833]'
    },
    {
      id: 'critical-req',
      label: 'CRITICAL REQUESTS',
      value: '08',
      subtext: 'Requires attention',
      subtextColor: 'text-rose-600 font-bold',
      icon: AlertOctagon,
      accentColor: 'border-l-4 border-rose-500',
      iconBg: 'bg-rose-50 text-rose-600'
    },
    {
      id: 'active-blocks',
      label: 'ACTIVE BLOCKS',
      value: '05',
      subtext: 'Currently scheduled',
      subtextColor: 'text-slate-600 font-medium',
      icon: Layers,
      accentColor: 'border-l-4 border-[#0b2545]',
      iconBg: 'bg-blue-50 text-[#0b2545]'
    },
    {
      id: 'train-conflicts',
      label: 'TRAIN CONFLICTS',
      value: '03',
      subtext: '1 critical overlap',
      subtextColor: 'text-amber-700 font-bold',
      icon: AlertTriangle,
      accentColor: 'border-l-4 border-amber-500',
      iconBg: 'bg-amber-50 text-amber-700'
    },
    {
      id: 'block-util',
      label: 'BLOCK UTILIZATION',
      value: '87.4%',
      subtext: '+5.2% efficiency',
      subtextColor: 'text-emerald-700 font-semibold',
      icon: Percent,
      accentColor: 'border-l-4 border-teal-600',
      iconBg: 'bg-teal-50 text-teal-700'
    },
    {
      id: 'asset-avail',
      label: 'ASSET AVAILABILITY',
      value: '94.8%',
      subtext: 'Operational state',
      subtextColor: 'text-emerald-700 font-semibold',
      icon: CheckCircle2,
      accentColor: 'border-l-4 border-emerald-600',
      iconBg: 'bg-emerald-50 text-emerald-700'
    }
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3">
      {kpis.map((kpi) => {
        const Icon = kpi.icon;
        return (
          <div
            key={kpi.id}
            onClick={() => onKpiClick && onKpiClick(kpi.id)}
            className={`bg-white rounded-xl p-3.5 border border-slate-200 shadow-2xs hover:shadow-sm transition-all cursor-pointer group ${kpi.accentColor}`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 truncate">
                {kpi.label}
              </span>
              <div className={`p-1.5 rounded-lg shrink-0 ${kpi.iconBg}`}>
                <Icon className="w-3.5 h-3.5" />
              </div>
            </div>

            <div className="flex items-baseline justify-between gap-1">
              <span className="text-xl sm:text-2xl font-black text-[#0b2545] tracking-tight group-hover:text-[#0f4833] transition-colors">
                {kpi.value}
              </span>
            </div>

            <div className={`text-[11px] mt-0.5 truncate ${kpi.subtextColor}`}>
              {kpi.subtext}
            </div>
          </div>
        );
      })}
    </div>
  );
}
