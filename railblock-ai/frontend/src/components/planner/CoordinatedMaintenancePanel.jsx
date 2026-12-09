import React, { useState } from 'react';
import {
  Layers,
  Wrench,
  Zap,
  Radio,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ArrowDown
} from 'lucide-react';

export default function CoordinatedMaintenancePanel({ onCoordinateBlock }) {
  const [created, setCreated] = useState(false);

  const handleCreate = () => {
    setCreated(true);
    if (onCoordinateBlock) {
      onCoordinateBlock({
        window: '14:00 – 16:00',
        departments: ['Track', 'OHE', 'Signal'],
        duration: '2 Hours'
      });
    }
  };

  return (
    <div className="bg-white rounded-xl border border-[#E5E0D5] p-5 shadow-xs flex flex-col justify-between">
      
      {/* Header */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 pb-3 border-b border-[#E5E0D5]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#EBF4F0] text-[#0B5D3B] border border-emerald-300 flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-black text-[#12304A] tracking-tight uppercase leading-tight font-sans">
                SMART DEPARTMENT COORDINATION
              </h3>
              <p className="text-xs text-slate-600 font-medium">
                Multi-department maintenance bundling on shared railway tracks.
              </p>
            </div>
          </div>

          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black bg-[#0B5D3B] text-white">
            3 JOBS → 1 BLOCK
          </span>
        </div>

        {/* 3 Separate Requests Breakdown */}
        <div className="space-y-2 text-xs font-sans">
          
          <div className="text-[11px] font-extrabold uppercase text-slate-500">
            Pending Department Requirements (Same Track T3):
          </div>

          <div className="grid grid-cols-3 gap-2">
            
            {/* Track */}
            <div className="p-2.5 rounded-lg bg-[#FAF8F3] border border-[#E5E0D5] text-center">
              <div className="w-6 h-6 rounded-md bg-amber-100 text-amber-800 mx-auto flex items-center justify-center mb-1">
                <Wrench className="w-3.5 h-3.5" />
              </div>
              <div className="font-extrabold text-[#12304A] text-xs">Track</div>
              <div className="font-mono font-bold text-slate-600 text-[11px]">2 hours</div>
            </div>

            {/* OHE */}
            <div className="p-2.5 rounded-lg bg-[#FAF8F3] border border-[#E5E0D5] text-center">
              <div className="w-6 h-6 rounded-md bg-blue-100 text-blue-800 mx-auto flex items-center justify-center mb-1">
                <Zap className="w-3.5 h-3.5" />
              </div>
              <div className="font-extrabold text-[#12304A] text-xs">OHE</div>
              <div className="font-mono font-bold text-slate-600 text-[11px]">1 hour</div>
            </div>

            {/* Signal */}
            <div className="p-2.5 rounded-lg bg-[#FAF8F3] border border-[#E5E0D5] text-center">
              <div className="w-6 h-6 rounded-md bg-emerald-100 text-emerald-800 mx-auto flex items-center justify-center mb-1">
                <Radio className="w-3.5 h-3.5" />
              </div>
              <div className="font-extrabold text-[#12304A] text-xs">Signal</div>
              <div className="font-mono font-bold text-slate-600 text-[11px]">1 hour</div>
            </div>

          </div>

          {/* AI Bundle Transformation Arrow */}
          <div className="flex items-center justify-center my-1 text-slate-400">
            <span className="text-[10px] font-extrabold uppercase bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200 text-slate-700 flex items-center gap-1">
              <span>AI Recommends Coordinated Execution</span>
              <ArrowDown className="w-3 h-3 text-[#0B5D3B]" />
            </span>
          </div>

          {/* Coordinated Output Block */}
          <div className="p-3.5 rounded-xl bg-[#EBF4F0] border-2 border-[#0B5D3B] space-y-2">
            
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-black uppercase text-[#0B5D3B] tracking-wider block">
                  ONE COORDINATED BLOCK
                </span>
                <div className="text-xl font-black font-mono text-[#12304A]">
                  14:00 – 16:00
                </div>
              </div>

              {/* Department Checkmarks */}
              <div className="flex items-center gap-3 text-xs font-black text-[#0B5D3B]">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Track</span>
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>OHE</span>
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Signal</span>
                </span>
              </div>
            </div>

            {/* Benefits */}
            <div className="pt-2 border-t border-emerald-300 text-[11px] text-slate-700 space-y-0.5">
              <div className="font-black text-[#12304A] uppercase text-[10px] tracking-wider mb-1">
                Benefits:
              </div>
              <div className="grid grid-cols-2 gap-1 font-semibold text-[#0B5D3B]">
                <div>• One maintenance window</div>
                <div>• Less operational disruption</div>
                <div>• Better resource utilization</div>
                <div>• Coordinated field crews</div>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Button */}
      <div className="pt-4 mt-3 border-t border-[#E5E0D5]">
        <button
          onClick={handleCreate}
          className={`w-full py-2.5 rounded-lg text-xs font-black transition-all flex items-center justify-center gap-2 cursor-pointer ${
            created
              ? 'bg-[#0B5D3B] text-white shadow-md'
              : 'bg-[#12304A] hover:bg-[#0B1E2E] text-white shadow-sm'
          }`}
        >
          <Sparkles className="w-4 h-4 text-emerald-300" />
          <span>{created ? '✓ COORDINATED BLOCK CONFIGURED' : 'CREATE COORDINATED BLOCK'}</span>
        </button>
      </div>

    </div>
  );
}
