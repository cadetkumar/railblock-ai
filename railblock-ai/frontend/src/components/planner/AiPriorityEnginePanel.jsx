import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  Cpu,
  Clock,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Zap,
  ArrowRight
} from 'lucide-react';

export default function AiPriorityEnginePanel({
  onApplyRecommendation,
  onModifyManually
}) {
  const [showExplanation, setShowExplanation] = useState(false);

  const aiConsiderations = [
    'Track condition (Track 3 OHE inspection due)',
    'Train timetable & express priority gaps',
    'Track availability & loop clearances',
    'Maintenance duration (70 minutes required)',
    'Train frequency headways',
    'Asset criticality (Main Line overhead catenary)',
    'Historical failure information & past heat trips',
    'Department availability (OHE crew stationed at Moula Ali)'
  ];

  return (
    <div className="bg-white rounded-xl border border-[#E5E0D5] p-5 shadow-xs flex flex-col justify-between">
      
      {/* Header */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 pb-3 border-b border-[#E5E0D5]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#EBF4F0] text-[#0B5D3B] border border-emerald-300 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-black text-[#12304A] tracking-tight uppercase leading-tight font-sans">
                AI PLANNING RECOMMENDATION
              </h3>
              <p className="text-xs text-slate-600 font-medium">
                Decision support assistant for section maintenance windows.
              </p>
            </div>
          </div>

          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black bg-[#12304A] text-cyan-300">
            INTELLIGENCE SUPPORT
          </span>
        </div>

        {/* Core AI Recommendation Box */}
        <div className="p-4 rounded-xl bg-[#FAF8F3] border border-[#E5E0D5] space-y-3">
          
          <div className="text-xs text-slate-700 font-bold">
            Track 3 requires maintenance before <span className="font-mono text-[#12304A] font-black">16:00</span>.
          </div>

          <div className="p-3 bg-white rounded-lg border border-emerald-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-extrabold uppercase text-slate-500 block">
                Recommended Maintenance Window
              </span>
              <div className="text-xl font-black font-mono text-[#0B5D3B]">
                14:20 – 15:30
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] font-extrabold uppercase text-slate-500 block">Assessment</span>
              <span className="inline-block px-2.5 py-0.5 rounded text-xs font-black bg-[#EBF4F0] text-[#0B5D3B] border border-emerald-300">
                LOW OPERATIONAL DISRUPTION
              </span>
            </div>
          </div>

          {/* AI Considered Checklist */}
          <div className="space-y-1.5 pt-1">
            <div className="text-[11px] font-black text-[#12304A] uppercase tracking-wider">
              AI Considered:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700">
              {aiConsiderations.map((item, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0B5D3B] shrink-0" />
                  <span className="text-[11px] font-medium leading-tight">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Detailed Explanation Drawer */}
          {showExplanation && (
            <div className="p-3 bg-white rounded-lg border border-[#E5E0D5] space-y-2 animate-in fade-in duration-150 text-xs text-slate-700 leading-relaxed">
              <div className="font-black text-[#12304A] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#0B5D3B]" />
                <span>Explainable Optimization Breakdown</span>
              </div>
              <p>
                Between 14:20 and 15:30, Express Train 12723 has cleared the section block, and oncoming Express 12645 is approaching at 15:45. This 70-minute gap allows complete catenary tensioning without delaying passenger services.
              </p>
              <div className="text-[10px] font-mono text-slate-500 bg-slate-50 p-1.5 rounded border border-slate-200">
                AI PRIORITY: Track 3 OHE Defect (Urgent) • SCHEDULE OPTIMIZATION: Window 14:20–15:30
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-4 mt-3 border-t border-[#E5E0D5] flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={() => setShowExplanation(!showExplanation)}
          className="px-3 py-2 bg-white hover:bg-slate-100 text-[#12304A] font-bold text-xs rounded-lg border border-[#E5E0D5] transition-colors flex items-center gap-1 cursor-pointer"
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span>{showExplanation ? 'Hide Explanation' : 'VIEW EXPLANATION'}</span>
          {showExplanation ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={onModifyManually}
            className="px-3.5 py-2 bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs rounded-lg border border-slate-300 transition-colors cursor-pointer"
          >
            MODIFY MANUALLY
          </button>
          <button
            onClick={onApplyRecommendation}
            className="px-4 py-2 bg-[#0B5D3B] hover:bg-[#074229] text-white font-black text-xs rounded-lg shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
            <span>APPLY RECOMMENDATION</span>
          </button>
        </div>
      </div>

    </div>
  );
}
