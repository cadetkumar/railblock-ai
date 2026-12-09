import React from 'react';
import {
  BarChart3,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Layers,
  Download
} from 'lucide-react';

export default function PlannerAnalyticsTab() {
  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-slate-900 via-[#0b2545] to-[#0f4833] text-white rounded-2xl border border-slate-700 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-black tracking-tight uppercase">
              PLANNER ANALYTICS & CORRIDOR PERFORMANCE TRENDS
            </h2>
          </div>
          <p className="text-xs text-slate-300 font-medium">
            Long-term block utilization, AI optimization accuracy, and departmental execution efficiency for SC-KZP-01.
          </p>
        </div>

        <button
          onClick={() => alert('Exporting Section SC-KZP-01 Monthly Planning Report PDF...')}
          className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition-all flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Section Report</span>
        </button>
      </div>

      {/* 4 Clean Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">AI Recommendation Accuracy</div>
          <div className="text-2xl font-black text-[#0f4833] mt-1 font-mono">98.4%</div>
          <div className="text-[11px] text-emerald-700 font-semibold mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            <span>Zero conflict overrides</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Section Maintenance Completion</div>
          <div className="text-2xl font-black text-[#0b2545] mt-1 font-mono">97.8%</div>
          <div className="text-[11px] text-slate-500 font-medium mt-1">45 of 46 blocks completed on time</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Average AI Calculation Time</div>
          <div className="text-2xl font-black text-blue-800 mt-1 font-mono">1.2 sec</div>
          <div className="text-[11px] text-blue-700 font-semibold mt-1">Real-time timetable optimization</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Admin Approval Rate</div>
          <div className="text-2xl font-black text-slate-800 mt-1 font-mono">94.2%</div>
          <div className="text-[11px] text-slate-500 font-medium mt-1">First-pass administrative clearance</div>
        </div>
      </div>

      {/* Progress Bars */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Track Health & Maintenance Burden */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">
            Track-Wise Maintenance Allocation (Past 30 Days)
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <div className="flex justify-between font-bold text-slate-700 mb-1">
                <span>Track T1 (Up Main Line)</span>
                <span className="font-mono text-[#0f4833]">32 Hours</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#0f4833] rounded-full" style={{ width: '65%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between font-bold text-slate-700 mb-1">
                <span>Track T2 (Down Main Line)</span>
                <span className="font-mono text-[#0f4833]">28 Hours</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#0f4833] rounded-full" style={{ width: '55%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between font-bold text-slate-700 mb-1">
                <span>Track T3 (Loop Line 1)</span>
                <span className="font-mono text-amber-600">42 Hours</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: '85%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between font-bold text-slate-700 mb-1">
                <span>Track T4 (Loop Line 2)</span>
                <span className="font-mono text-rose-600">38 Hours</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-rose-500 rounded-full" style={{ width: '75%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Coordinated Maintenance Multi-Job Efficiency */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">
            Multi-Department Coordination Efficiency
          </h3>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div>
                <strong className="text-slate-900 block">Coordinated Shadow Blocks (P-Way + OHE)</strong>
                <span className="text-[11px] text-slate-500">Track occupancy saved via shadow bundling</span>
              </div>
              <span className="font-mono font-black text-[#0f4833] text-sm">+24 Hours Saved</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div>
                <strong className="text-slate-900 block">Punctuality Loss Prevented</strong>
                <span className="text-[11px] text-slate-500">Express train headway protection</span>
              </div>
              <span className="font-mono font-black text-blue-700 text-sm">99.2% On-Time</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
