import React, { useState } from 'react';
import {
  X,
  Sparkles,
  CheckCircle2,
  Clock,
  Wrench,
  Zap,
  Radio,
  Train,
  Layers,
  ShieldCheck,
  Edit3,
  Sliders,
  Send,
  AlertCircle
} from 'lucide-react';

export default function AiBlockReviewModal({ isOpen, onClose, onApprove }) {
  const [selectedTimeWindow, setSelectedTimeWindow] = useState('14:00 - 16:00');
  const [includeSignal, setIncludeSignal] = useState(true);
  const [includeOhe, setIncludeOhe] = useState(true);
  const [includeTrack, setIncludeTrack] = useState(true);
  const [plannerNotes, setPlannerNotes] = useState('Coordinated block verified safe against Express 12725 and Goods loop.');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isApproved, setIsApproved] = useState(false);

  if (!isOpen) return null;

  const handleApproveSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsApproved(true);
      if (onApprove) onApprove();
      setTimeout(() => {
        setIsApproved(false);
        onClose();
      }, 2000);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-[#0f4833] via-[#0a3626] to-[#0b2545] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-400/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold tracking-tight uppercase">
                Review AI Block Recommendation
              </h3>
              <span className="text-xs text-emerald-200 font-medium">
                Block Dossier #BLK-REC-409 • Section B-C (Moula Ali ⇄ Cherlapalli)
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5 custom-scrollbar text-xs">
          
          {/* Key Overview Pill Strip */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">Window</span>
              <span className="text-sm font-black text-[#0b2545] mt-0.5 block">14:00 - 16:00</span>
              <span className="text-[10px] text-emerald-700 font-semibold">2 Hours Duration</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">Conflict Shield</span>
              <span className="text-sm font-black text-emerald-700 mt-0.5 block">0 Conflicts</span>
              <span className="text-[10px] text-slate-500">Post-Optimization</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">Corridor Savings</span>
              <span className="text-sm font-black text-blue-700 mt-0.5 block">120 min</span>
              <span className="text-[10px] text-slate-500">Track Occupancy Saved</span>
            </div>
          </div>

          {/* Bundled Department Jobs */}
          <div className="space-y-2">
            <h4 className="text-xs font-black uppercase text-slate-800 tracking-wider flex items-center justify-between">
              <span>Bundled Department Work Packages (3 Jobs)</span>
              <span className="text-[10px] font-normal text-slate-500">Toggle inclusion if needed</span>
            </h4>

            {/* Job 1: Track */}
            <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={includeTrack}
                  onChange={(e) => setIncludeTrack(e.target.checked)}
                  className="w-4 h-4 text-[#0f4833] rounded cursor-pointer"
                />
                <div className="p-2 rounded-lg bg-amber-100 text-amber-900">
                  <Wrench className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Track Maintenance (REQ-TRK-892)</div>
                  <div className="text-[11px] text-slate-500">
                    KM 24.1 Sleeper Tamping & Ballast Regulation • Crew: Gang #4 (12 Pax)
                  </div>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900">
                Priority 95
              </span>
            </div>

            {/* Job 2: OHE */}
            <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={includeOhe}
                  onChange={(e) => setIncludeOhe(e.target.checked)}
                  className="w-4 h-4 text-[#0f4833] rounded cursor-pointer"
                />
                <div className="p-2 rounded-lg bg-blue-100 text-blue-900">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">OHE Inspection (REQ-OHE-411)</div>
                  <div className="text-[11px] text-slate-500">
                    Section Insulator 28/2 Check • Tower Wagon #T-88 deployed
                  </div>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-900">
                Priority 55
              </span>
            </div>

            {/* Job 3: Signal */}
            <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={includeSignal}
                  onChange={(e) => setIncludeSignal(e.target.checked)}
                  className="w-4 h-4 text-[#0f4833] rounded cursor-pointer"
                />
                <div className="p-2 rounded-lg bg-emerald-100 text-emerald-900">
                  <Radio className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Signal Point Overhaul (REQ-S&T-204)</div>
                  <div className="text-[11px] text-slate-500">
                    Cherlapalli Point Machine 104 Electronic Lock Testing
                  </div>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-900">
                Priority 82
              </span>
            </div>
          </div>

          {/* Time Window Customizer */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Adjust Corridor Block Timing
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['13:30 - 15:30', '14:00 - 16:00 (Recommended)', '14:30 - 16:30'].map((time) => (
                <button
                  key={time}
                  type="button"
                  onClick={() => setSelectedTimeWindow(time)}
                  className={`py-2 px-2 rounded-lg font-bold text-xs border text-center transition-all cursor-pointer ${
                    selectedTimeWindow === time
                      ? 'bg-[#0f4833] text-white border-[#0f4833] shadow-xs'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          {/* Planner Note Box */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Planner Endorsement / Dispatch Notes
            </label>
            <textarea
              rows="2"
              value={plannerNotes}
              onChange={(e) => setPlannerNotes(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 text-xs focus:ring-2 focus:ring-[#0f4833] focus:outline-none"
              placeholder="Add official dispatch remarks..."
            />
          </div>

          {/* Governance Reminder */}
          <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200 text-amber-900 flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-[11px] leading-relaxed">
              <strong>Statutory Railway Operations Rule:</strong> Approving this recommendation forwards a formalized Block Order to Section Traffic Controller and Section Signal Inspector for line clear issuance.
            </div>
          </div>

          {isApproved && (
            <div className="p-3 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-900 font-bold text-center flex items-center justify-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>Block BLK-REC-409 Approved and Dispatched to Station Master!</span>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleApproveSubmit}
              disabled={isSubmitting}
              className="px-5 py-2.5 rounded-lg bg-[#0f4833] hover:bg-[#0c3928] text-white font-extrabold text-xs shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-300" />
              <span>{isSubmitting ? 'Dispatching...' : 'Approve & Issue Block Order'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
