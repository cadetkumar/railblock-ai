import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Wrench,
  Zap,
  Radio,
  SlidersHorizontal,
  ChevronRight,
  Send,
  Edit3,
  Eye,
  Layers,
  AlertCircle
} from 'lucide-react';

export default function AiRecommendationPanel({ onReview, onModify, onApprove }) {
  const [statusMessage, setStatusMessage] = useState(null);

  const handleAction = (actionType) => {
    if (actionType === 'review') {
      if (onReview) onReview();
    } else if (actionType === 'modify') {
      if (onModify) onModify();
    } else if (actionType === 'approve') {
      setStatusMessage('Block BLK-2026-09 forwarded to Divisional Chief Controller for final sign-off.');
      setTimeout(() => setStatusMessage(null), 5000);
      if (onApprove) onApprove();
    }
  };

  return (
    <div className="bg-white rounded-2xl border-2 border-emerald-500/80 shadow-md overflow-hidden flex flex-col h-full relative">
      
      {/* Top Banner: AI Header */}
      <div className="px-4 py-3 bg-gradient-to-r from-[#0f4833] via-[#0a3626] to-[#0b2545] text-white flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300 shadow-inner">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-extrabold tracking-tight uppercase flex items-center gap-2 text-white">
              <span>AI Block Recommendation</span>
              <span className="px-1.5 py-0.2 rounded text-[9px] font-extrabold bg-emerald-400 text-slate-950">
                ACTIVE
              </span>
            </h3>
            <span className="text-[10px] text-emerald-200/90 font-medium">
              ML Engine • Multi-Department Opportunity
            </span>
          </div>
        </div>

        <div className="text-right">
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-600/40 text-emerald-300 font-bold">
            BLK-REC-409
          </span>
        </div>
      </div>

      {/* Main Block Time & Metrics Strip */}
      <div className="p-4 bg-emerald-50/60 border-b border-emerald-200/80 space-y-3">
        {/* Recommended Time Window */}
        <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-emerald-200 shadow-2xs">
          <div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
              Recommended Window (2 Hours)
            </span>
            <div className="text-lg sm:text-xl font-black text-[#0b2545] flex items-center gap-2 mt-0.5">
              <Clock className="w-5 h-5 text-[#0f4833]" />
              <span>14:00 → 16:00</span>
              <span className="text-xs font-normal text-slate-500 font-sans">(Section B-C)</span>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">
              Corridor Impact
            </span>
            <span className="text-xs font-black text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full inline-block mt-0.5">
              -62% Train Delays
            </span>
          </div>
        </div>

        {/* 3 Metric Pills */}
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-2 rounded-lg bg-white border border-slate-200 shadow-2xs">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">Priority</span>
            <span className="text-xs sm:text-sm font-black text-rose-600">HIGH</span>
          </div>

          <div className="p-2 rounded-lg bg-white border border-slate-200 shadow-2xs">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">Conflict Risk</span>
            <span className="text-xs sm:text-sm font-black text-emerald-700">LOW</span>
          </div>

          <div className="p-2 rounded-lg bg-white border border-slate-200 shadow-2xs">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">Compatible Jobs</span>
            <span className="text-xs sm:text-sm font-black text-blue-700">03 Bundled</span>
          </div>
        </div>
      </div>

      {/* Compatible Jobs List */}
      <div className="p-4 flex-1 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#0f4833]" />
            <span>Shadow Block Bundled Jobs (3)</span>
          </span>
          <span className="text-[10px] text-slate-500 font-medium">Single Track Closure</span>
        </div>

        <div className="space-y-1.5 text-xs">
          {/* Job 1 */}
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs">
                <Wrench className="w-3.5 h-3.5" />
              </div>
              <div>
                <span className="font-bold text-slate-900 block">Track Maintenance</span>
                <span className="text-[10px] text-slate-500">Track Eng • KM 24.1 Sleeper Tamp</span>
              </div>
            </div>
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">
              Score 95
            </span>
          </div>

          {/* Job 2 */}
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-xs">
                <Zap className="w-3.5 h-3.5" />
              </div>
              <div>
                <span className="font-bold text-slate-900 block">OHE Inspection</span>
                <span className="text-[10px] text-slate-500">Traction • Section Insulator Check</span>
              </div>
            </div>
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-100 text-blue-800">
              Score 55
            </span>
          </div>

          {/* Job 3 */}
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
                <Radio className="w-3.5 h-3.5" />
              </div>
              <div>
                <span className="font-bold text-slate-900 block">Signal Maintenance</span>
                <span className="text-[10px] text-slate-500">S&T • Point Machine 104 Testing</span>
              </div>
            </div>
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
              Score 82
            </span>
          </div>
        </div>

        {/* Governance Disclaimer */}
        <div className="p-2 rounded-lg bg-slate-100/80 border border-slate-200 flex items-start gap-2 text-[10px] text-slate-600">
          <ShieldCheck className="w-3.5 h-3.5 text-[#0f4833] shrink-0 mt-0.5" />
          <span>
            <strong>AI Recommendation Notice:</strong> AI synthesizes corridor parameters. Approval & dispatch remains strictly with certified Railway Planners.
          </span>
        </div>

        {statusMessage && (
          <div className="p-2 rounded-lg bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-semibold flex items-center gap-2 animate-in fade-in duration-150">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}
      </div>

      {/* Action Buttons: Review, Modify, Approve */}
      <div className="p-3 bg-slate-50 border-t border-slate-200 grid grid-cols-3 gap-2">
        <button
          onClick={() => handleAction('review')}
          className="py-2 px-2 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold rounded-lg border border-slate-300 shadow-2xs transition-colors flex items-center justify-center gap-1 cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5 text-slate-600" />
          <span>Review</span>
        </button>

        <button
          onClick={() => handleAction('modify')}
          className="py-2 px-2 bg-white hover:bg-slate-100 text-[#0b2545] text-xs font-bold rounded-lg border border-slate-300 shadow-2xs transition-colors flex items-center justify-center gap-1 cursor-pointer"
        >
          <Edit3 className="w-3.5 h-3.5 text-[#0b2545]" />
          <span>Modify</span>
        </button>

        <button
          onClick={() => handleAction('approve')}
          className="py-2 px-2 bg-[#0f4833] hover:bg-[#0c3928] text-white text-xs font-extrabold rounded-lg shadow-sm transition-all flex items-center justify-center gap-1 cursor-pointer transform hover:scale-[1.02]"
        >
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
          <span>Approve</span>
        </button>
      </div>

    </div>
  );
}
