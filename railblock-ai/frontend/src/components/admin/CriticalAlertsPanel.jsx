import React, { useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  Clock,
  ChevronRight,
  ArrowRight,
  ShieldAlert,
  Train,
  Wrench,
  Zap,
  Filter,
  CheckCircle2
} from 'lucide-react';

export default function CriticalAlertsPanel({ onOpenAllAlerts, onSelectAlert }) {
  const [alerts, setAlerts] = useState([
    {
      id: 'ALT-101',
      type: 'critical',
      title: 'Track Defect',
      location: 'Section A-B (KM 142/6)',
      priority: 'Critical Priority (Score 95/100)',
      timeAgo: '5 min ago',
      dept: 'Track Eng',
      detail: 'Ultrasonic flaw detector reported longitudinal fracture risk. Speed restriction recommended to 30 km/h.',
      icon: AlertOctagon,
      actionRequired: 'Emergency Block Scheduling'
    },
    {
      id: 'ALT-102',
      type: 'warning',
      title: 'Train Conflict',
      location: 'Express 12723 @ Section A-B',
      priority: 'High Priority (14:30 Window)',
      timeAgo: '12 min ago',
      dept: 'Operations',
      detail: 'Telangana Express headway directly intersects with proposed Track Maintenance duration.',
      icon: Train,
      actionRequired: 'Reroute / Reschedule Loop'
    },
    {
      id: 'ALT-103',
      type: 'pending',
      title: 'OHE Maintenance',
      location: 'Section B-C (KM 28.2)',
      priority: 'Pending Planner Approval',
      timeAgo: '24 min ago',
      dept: 'Traction / OHE',
      detail: 'Catenary wire tension inspection requested. AI recommends bundling with 14:00 window.',
      icon: Zap,
      actionRequired: 'Multi-Job Bundling'
    }
  ]);

  const [filter, setFilter] = useState('all');

  const filteredAlerts = alerts.filter((a) => {
    if (filter === 'critical') return a.type === 'critical';
    if (filter === 'warning') return a.type === 'warning';
    return true;
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col h-full">
      {/* Panel Header */}
      <div className="px-4 py-3 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
          <h3 className="text-xs sm:text-sm font-extrabold tracking-tight uppercase">
            Critical Alerts
          </h3>
          <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40">
            03 Active
          </span>
        </div>

        <button
          onClick={onOpenAllAlerts}
          className="text-[11px] font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 transition-colors cursor-pointer"
        >
          <span>View All Alerts</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Alert Feed Items */}
      <div className="p-3 divide-y divide-slate-100 flex-1 overflow-y-auto max-h-[380px] custom-scrollbar space-y-2">
        {filteredAlerts.map((alert) => {
          const isCritical = alert.type === 'critical';
          const isWarning = alert.type === 'warning';

          return (
            <div
              key={alert.id}
              onClick={() => onSelectAlert && onSelectAlert(alert)}
              className={`p-3 rounded-xl border transition-all cursor-pointer group hover:shadow-sm ${
                isCritical
                  ? 'bg-rose-50/50 border-rose-200 hover:bg-rose-50 hover:border-rose-300'
                  : isWarning
                  ? 'bg-amber-50/50 border-amber-200 hover:bg-amber-50 hover:border-amber-300'
                  : 'bg-blue-50/40 border-blue-200 hover:bg-blue-50 hover:border-blue-300'
              }`}
            >
              {/* Top Row: Title + Time */}
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`p-1.5 rounded-lg shrink-0 ${
                      isCritical
                        ? 'bg-rose-600 text-white'
                        : isWarning
                        ? 'bg-amber-500 text-slate-900'
                        : 'bg-blue-600 text-white'
                    }`}
                  >
                    {isCritical ? (
                      <AlertOctagon className="w-3.5 h-3.5" />
                    ) : isWarning ? (
                      <Train className="w-3.5 h-3.5" />
                    ) : (
                      <Zap className="w-3.5 h-3.5" />
                    )}
                  </span>
                  <div className="truncate">
                    <span className="text-xs font-black text-slate-900 block leading-tight truncate">
                      {isCritical ? '🔴 ' : isWarning ? '🟠 ' : '🟡 '}
                      {alert.title}
                    </span>
                    <span className="text-[11px] font-bold text-slate-600 truncate block">
                      {alert.location}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[10px] font-medium text-slate-500 shrink-0">
                  <Clock className="w-3 h-3 text-slate-400" />
                  <span>{alert.timeAgo}</span>
                </div>
              </div>

              {/* Priority and Department pills */}
              <div className="flex flex-wrap items-center gap-1.5 mb-2 text-[10px]">
                <span
                  className={`px-2 py-0.5 rounded font-extrabold ${
                    isCritical
                      ? 'bg-rose-200/80 text-rose-900'
                      : isWarning
                      ? 'bg-amber-200/80 text-amber-900'
                      : 'bg-blue-200/80 text-blue-900'
                  }`}
                >
                  {alert.priority}
                </span>
                <span className="px-1.5 py-0.5 rounded bg-slate-200 text-slate-700 font-semibold">
                  {alert.dept}
                </span>
              </div>

              {/* Detail snippet */}
              <p className="text-[11px] text-slate-600 leading-relaxed line-clamp-2">
                {alert.detail}
              </p>

              {/* Action link */}
              <div className="mt-2 pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px]">
                <span className="text-slate-500 font-medium">
                  Next Step: <strong className="text-slate-800">{alert.actionRequired}</strong>
                </span>
                <span className="font-bold text-[#0f4833] group-hover:underline flex items-center gap-0.5">
                  Inspect <ChevronRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer quick link */}
      <div className="p-3 bg-slate-50 border-t border-slate-200 text-center">
        <button
          onClick={onOpenAllAlerts}
          className="w-full py-1.5 px-3 rounded-lg text-xs font-bold text-[#0b2545] hover:bg-slate-200 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <span>View All Operational Alerts</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#0f4833]" />
        </button>
      </div>
    </div>
  );
}
