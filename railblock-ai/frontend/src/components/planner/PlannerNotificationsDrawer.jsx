import React from 'react';
import {
  X,
  Bell,
  AlertOctagon,
  AlertTriangle,
  Sparkles,
  CheckCircle2,
  Clock,
  Zap,
  Train,
  Wrench,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

export default function PlannerNotificationsDrawer({
  isOpen,
  onClose,
  onNotificationAction
}) {
  if (!isOpen) return null;

  const notifications = [
    {
      id: 'N-1',
      type: 'critical',
      icon: AlertOctagon,
      iconColor: 'bg-rose-600 text-white',
      title: 'Track issue detected',
      detail: 'Track 4: Track circuit abnormality detected at 09:42 IST.',
      time: '5 min ago',
      badge: 'URGENT'
    },
    {
      id: 'N-2',
      type: 'warning',
      icon: AlertTriangle,
      iconColor: 'bg-amber-500 text-slate-950',
      title: 'Conflict detected',
      detail: 'Track 3: Maintenance at 14:00 overlaps with Express 12723 passage.',
      time: '12 min ago',
      badge: 'CONFLICT'
    },
    {
      id: 'N-3',
      type: 'ai',
      icon: Sparkles,
      iconColor: 'bg-[#0B5D3B] text-emerald-200',
      title: 'AI recommendation ready',
      detail: 'Optimal 70-min maintenance window identified: 14:20 – 15:30.',
      time: '18 min ago',
      badge: 'AI OPTIMIZED'
    },
    {
      id: 'N-4',
      type: 'response',
      icon: Wrench,
      iconColor: 'bg-[#12304A] text-white',
      title: 'Department response received',
      detail: 'OHE Traction team acknowledged inspection dispatch at KM 28.2.',
      time: '35 min ago',
      badge: 'ACKNOWLEDGED'
    },
    {
      id: 'N-5',
      type: 'approved',
      icon: CheckCircle2,
      iconColor: 'bg-emerald-600 text-white',
      title: 'Block request status: Approved',
      detail: 'Chief Controller sanctioned Block Request BLK-101 for Up line.',
      time: '1h 10m ago',
      badge: 'APPROVED'
    },
    {
      id: 'N-6',
      type: 'train',
      icon: Train,
      iconColor: 'bg-slate-700 text-white',
      title: 'Train schedule change',
      detail: 'Express 17645 delayed by 15 mins at Moula Ali junction.',
      time: '1h 45m ago',
      badge: 'SCHEDULE'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#0B1E2E]/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-[#E5E0D5] animate-in slide-in-from-right duration-150 font-sans">
        
        {/* Header */}
        <div className="px-6 py-4 bg-[#12304A] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Bell className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="text-sm font-black uppercase tracking-tight">
                Section Planner Notifications
              </h3>
              <span className="text-[11px] text-slate-300 font-medium">
                Organized Operational Feed
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Notification List */}
        <div className="p-4 flex-1 overflow-y-auto space-y-3 text-xs">
          {notifications.map((n) => {
            const Icon = n.icon;
            return (
              <div
                key={n.id}
                onClick={() => {
                  if (onNotificationAction) onNotificationAction(n);
                }}
                className="p-3.5 rounded-xl border border-[#E5E0D5] hover:border-slate-400 bg-[#FAF8F3] hover:bg-white transition-all cursor-pointer space-y-1.5 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-lg shrink-0 ${n.iconColor}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-[#12304A] leading-tight">
                        {n.title}
                      </h4>
                      <span className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5">
                        <Clock className="w-3 h-3" />
                        <span>{n.time}</span>
                      </span>
                    </div>
                  </div>

                  <span
                    className={`px-1.5 py-0.5 rounded text-[9px] font-black uppercase ${
                      n.type === 'critical'
                        ? 'bg-rose-100 text-rose-800'
                        : n.type === 'warning'
                        ? 'bg-amber-100 text-amber-900'
                        : n.type === 'approved'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {n.badge}
                  </span>
                </div>

                <p className="text-[11px] text-slate-600 leading-relaxed pl-8">
                  {n.detail}
                </p>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#FAF8F3] border-t border-[#E5E0D5] flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#12304A] hover:bg-[#0B1E2E] text-white rounded-lg text-xs font-bold transition-colors cursor-pointer"
          >
            Close Feed
          </button>
        </div>

      </div>
    </div>
  );
}
