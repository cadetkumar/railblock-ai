import React, { useState } from 'react';
import {
  X,
  GitPullRequest,
  Sparkles,
  Train,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Play,
  RotateCcw
} from 'lucide-react';

export default function WhatIfPlannerModal({
  isOpen,
  onClose,
  onApplySchedule
}) {
  const [trainTime, setTrainTime] = useState('14:30');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulated, setSimulated] = useState(true);

  if (!isOpen) return null;

  const handleSimulate = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
      setSimulated(true);
    }, 500);
  };

  const handleApply = () => {
    if (onApplySchedule) {
      onApplySchedule('16:00 – 17:10');
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1E2E]/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full border border-[#E5E0D5] overflow-hidden flex flex-col animate-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="px-5 py-4 bg-[#12304A] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#0B5D3B] text-white flex items-center justify-center">
              <GitPullRequest className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-black tracking-tight uppercase leading-tight font-sans">
                WHAT-IF SIMULATION
              </h3>
              <div className="text-[11px] text-slate-300 font-mono">
                Scenario Testing & AI Recalculation
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-4 text-xs font-sans">
          
          {/* Scenario Input */}
          <div className="p-3.5 rounded-xl bg-[#FAF8F3] border border-[#E5E0D5] space-y-2.5">
            <div className="flex items-center justify-between font-bold text-slate-800">
              <span className="flex items-center gap-1.5 text-[#12304A]">
                <Train className="w-4 h-4 text-[#0B5D3B]" />
                <span>Scenario: + Add Express Train</span>
              </span>
              <span className="text-[10px] text-slate-500 font-mono">Special Run</span>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-[11px] font-extrabold uppercase text-slate-600">
                Train Time:
              </label>
              <select
                value={trainTime}
                onChange={(e) => setTrainTime(e.target.value)}
                className="p-2 bg-white font-mono font-bold text-[#12304A] border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B5D3B]"
              >
                <option value="14:00">14:00</option>
                <option value="14:30">14:30 (Clashes with Block)</option>
                <option value="15:00">15:00</option>
              </select>

              <button
                onClick={handleSimulate}
                disabled={isSimulating}
                className="px-3.5 py-2 bg-[#12304A] hover:bg-[#0B1E2E] text-white font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                <span>{isSimulating ? 'Recalculating...' : 'Recalculate AI'}</span>
              </button>
            </div>
          </div>

          {/* System Recalculation Output */}
          <div className="space-y-2">
            <div className="text-[11px] font-black uppercase text-[#12304A] tracking-wider">
              System Recalculated Impact:
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px] font-bold">
              <div className="p-2 rounded bg-slate-50 border border-slate-200 text-slate-700 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0B5D3B]" />
                <span>Train conflicts detected</span>
              </div>
              <div className="p-2 rounded bg-slate-50 border border-slate-200 text-slate-700 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0B5D3B]" />
                <span>Track availability updated</span>
              </div>
              <div className="p-2 rounded bg-slate-50 border border-slate-200 text-slate-700 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0B5D3B]" />
                <span>Maintenance windows analyzed</span>
              </div>
              <div className="p-2 rounded bg-slate-50 border border-slate-200 text-slate-700 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0B5D3B]" />
                <span>New recommended block</span>
              </div>
            </div>
          </div>

          {/* BEFORE vs AFTER Display */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            
            {/* BEFORE */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-300">
              <div className="text-[10px] font-black uppercase text-slate-500 mb-1">
                BEFORE
              </div>
              <div className="text-base font-black font-mono text-slate-700">
                14:20 – 15:30
              </div>
              <div className="text-[10px] text-rose-700 font-bold mt-1">
                ⚠ Overlaps with 14:30 Express
              </div>
            </div>

            {/* AFTER */}
            <div className="p-3.5 rounded-xl bg-[#EBF4F0] border-2 border-[#0B5D3B]">
              <div className="text-[10px] font-black uppercase text-[#0B5D3B] mb-1">
                AFTER (AI RECOMMENDED)
              </div>
              <div className="text-base font-black font-mono text-[#0B5D3B]">
                16:00 – 17:10
              </div>
              <div className="text-[10px] text-emerald-800 font-bold mt-1">
                ✓ 0 Train Delays • Clear Corridor
              </div>
            </div>

          </div>

        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 bg-[#FAF8F3] border-t border-[#E5E0D5] flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-700 font-bold rounded-lg border border-[#E5E0D5] transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <button
            onClick={handleApply}
            className="px-4 py-2 bg-[#0B5D3B] hover:bg-[#074229] text-white font-black rounded-lg shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
            <span>APPLY AFTER SCHEDULE (16:00 – 17:10)</span>
          </button>
        </div>

      </div>
    </div>
  );
}
