import React from 'react';
import {
  ShieldCheck,
  TrendingUp,
  History,
  Activity,
  Wrench,
  Zap,
  Radio,
  Wifi,
  ChevronRight
} from 'lucide-react';

export default function SectionAssetHealthWidget({ activeSection }) {
  const assets = [
    { name: 'Track Infrastructure', score: 92, status: 'Operational', color: 'bg-emerald-500', icon: Wrench },
    { name: 'OHE Traction', score: 89, status: 'Operational', color: 'bg-emerald-500', icon: Zap },
    { name: 'Signals & Points', score: 76, status: 'Inspection Due', color: 'bg-amber-500', icon: Radio },
    { name: 'Communication & Interlocking', score: 96, status: 'Optimal', color: 'bg-emerald-500', icon: Wifi }
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
      
      {/* Header */}
      <div className="px-4 py-3 bg-[#0b2545] text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-white/10 flex items-center justify-center text-emerald-300">
            <ShieldCheck className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-extrabold tracking-tight uppercase">
              Section Asset Health & History
            </h3>
            <span className="text-[10px] text-slate-300 font-medium">
              30-Day Historical Reliability Telemetry
            </span>
          </div>
        </div>

        <span className="text-[10px] font-bold text-emerald-300 bg-white/10 px-2 py-0.5 rounded">
          {activeSection.id}
        </span>
      </div>

      {/* Main Content */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-4 text-xs">
        
        {/* 1. Asset Health Bars */}
        <div className="space-y-2.5">
          <div className="font-extrabold uppercase text-[10px] text-slate-500 tracking-wider">
            Subsystem Asset Health
          </div>

          <div className="space-y-2">
            {assets.map((asset, idx) => {
              const Icon = asset.icon;
              return (
                <div key={idx} className="space-y-0.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <div className="flex items-center gap-1.5 font-bold text-slate-800">
                      <Icon className="w-3 h-3 text-slate-500" />
                      <span>{asset.name}</span>
                    </div>
                    <span className="font-mono font-extrabold text-slate-900">
                      {asset.score}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${asset.color} rounded-full`}
                      style={{ width: `${asset.score}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Last 30 Days Statistics */}
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold uppercase text-slate-700 tracking-wider">
              Last 30 Days Metrics
            </span>
            <span className="text-[9px] text-slate-400 font-mono">SCR Registry</span>
          </div>

          <div className="grid grid-cols-4 gap-1.5 text-center text-xs">
            <div className="p-1.5 bg-white rounded-lg border border-slate-200">
              <span className="text-[9px] text-slate-500 uppercase block">Requests</span>
              <span className="font-black text-slate-900 text-sm">42</span>
            </div>
            <div className="p-1.5 bg-white rounded-lg border border-slate-200">
              <span className="text-[9px] text-slate-500 uppercase block">Defects</span>
              <span className="font-black text-rose-600 text-sm">08</span>
            </div>
            <div className="p-1.5 bg-white rounded-lg border border-slate-200">
              <span className="text-[9px] text-slate-500 uppercase block">Conflicts</span>
              <span className="font-black text-amber-600 text-sm">05</span>
            </div>
            <div className="p-1.5 bg-white rounded-lg border border-slate-200">
              <span className="text-[9px] text-slate-500 uppercase block">Completed</span>
              <span className="font-black text-emerald-700 text-sm">31</span>
            </div>
          </div>

          <div className="text-[10px] text-slate-500 pt-1 flex items-center justify-between">
            <span>Most Frequent Issues: <strong>Track (62%), OHE (24%), Signals (14%)</strong></span>
          </div>
        </div>

      </div>

    </div>
  );
}
