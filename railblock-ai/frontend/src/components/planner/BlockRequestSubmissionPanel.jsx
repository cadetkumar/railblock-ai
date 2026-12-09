import React, { useState } from 'react';
import {
  Send,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Building2,
  Bell,
  ArrowRight,
  Sparkles,
  Layers,
  ChevronRight
} from 'lucide-react';

export default function BlockRequestSubmissionPanel({
  activeSection,
  blockTime = '14:20 – 15:30',
  track = 'T3',
  maintenance = 'Track inspection + OHE inspection',
  affectedTrains = 2,
  conflicts = 0,
  departments = ['Track', 'OHE'],
  aiStatus = 'Accepted',
  plannerStatus = 'Approved for submission',
  onNotificationView
}) {
  const [submissionState, setSubmissionState] = useState('ready'); // 'ready', 'submitting', 'submitted'

  const handleSubmit = () => {
    setSubmissionState('submitting');
    setTimeout(() => {
      setSubmissionState('submitted');
    }, 1000);
  };

  const workflowSteps = [
    { label: 'DATA', active: true },
    { label: 'AI ANALYSIS', active: true },
    { label: 'RECOMMENDATION', active: true },
    { label: 'PLANNER REVIEW', active: true },
    { label: 'PLANNER MODIFICATION', active: true },
    { label: 'ADMIN APPROVAL', active: submissionState === 'submitted' },
    { label: 'EXECUTION', active: false }
  ];

  return (
    <div className="bg-white rounded-xl border border-[#E5E0D5] p-5 shadow-xs flex flex-col justify-between space-y-4">
      
      {/* Top Header */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 pb-3 border-b border-[#E5E0D5]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#0B5D3B] text-white flex items-center justify-center">
              <Send className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-black text-[#12304A] tracking-tight uppercase leading-tight font-sans">
                BLOCK REQUEST DOSSIER
              </h3>
              <p className="text-xs text-slate-600 font-medium">
                Formal maintenance block proposal for Chief Operations Officer sign-off.
              </p>
            </div>
          </div>

          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black bg-[#12304A] text-white">
            DOC: BLK-REQ-102
          </span>
        </div>

        {/* Human-In-The-Loop Workflow Indicator */}
        <div className="p-3 bg-[#FAF8F3] rounded-xl border border-[#E5E0D5] space-y-2">
          <div className="flex items-center justify-between text-[10px] font-extrabold text-slate-500 uppercase">
            <span>Human-In-The-Loop Workflow Pipeline</span>
            <span className="text-[#0B5D3B] font-bold">Mandate Active</span>
          </div>

          {/* Workflow Steps Horizontal Pipeline */}
          <div className="flex items-center gap-1 overflow-x-auto select-none py-1">
            {workflowSteps.map((step, idx) => (
              <React.Fragment key={idx}>
                <div
                  className={`px-2 py-1 rounded text-[9px] font-black tracking-tight whitespace-nowrap ${
                    step.active
                      ? 'bg-[#0B5D3B] text-white'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {step.label}
                </div>
                {idx < workflowSteps.length - 1 && (
                  <span className="text-slate-400 font-black text-xs shrink-0">→</span>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="text-[11px] text-slate-700 italic flex items-center justify-between pt-1 border-t border-slate-200/80">
            <span className="font-extrabold text-[#0B5D3B]">
              “AI Recommends. Railway Planners Decide.”
            </span>
            <span className="text-[10px] text-slate-500 font-semibold">
              Zero autonomous track closures
            </span>
          </div>
        </div>

        {/* Block Request Details Summary */}
        <div className="p-4 bg-white rounded-xl border border-[#E5E0D5] mt-3 space-y-3 text-xs font-sans">
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <span className="text-[10px] font-extrabold uppercase text-slate-500 block">Section</span>
              <div className="font-mono font-black text-[#12304A] text-sm">{activeSection?.id || 'SC-KZP-01'}</div>
            </div>

            <div>
              <span className="text-[10px] font-extrabold uppercase text-slate-500 block">Track</span>
              <div className="font-mono font-black text-[#0B5D3B] text-sm">{track}</div>
            </div>

            <div>
              <span className="text-[10px] font-extrabold uppercase text-slate-500 block">Time Window</span>
              <div className="font-mono font-black text-[#12304A] text-sm">{blockTime}</div>
            </div>

            <div>
              <span className="text-[10px] font-extrabold uppercase text-slate-500 block">Conflicts</span>
              <div className="font-mono font-black text-[#0B5D3B] text-sm">{conflicts} Overlaps</div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div>
              <span className="text-[10px] font-extrabold uppercase text-slate-500 block">Maintenance Scope</span>
              <div className="font-bold text-slate-800">{maintenance}</div>
            </div>

            <div>
              <span className="text-[10px] font-extrabold uppercase text-slate-500 block">Departments Involved</span>
              <div className="font-bold text-slate-800">{departments.join(' • ')}</div>
            </div>

            <div>
              <span className="text-[10px] font-extrabold uppercase text-slate-500 block">Planner Review</span>
              <div className="font-extrabold text-[#0B5D3B] flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{plannerStatus}</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Action / Submission Status */}
      <div className="pt-2">
        {submissionState === 'submitted' ? (
          <div className="p-3.5 rounded-xl bg-[#EBF4F0] border-2 border-emerald-400 space-y-2 animate-in fade-in">
            <div className="flex items-center justify-between text-xs font-black text-[#0B5D3B]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0B5D3B]" />
                <span>BLOCK REQUEST SUBMITTED TO ADMIN (CHIEF CONTROLLER)</span>
              </div>
              <span className="font-mono text-[10px] bg-[#0B5D3B] text-white px-2 py-0.5 rounded">
                QUEUE: PENDING
              </span>
            </div>
            <p className="text-[11px] text-slate-700 leading-relaxed font-medium">
              Line possession order will be transmitted to Field Engineers once Admin approves this requisition.
            </p>
          </div>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={submissionState === 'submitting'}
            className="w-full py-3.5 bg-[#F37021] hover:bg-[#D95E12] active:bg-[#BF4E0B] text-white font-black text-sm uppercase tracking-wider rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {submissionState === 'submitting' ? (
              <>
                <Clock className="w-4 h-4 animate-spin text-white" />
                <span>Submitting Block Request...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>SEND BLOCK REQUEST TO ADMIN</span>
              </>
            )}
          </button>
        )}
      </div>

    </div>
  );
}
