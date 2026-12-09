import React from 'react';
import {
  X,
  Activity,
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Train,
  Wrench,
  Send,
  Building2,
  ShieldAlert
} from 'lucide-react';

export default function TrackDetailModal({
  isOpen,
  onClose,
  trackId = 'T4',
  onNotifyDepartment,
  activeSectionId = 'SC-KZP-01'
}) {
  if (!isOpen) return null;

  // Track detail information based on selected trackId
  const trackDetails = {
    T1: {
      name: 'TRACK 1 (Up Line)',
      status: 'Operational',
      issue: 'No defects detected. Normal clearance.',
      detected: 'Today, 08:30 (Ultrasonic Car Run)',
      severity: 'NORMAL',
      affectedTrains: 0,
      responsibleDept: 'Track / Engineering',
      recommendedAction: 'Routine visual patrol on schedule.',
      badgeColor: 'bg-[#EBF4F0] text-[#0B5D3B] border-emerald-300'
    },
    T2: {
      name: 'TRACK 2 (Down Line)',
      status: 'Operational',
      issue: 'Track geometry within permissible tolerances.',
      detected: 'Today, 06:15 (Track Recording Car)',
      severity: 'NORMAL',
      affectedTrains: 0,
      responsibleDept: 'Track / Engineering',
      recommendedAction: 'Continue regular operations.',
      badgeColor: 'bg-[#EBF4F0] text-[#0B5D3B] border-emerald-300'
    },
    T3: {
      name: 'TRACK 3 (Middle Loop)',
      status: 'Inspection Required',
      issue: 'OHE catenary tension deviation & insulator heating',
      detected: 'Today, 11:20 (Thermal Scanner)',
      severity: 'MEDIUM',
      affectedTrains: 1,
      responsibleDept: 'OHE / Traction',
      recommendedAction: 'Inspection required before scheduled evening block.',
      badgeColor: 'bg-amber-100 text-amber-900 border-amber-300'
    },
    T4: {
      name: 'TRACK 4 (Loop Line)',
      status: 'Maintenance Required',
      issue: 'Track circuit abnormality',
      detected: 'Today, 09:42',
      severity: 'HIGH',
      affectedTrains: 3,
      responsibleDept: 'Signal & Telecom',
      recommendedAction: 'Inspection required immediately.',
      badgeColor: 'bg-rose-100 text-rose-900 border-rose-300'
    }
  }[trackId] || {
    name: `TRACK ${trackId}`,
    status: 'Maintenance Required',
    issue: 'Track circuit abnormality',
    detected: 'Today, 09:42',
    severity: 'HIGH',
    affectedTrains: 3,
    responsibleDept: 'Signal & Telecom',
    recommendedAction: 'Inspection required',
    badgeColor: 'bg-rose-100 text-rose-900 border-rose-300'
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1E2E]/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full border border-[#E5E0D5] overflow-hidden flex flex-col animate-in zoom-in-95 duration-150">
        
        {/* Top Header */}
        <div className="px-5 py-4 bg-[#12304A] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#0B5D3B] text-white flex items-center justify-center font-mono font-black text-xs border border-emerald-400/40">
              {trackId}
            </div>
            <div>
              <h3 className="text-base font-black tracking-tight uppercase">
                {trackDetails.name}
              </h3>
              <div className="text-[11px] text-slate-300 font-mono">
                Section: {activeSectionId}
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-4 text-xs font-sans">
          
          {/* Status Banner */}
          <div className="p-3 rounded-xl bg-[#FAF8F3] border border-[#E5E0D5] flex items-center justify-between">
            <div>
              <span className="text-[10px] font-extrabold uppercase text-slate-500 block">
                Track Operational Status
              </span>
              <div className="font-extrabold text-sm text-[#12304A]">
                {trackDetails.status}
              </div>
            </div>
            <span className={`px-2.5 py-1 rounded-full text-xs font-black border ${trackDetails.badgeColor}`}>
              {trackDetails.severity} SEVERITY
            </span>
          </div>

          {/* Dossier Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[10px] font-extrabold uppercase text-slate-500 block">Issue Detected</span>
              <div className="font-black text-slate-900 text-xs mt-0.5">{trackDetails.issue}</div>
            </div>

            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[10px] font-extrabold uppercase text-slate-500 block">Detected Time</span>
              <div className="font-mono font-bold text-slate-800 text-xs mt-0.5">{trackDetails.detected}</div>
            </div>

            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[10px] font-extrabold uppercase text-slate-500 block">Affected Trains</span>
              <div className="font-black text-[#12304A] text-sm mt-0.5">{trackDetails.affectedTrains} Trains</div>
            </div>

            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[10px] font-extrabold uppercase text-slate-500 block">Responsible Department</span>
              <div className="font-black text-[#0B5D3B] text-xs mt-0.5">{trackDetails.responsibleDept}</div>
            </div>
          </div>

          {/* Recommended Action */}
          <div className="p-3 rounded-xl bg-[#EBF4F0] border border-emerald-300 text-emerald-950">
            <span className="text-[10px] font-extrabold uppercase text-[#0B5D3B] block">
              Recommended Action
            </span>
            <div className="font-bold text-xs mt-0.5">
              {trackDetails.recommendedAction}
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="px-5 py-3.5 bg-[#FAF8F3] border-t border-[#E5E0D5] flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-700 font-bold rounded-lg border border-[#E5E0D5] transition-colors cursor-pointer"
          >
            Close
          </button>

          <button
            onClick={() => {
              onClose();
              if (onNotifyDepartment) onNotifyDepartment(trackId, trackDetails);
            }}
            className="px-4 py-2 bg-[#F37021] hover:bg-[#D95E12] text-white font-black rounded-lg shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>NOTIFY DEPARTMENT</span>
          </button>
        </div>

      </div>
    </div>
  );
}
