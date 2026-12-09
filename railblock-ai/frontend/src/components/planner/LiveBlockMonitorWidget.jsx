import React from 'react';
import {
  Activity,
  CheckCircle2,
  Clock,
  Wrench,
  Zap,
  Radio,
  Layers,
  ArrowRight
} from 'lucide-react';

export default function LiveBlockMonitorWidget() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
      
      {/* Header */}
      <div className="px-4 py-3 bg-[#0b2545] text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-emerald-500/20 text-emerald-400 border border-emerald-400/30 flex items-center justify-center">
            <Activity className="w-3.5 h-3.5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-extrabold tracking-tight uppercase flex items-center gap-2">
              <span>Active Block Execution</span>
              <span className="px-1.5 py-0.2 rounded text-[9px] font-black bg-emerald-400 text-slate-950">
                LIVE
              </span>
            </h3>
            <span className="text-[10px] text-slate-300 font-medium">
              Real-Time Crew Possession Tracking
            </span>
          </div>
        </div>

        <span className="text-[10px] font-mono text-emerald-300 font-bold">
          BLK-101 (14:00 → 16:00)
        </span>
      </div>

      {/* Main Content */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3.5 text-xs">
        
        {/* Progress Bar & Countdown */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between font-bold">
            <span className="text-slate-700">Block Progress</span>
            <span className="text-xs font-mono font-black text-[#0f4833]">78% Completed</span>
          </div>

          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200 p-0.5">
            <div
              className="h-full bg-gradient-to-r from-[#0f4833] to-emerald-500 rounded-full transition-all duration-500"
              style={{ width: '78%' }}
            />
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-500">
            <span>Possession Granted: 14:00 IST</span>
            <span>Target Line Clear: 16:00 IST (22 min remaining)</span>
          </div>
        </div>

        {/* Department Tasks Real-Time Status */}
        <div className="space-y-2">
          {/* Task 1: Track */}
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wrench className="w-3.5 h-3.5 text-amber-600" />
              <div>
                <span className="font-bold text-slate-900 block leading-tight">Track Tamping</span>
                <span className="text-[10px] text-slate-500">KM 142/6 • Gang #4 (12 pax)</span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-900 border border-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
              <span>In Progress (85%)</span>
            </span>
          </div>

          {/* Task 2: OHE */}
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-blue-600" />
              <div>
                <span className="font-bold text-slate-900 block leading-tight">OHE Insulator Check</span>
                <span className="text-[10px] text-slate-500">Tower Wagon #T-88</span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-900 border border-emerald-300">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              <span>Completed</span>
            </span>
          </div>

          {/* Task 3: Signal */}
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Radio className="w-3.5 h-3.5 text-emerald-600" />
              <div>
                <span className="font-bold text-slate-900 block leading-tight">Signal Lock Overhaul</span>
                <span className="text-[10px] text-slate-500">Point Machine 104</span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-900 border border-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
              <span>In Progress (70%)</span>
            </span>
          </div>
        </div>

      </div>

      {/* Footer */}
      <div className="p-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs">
        <span className="text-[10px] text-slate-500">
          Telemetry: Handheld GPS Crew Trackers
        </span>
      </div>

    </div>
  );
}
