import React from 'react';
import {
  History,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Wrench,
  Zap,
  ArrowRight,
  ChevronRight
} from 'lucide-react';

export default function RecentActivityFeed({ onViewAllLogs }) {
  const activities = [
    {
      time: '10:32',
      title: 'AI generated optimization recommendation',
      detail: 'Bundled Track + OHE + Signal jobs for Section B-C (14:00 - 16:00)',
      icon: Sparkles,
      iconBg: 'bg-emerald-100 text-[#0f4833]',
      tag: 'AI Engine'
    },
    {
      time: '10:25',
      title: 'Planner approved Block BLK-102',
      detail: 'Chief Controller signed off on Kazipet yard point testing block',
      icon: CheckCircle2,
      iconBg: 'bg-blue-100 text-blue-800',
      tag: 'Planner'
    },
    {
      time: '10:18',
      title: 'New Track Maintenance Request',
      detail: 'Ultrasonic rail testing flaw submitted for Section A-B (KM 142/6)',
      icon: Wrench,
      iconBg: 'bg-amber-100 text-amber-900',
      tag: 'Track Eng'
    },
    {
      time: '10:05',
      title: 'Conflict detected with Express 12723',
      detail: 'Headway calculation flagged 40 min track occupation overlap',
      icon: AlertTriangle,
      iconBg: 'bg-rose-100 text-rose-800',
      tag: 'Safety Conflict'
    },
    {
      time: '09:48',
      title: 'OHE inspection completed',
      detail: 'Section Moula Ali south catenary wire tension verified safe',
      icon: Zap,
      iconBg: 'bg-slate-100 text-slate-800',
      tag: 'Completed'
    }
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col h-full">
      {/* Header */}
      <div className="px-4 py-3 bg-[#0b2545] text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-white/10 flex items-center justify-center text-emerald-300">
            <History className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-extrabold tracking-tight uppercase">
              Recent System & Planner Activity
            </h3>
            <span className="text-[10px] text-slate-300 font-medium">
              Real-Time Audit Trail & Operational Events
            </span>
          </div>
        </div>

        <button
          onClick={onViewAllLogs}
          className="text-[11px] font-bold text-emerald-300 hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
        >
          <span>View Activity Logs</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Activity Timeline List */}
      <div className="p-4 flex-1 overflow-y-auto max-h-[340px] custom-scrollbar space-y-3">
        {activities.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="flex items-start gap-3 text-xs relative group">
              {/* Left Time Badge */}
              <div className="w-12 shrink-0 font-mono font-bold text-slate-500 text-[11px] pt-0.5">
                {item.time}
              </div>

              {/* Icon */}
              <div className={`p-1.5 rounded-lg shrink-0 ${item.iconBg}`}>
                <Icon className="w-3.5 h-3.5" />
              </div>

              {/* Content */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <h4 className="font-bold text-slate-900 group-hover:text-[#0f4833] transition-colors leading-tight">
                    {item.title}
                  </h4>
                  <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-slate-100 text-slate-600 border border-slate-200 shrink-0">
                    {item.tag}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                  {item.detail}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="p-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs">
        <span className="text-[10px] text-slate-500">
          Logged according to IR Operational Governance Guidelines
        </span>
        <button
          onClick={onViewAllLogs}
          className="text-[11px] font-bold text-[#0f4833] hover:underline flex items-center gap-0.5 cursor-pointer"
        >
          <span>Full Audit Log</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
