import React from 'react';
import {
  Sparkles,
  ArrowDown,
  Clock,
  Layers,
  CheckCircle2,
  AlertCircle,
  Wrench,
  Zap,
  Radio,
  ArrowRight
} from 'lucide-react';

export default function BlockOptimizationVisualizer({ onExploreOptimization }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col h-full">
      {/* Header */}
      <div className="px-4 py-3 bg-gradient-to-r from-[#0b2545] via-[#0f4833] to-[#0b2545] text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-emerald-400/20 text-emerald-300 flex items-center justify-center border border-emerald-400/30">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-extrabold tracking-tight uppercase">
              Block Optimization & Shadow Bundling
            </h3>
            <span className="text-[10px] text-emerald-200 font-medium">
              Multi-Departmental Synchronization
            </span>
          </div>
        </div>

        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-white font-bold">
          3 Jobs → 1 Block
        </span>
      </div>

      {/* Main Before vs After Content */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
        
        {/* BEFORE: Fragmented Sequential Blocks */}
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-rose-700 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <span>BEFORE: Uncoordinated Separate Requests</span>
            </span>
            <span className="text-[10px] font-bold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
              Total Corridor Closure: 4 Hours
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
            <div className="p-2.5 rounded-lg bg-white border border-slate-200 flex flex-col justify-between shadow-2xs">
              <div className="flex items-center gap-1.5 font-bold text-slate-800">
                <Wrench className="w-3.5 h-3.5 text-amber-600" />
                <span>Track Work</span>
              </div>
              <div className="mt-1 text-xs font-mono font-black text-slate-900">
                13:00 – 15:00
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5">Section B-C Up</div>
            </div>

            <div className="p-2.5 rounded-lg bg-white border border-slate-200 flex flex-col justify-between shadow-2xs">
              <div className="flex items-center gap-1.5 font-bold text-slate-800">
                <Zap className="w-3.5 h-3.5 text-blue-600" />
                <span>OHE Inspection</span>
              </div>
              <div className="mt-1 text-xs font-mono font-black text-slate-900">
                15:00 – 16:00
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5">Section B-C Catenary</div>
            </div>

            <div className="p-2.5 rounded-lg bg-white border border-slate-200 flex flex-col justify-between shadow-2xs">
              <div className="flex items-center gap-1.5 font-bold text-slate-800">
                <Radio className="w-3.5 h-3.5 text-emerald-600" />
                <span>Signal Overhaul</span>
              </div>
              <div className="mt-1 text-xs font-mono font-black text-slate-900">
                16:00 – 17:00
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5">Point Machine 104</div>
            </div>
          </div>
        </div>

        {/* Transition Indicator */}
        <div className="flex items-center justify-center -my-2 relative z-10">
          <div className="px-3.5 py-1 rounded-full bg-[#0f4833] text-white text-[11px] font-extrabold shadow-md flex items-center gap-2 border border-emerald-400/40">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>AI OPTIMIZATION ALGORITHM</span>
            <ArrowDown className="w-3 h-3 text-emerald-300" />
          </div>
        </div>

        {/* AFTER: One Coordinated Block */}
        <div className="p-3.5 rounded-xl bg-emerald-50/80 border-2 border-emerald-500/80 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-black uppercase text-[#0f4833] tracking-wide">
                AFTER: ONE COORDINATED SHADOW BLOCK
              </span>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-black bg-[#0f4833] text-white">
              Single 2-Hour Closure
            </span>
          </div>

          <div className="bg-white p-3 rounded-lg border border-emerald-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0f4833] text-white flex items-center justify-center font-black shadow">
                <Layers className="w-5 h-5 text-emerald-300" />
              </div>
              <div>
                <div className="text-base font-black text-[#0b2545] font-mono">
                  14:00 – 16:00 (2h Total)
                </div>
                <div className="text-xs font-bold text-emerald-800 flex items-center gap-1.5 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Track Engineering + Traction OHE + Signal & Telecom</span>
                </div>
              </div>
            </div>

            <div className="text-left sm:text-right border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-100">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">
                Corridor Benefit
              </span>
              <span className="text-xs font-black text-[#0f4833]">
                Reduced Operational Disruption
              </span>
            </div>
          </div>
        </div>

        {/* Footer info link */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
          <span className="text-[11px] text-slate-500">
            Coordinated via Section B-C automated shadow-locking protocol.
          </span>
          <button
            onClick={onExploreOptimization}
            className="text-[11px] font-bold text-[#0f4833] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Explore Optimization Matrix</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
}
