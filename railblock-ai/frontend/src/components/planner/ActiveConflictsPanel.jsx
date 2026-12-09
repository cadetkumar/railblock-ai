import React from 'react';
import {
  AlertTriangle,
  Train,
  Wrench,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Clock,
  ShieldAlert
} from 'lucide-react';

export default function ActiveConflictsPanel({
  onJumpToTimeline,
  onResolveWithAi
}) {
  return (
    <div className="bg-white rounded-xl border border-[#E5E0D5] p-5 shadow-xs">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 pb-3 border-b border-[#E5E0D5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-rose-100 text-[#DC2626] border border-rose-300 flex items-center justify-center">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-black text-[#12304A] tracking-tight uppercase leading-tight font-sans">
              OPERATIONAL CONFLICTS
            </h3>
            <p className="text-xs text-slate-600 font-medium">
              Real-time schedule intersection detection between trains and maintenance possessions.
            </p>
          </div>
        </div>

        <span className="px-2.5 py-1 rounded-full text-xs font-black bg-rose-100 text-[#DC2626] border border-rose-300 inline-flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-[#DC2626] animate-ping" />
          <span>1 CONFLICT DETECTED</span>
        </span>
      </div>

      {/* Conflict Item Box */}
      <div className="p-4 rounded-xl bg-rose-50/70 border-2 border-rose-300 text-xs space-y-3">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-black">
          <span className="text-[#DC2626] text-sm flex items-center gap-1.5 uppercase">
            <AlertTriangle className="w-4 h-4" />
            <span>⚠ CONFLICT DETECTED ON TRACK T3</span>
          </span>
          <span className="text-slate-600 font-mono text-[11px]">
            Section: SC-KZP-01 (KM 28.2)
          </span>
        </div>

        {/* 2-Box Visual Clash: Maintenance vs Train */}
        <div className="grid grid-cols-1 sm:grid-cols-11 items-center gap-2 bg-white p-3 rounded-lg border border-rose-200">
          
          {/* Side A: Maintenance */}
          <div className="sm:col-span-5 p-2 rounded-lg bg-slate-50 border border-slate-200">
            <div className="text-[10px] font-extrabold uppercase text-slate-500">Scheduled Maintenance</div>
            <div className="font-mono font-black text-sm text-[#12304A]">14:00 – 15:30</div>
            <div className="text-[11px] text-slate-600 font-medium mt-0.5">Track 3 OHE Tensioning</div>
          </div>

          {/* VS Divider */}
          <div className="sm:col-span-1 text-center font-black text-rose-600 text-xs py-1">
            OVERLAPS WITH
          </div>

          {/* Side B: Express Train */}
          <div className="sm:col-span-5 p-2 rounded-lg bg-slate-50 border border-slate-200">
            <div className="text-[10px] font-extrabold uppercase text-slate-500">Scheduled Express Train</div>
            <div className="font-mono font-black text-sm text-[#DC2626]">14:30 (Passing)</div>
            <div className="text-[11px] text-slate-600 font-medium mt-0.5">Express Train 12723 (Telangana SF)</div>
          </div>

        </div>

        {/* Problem Statement */}
        <div className="text-xs text-rose-950 leading-relaxed font-semibold">
          <strong>Problem:</strong> Maintenance block on Track 3 overlaps with scheduled express train 12723 movement.
        </div>

        {/* Action Button Strip */}
        <div className="pt-2 border-t border-rose-200 flex flex-wrap items-center justify-between gap-2">
          <div className="text-[11px] text-slate-600 font-medium">
            AI recommends moving window to <strong className="text-[#0B5D3B] font-mono">14:20 – 15:30</strong> or <strong className="text-[#0B5D3B] font-mono">16:00 – 18:00</strong>.
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onJumpToTimeline}
              className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-800 font-bold rounded-lg border border-slate-300 transition-colors cursor-pointer"
            >
              View on Timeline
            </button>
            <button
              onClick={onResolveWithAi}
              className="px-3.5 py-1.5 bg-[#0B5D3B] hover:bg-[#074229] text-white font-black rounded-lg shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Apply AI Window</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
