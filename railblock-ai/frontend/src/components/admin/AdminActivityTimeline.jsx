import React from 'react';
import {
  History,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Send,
  Edit3,
  FileCheck2,
  Zap,
  Radio,
  Wrench,
  ShieldCheck
} from 'lucide-react';

export default function AdminActivityTimeline({ activities = [] }) {
  const defaultActivities = [
    {
      id: 'ACT-01',
      time: '08:54',
      title: 'Notifications sent to Track / OHE / Signal departments',
      desc: 'Official maintenance work permits and traction isolation orders dispatched by Admin for Block #BR-1024.',
      type: 'notification',
      icon: Send,
      badge: 'Admin Action'
    },
    {
      id: 'ACT-02',
      time: '08:53',
      title: 'Block Request #BR-1024 approved',
      desc: 'Admin approved modified schedule (15:20 – 16:30) for Track T3 in Section SC-KZP-01.',
      type: 'approval',
      icon: CheckCircle2,
      badge: 'Approved'
    },
    {
      id: 'ACT-03',
      time: '08:51',
      title: 'Admin modified maintenance window',
      desc: 'Shifted requested time from 14:20–15:30 to 15:20–16:30 to eliminate express train overlap.',
      type: 'modification',
      icon: Edit3,
      badge: 'Schedule Shift'
    },
    {
      id: 'ACT-04',
      time: '08:47',
      title: 'Conflict detected with Train 12723 (Telangana Exp)',
      desc: 'Headway collision detected on Track T3 between 14:45 express path and requested maintenance.',
      type: 'conflict',
      icon: AlertTriangle,
      badge: 'Automated Check'
    },
    {
      id: 'ACT-05',
      time: '08:42',
      title: 'Planner SC-KZP-01 submitted Block Request BR-1024',
      desc: 'New block proposal for Track T3 track inspection and OHE catenary maintenance.',
      type: 'submission',
      icon: FileCheck2,
      badge: 'Planner Proposal'
    }
  ];

  const list = activities.length > 0 ? activities : defaultActivities;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
      
      {/* Header */}
      <div className="p-4 bg-gradient-to-r from-slate-900 via-[#1a2332] to-[#0b2545] text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-emerald-400" />
          <h3 className="text-sm font-black tracking-tight uppercase">
            ADMIN OPERATIONS ACTIVITY TIMELINE
          </h3>
        </div>
        <span className="text-[10px] text-emerald-300 font-mono font-bold bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
          CHRONOLOGICAL AUDIT
        </span>
      </div>

      {/* Timeline List */}
      <div className="p-4 sm:p-5 flex-1 overflow-y-auto max-h-[480px] custom-scrollbar space-y-4 text-xs">
        {list.map((item, idx) => {
          const Icon = item.icon || History;

          return (
            <div key={item.id || idx} className="flex gap-3 items-start relative group">
              {/* Timeline line connecting items */}
              {idx !== list.length - 1 && (
                <div className="absolute left-4 top-8 bottom-0 w-0.5 bg-slate-200" />
              )}

              {/* Icon Dot */}
              <div className={`w-8 h-8 rounded-xl shrink-0 flex items-center justify-center font-bold relative z-10 ${
                item.type === 'notification'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : item.type === 'approval'
                  ? 'bg-[#0f4833] text-white'
                  : item.type === 'modification'
                  ? 'bg-blue-600 text-white'
                  : item.type === 'conflict'
                  ? 'bg-rose-600 text-white'
                  : 'bg-slate-800 text-white'
              }`}>
                <Icon className="w-4 h-4" />
              </div>

              {/* Content */}
              <div className="space-y-1 flex-1 bg-slate-50 p-3 rounded-xl border border-slate-200 group-hover:bg-white group-hover:border-[#0f4833] transition-all">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-black text-[#0f4833] flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {item.time}
                  </span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-700">
                    {item.badge}
                  </span>
                </div>

                <h4 className="font-extrabold text-slate-900 text-xs leading-snug">
                  {item.title}
                </h4>

                <p className="text-[11px] text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="p-3 bg-slate-50 border-t border-slate-200 text-center text-[10px] text-slate-500 font-medium">
        Audit trail logged in compliance with Indian Railways Zonal Operations Protocol.
      </div>

    </div>
  );
}
