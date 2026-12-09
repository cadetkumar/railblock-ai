import React from 'react';
import {
  BarChart3,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Layers,
  ShieldCheck,
  FileSpreadsheet,
  Download
} from 'lucide-react';

export default function SecondaryAnalyticsTab() {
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
              SECONDARY ANALYTICS & STATISTICAL REPORTS
            </h2>
          </div>
          <p className="text-xs text-slate-300 font-medium">
            Long-term block utilization, department execution metrics, and conflict mitigation patterns.
          </p>
        </div>

        <button
          onClick={() => alert('Exporting Official Indian Railways Zonal Block Analytics PDF...')}
          className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition-all flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Monthly Audit</span>
        </button>
      </div>

      {/* 4 Clean Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Block Utilization Rate</div>
          <div className="text-2xl font-black text-[#0b2545] mt-1 font-mono">92.4%</div>
          <div className="text-[11px] text-emerald-700 font-semibold mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            <span>+4.8% vs last quarter</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Maintenance Completion</div>
          <div className="text-2xl font-black text-[#0f4833] mt-1 font-mono">98.1%</div>
          <div className="text-[11px] text-slate-500 font-medium mt-1">142 of 145 jobs finished on schedule</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Conflicts Prevented by AI</div>
          <div className="text-2xl font-black text-blue-800 mt-1 font-mono">46</div>
          <div className="text-[11px] text-blue-700 font-semibold mt-1">Zero safety overlaps this month</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Avg Admin Review Time</div>
          <div className="text-2xl font-black text-slate-800 mt-1 font-mono">3.4 min</div>
          <div className="text-[11px] text-slate-500 font-medium mt-1">Fast-track decision workflow</div>
        </div>
      </div>

      {/* Performance Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Section Performance Comparison */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">
            Corridor Block Punctuality & Execution
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <div className="flex justify-between font-bold text-slate-700 mb-1">
                <span>SC-KZP-01 (Secunderabad – Kazipet)</span>
                <span className="font-mono text-[#0f4833]">96.2%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#0f4833] rounded-full" style={{ width: '96.2%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between font-bold text-slate-700 mb-1">
                <span>HYD-SC-01 (Hyderabad – Secunderabad)</span>
                <span className="font-mono text-[#0f4833]">94.0%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#0f4833] rounded-full" style={{ width: '94%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between font-bold text-slate-700 mb-1">
                <span>KZP-BZA-01 (Kazipet – Vijayawada)</span>
                <span className="font-mono text-[#0f4833]">91.8%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#0f4833] rounded-full" style={{ width: '91.8%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between font-bold text-slate-700 mb-1">
                <span>BZA-RJY-01 (Vijayawada – Rajahmundry)</span>
                <span className="font-mono text-[#0f4833]">89.5%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#0f4833] rounded-full" style={{ width: '89.5%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Department Response Time Matrix */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">
            Department Acknowledgment & Resource Mobilization
          </h3>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div>
                <strong className="text-slate-900 block">Track / Engineering (P-Way)</strong>
                <span className="text-[11px] text-slate-500">Average response time to Admin work permit</span>
              </div>
              <span className="font-mono font-black text-[#0f4833] text-sm">4.2 mins</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div>
                <strong className="text-slate-900 block">OHE / Traction Distribution</strong>
                <span className="text-[11px] text-slate-500">Power block isolation confirmation</span>
              </div>
              <span className="font-mono font-black text-blue-700 text-sm">5.1 mins</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div>
                <strong className="text-slate-900 block">Signal & Telecom</strong>
                <span className="text-[11px] text-slate-500">Interlocking test and point inspection</span>
              </div>
              <span className="font-mono font-black text-emerald-700 text-sm">3.8 mins</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
