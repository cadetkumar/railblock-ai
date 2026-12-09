import React, { useState } from 'react';
import {
  Building2,
  Wrench,
  Zap,
  Radio,
  Train,
  Bell,
  CheckCircle2,
  Users,
  ShieldCheck,
  Send,
  Phone
} from 'lucide-react';

export default function DepartmentManagementModule({ onOpenNotificationModal }) {
  const [departments, setDepartments] = useState([
    {
      id: 'DEPT-TRK',
      name: 'Track / Engineering (P-Way)',
      code: 'ENG',
      head: 'Chief Track Engineer (CTE / SCR)',
      icon: Wrench,
      activePermits: 6,
      gangsDeployed: '8 Gangs (114 Personnel)',
      recentNotification: 'Maintenance block approved for Track T3 (15:20 – 16:30)',
      notifTime: '08:54',
      status: 'Ready / Standby',
      phone: '+91 40 2782 9140'
    },
    {
      id: 'DEPT-OHE',
      name: 'OHE / Traction Distribution',
      code: 'TRD',
      head: 'Senior Divisional Electrical Engineer (Sr.DEE/TRD)',
      icon: Zap,
      activePermits: 4,
      gangsDeployed: '3 Tower Wagons (#TW-88, #TW-42)',
      recentNotification: 'Emergency power isolate authorized for Track T4',
      notifTime: '08:35',
      status: 'Traction Power Isolation in Effect',
      phone: '+91 40 2782 9152'
    },
    {
      id: 'DEPT-SIG',
      name: 'Signal & Telecom (S&T)',
      code: 'S&T',
      head: 'Sr. Divisional Signal & Telecom Engineer (Sr.DSTE)',
      icon: Radio,
      activePermits: 3,
      gangsDeployed: '4 ESM Teams (Electronic Interlocking)',
      recentNotification: 'Point machine 12B inspection permit issued',
      notifTime: '08:12',
      status: 'Ready / Standby',
      phone: '+91 40 2782 9166'
    },
    {
      id: 'DEPT-OPS',
      name: 'Operating / Section Control',
      code: 'OPT',
      head: 'Senior Divisional Operations Manager (Sr.DOM)',
      icon: Train,
      activePermits: 8,
      gangsDeployed: 'SC-KZP Chief Controller Desk',
      recentNotification: 'Block Order BLK-REC-409 line clear issued',
      notifTime: '08:54',
      status: 'Controlling Corridor Flow',
      phone: '+91 40 2782 9112'
    }
  ]);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      
      {/* Header */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-[#0b2545] via-[#0f4833] to-[#071a12] text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
              <Building2 className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black tracking-tight uppercase">
              DEPARTMENT COORDINATION & NOTIFICATIONS
            </h3>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-emerald-400 text-slate-950 border border-emerald-300">
              4 DEPARTMENTS CONNECTED
            </span>
          </div>
          <p className="text-xs text-slate-200 font-medium">
            Monitor work permits, gangs readiness, power isolates, and official administrative notifications sent to railway departments.
          </p>
        </div>

        <button
          onClick={() => onOpenNotificationModal && onOpenNotificationModal({
            id: 'BR-1024',
            section: 'SECUNDERABAD → KAZIPET (SC-KZP-01)',
            track: 'T3',
            approvedWindow: '15:20 – 16:30',
            priority: 'HIGH'
          })}
          className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
        >
          <Send className="w-4 h-4" />
          <span>BROADCAST WORK PERMIT</span>
        </button>
      </div>

      {/* Grid of Departments */}
      <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
        {departments.map((dept) => {
          const Icon = dept.icon;

          return (
            <div
              key={dept.id}
              className="p-4 rounded-xl border border-slate-200 bg-white hover:border-[#0f4833] hover:shadow-md transition-all space-y-3"
            >
              {/* Top Row: Icon + Name */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-[#0f4833]/10 text-[#0f4833] border border-[#0f4833]/20">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-slate-900 leading-tight">
                      {dept.name}
                    </h4>
                    <span className="text-[11px] text-slate-500 font-semibold">{dept.head}</span>
                  </div>
                </div>

                <span className="font-mono text-xs font-black px-2 py-0.5 rounded bg-slate-100 text-slate-800 border border-slate-200">
                  {dept.code}
                </span>
              </div>

              {/* Status Metrics */}
              <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase font-bold block">Active Permits</span>
                  <span className="font-black text-slate-900 text-xs">{dept.activePermits} Authorized</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase font-bold block">Resources Deployed</span>
                  <span className="font-bold text-slate-900 text-xs truncate block">{dept.gangsDeployed}</span>
                </div>
              </div>

              {/* Recent Notification Feed from Admin */}
              <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 space-y-1">
                <div className="flex items-center justify-between text-[10px] font-bold text-emerald-900 uppercase">
                  <span className="flex items-center gap-1">
                    <Bell className="w-3 h-3 text-emerald-600" />
                    <span>Latest Admin Notification</span>
                  </span>
                  <span className="font-mono text-slate-500">{dept.notifTime}</span>
                </div>
                <p className="text-[11px] text-slate-700 font-medium leading-relaxed">
                  "{dept.recentNotification}"
                </p>
              </div>

              {/* Contact Controller */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-[11px] text-slate-500 flex items-center gap-1">
                  <Phone className="w-3 h-3 text-slate-400" />
                  <span>Desk: <strong>{dept.phone}</strong></span>
                </span>

                <span className="text-[11px] font-extrabold text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded border border-emerald-200">
                  ● {dept.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="p-3 bg-slate-50 border-t border-slate-200 text-center text-[11px] text-slate-500 font-medium">
        Coordination Principle: <strong>Admins coordinate. Departments execute.</strong>
      </div>

    </div>
  );
}
