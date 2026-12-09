import React from 'react';
import {
  Building2,
  Wrench,
  Zap,
  Radio,
  Layers,
  AlertOctagon,
  ChevronRight,
  TrendingUp,
  Users
} from 'lucide-react';

export default function DepartmentStatusGrid({ onSelectDept }) {
  const depts = [
    {
      id: 'track',
      name: 'TRACK ENGINEERING',
      code: 'ENGG',
      activeRequests: '08 Active Requests',
      criticalCount: '02 Critical',
      loadPercent: 78,
      loadColor: 'bg-rose-500',
      icon: Wrench,
      iconBg: 'bg-amber-100 text-amber-900',
      plannerInCharge: 'A. K. Sharma (DEN/South)'
    },
    {
      id: 'ohe',
      name: 'TRACTION / OHE',
      code: 'TRD',
      activeRequests: '05 Active Requests',
      criticalCount: '01 Critical',
      loadPercent: 62,
      loadColor: 'bg-blue-500',
      icon: Zap,
      iconBg: 'bg-blue-100 text-blue-900',
      plannerInCharge: 'R. K. Meena (DEE/TRD)'
    },
    {
      id: 'signal',
      name: 'SIGNAL & TELECOM',
      code: 'S&T',
      activeRequests: '06 Active Requests',
      criticalCount: '01 Critical',
      loadPercent: 70,
      loadColor: 'bg-emerald-600',
      icon: Radio,
      iconBg: 'bg-emerald-100 text-emerald-900',
      plannerInCharge: 'P. Swamy (DSTE/HQ)'
    },
    {
      id: 'ops',
      name: 'OPERATIONS',
      code: 'OPTG',
      activeRequests: '12 Active Blocks',
      criticalCount: '03 Pending',
      loadPercent: 85,
      loadColor: 'bg-[#0f4833]',
      icon: Layers,
      iconBg: 'bg-slate-100 text-slate-900',
      plannerInCharge: 'S. N. Rao (DOM/Coaching)'
    }
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col h-full">
      {/* Header */}
      <div className="px-4 py-3 bg-[#0b2545] text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-white/10 flex items-center justify-center text-emerald-300">
            <Building2 className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-extrabold tracking-tight uppercase">
              Departmental Workload & Status
            </h3>
            <span className="text-[10px] text-slate-300 font-medium">
              Multi-Department Resource & Request Queue
            </span>
          </div>
        </div>

        <span className="text-[10px] font-bold text-emerald-300 bg-white/10 px-2 py-0.5 rounded">
          4 Departments
        </span>
      </div>

      {/* Grid of Departments */}
      <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
        {depts.map((dept) => {
          const Icon = dept.icon;
          return (
            <div
              key={dept.id}
              onClick={() => onSelectDept && onSelectDept(dept.id)}
              className="p-3.5 rounded-xl border border-slate-200 hover:border-slate-300 hover:shadow-xs bg-slate-50/50 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-lg ${dept.iconBg}`}>
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-slate-900 leading-tight">
                        {dept.name}
                      </h4>
                      <span className="text-[10px] font-semibold text-slate-500">
                        {dept.plannerInCharge}
                      </span>
                    </div>
                  </div>

                  <span className="text-[10px] font-mono font-black text-slate-600 bg-slate-200/70 px-1.5 py-0.2 rounded">
                    {dept.code}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-bold text-slate-800">
                    {dept.activeRequests}
                  </span>
                  <span className="text-[10px] font-extrabold text-rose-700 bg-rose-100 px-2 py-0.5 rounded-full">
                    {dept.criticalCount}
                  </span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1">
                  <span>Capacity Load</span>
                  <span className="font-bold text-slate-700">{dept.loadPercent}%</span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${dept.loadColor}`}
                    style={{ width: `${dept.loadPercent}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs">
        <span className="text-[10px] text-slate-500">
          Sync: Indian Railways TMS & e-Drishti portal
        </span>
        <button
          onClick={() => onSelectDept && onSelectDept('all')}
          className="text-[11px] font-bold text-[#0f4833] hover:underline flex items-center gap-0.5 cursor-pointer"
        >
          <span>Manage Departmental Quotas</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
