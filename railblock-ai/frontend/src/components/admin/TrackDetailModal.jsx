import React from 'react';
import {
  X,
  SlidersHorizontal,
  Wrench,
  Train,
  Building2,
  Clock,
  CheckCircle2,
  AlertTriangle,
  History,
  ShieldCheck,
  Zap,
  Radio
} from 'lucide-react';

export default function TrackDetailModal({ isOpen, onClose, track }) {
  if (!isOpen || !track) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-[#0b2545] via-[#071a12] to-[#0f4833] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300 font-mono font-black text-sm">
              {track.id}
            </div>
            <div>
              <h3 className="text-base font-black tracking-tight uppercase">
                TRACK STATUS & DOSSIER: {track.name}
              </h3>
              <span className="text-xs text-emerald-200 font-medium">
                Section: {track.section || 'SC-KZP-01'} • 60kg 90UTS Continuous Welded Rail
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

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-5 custom-scrollbar text-xs">
          
          {/* Status Badge Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Current Status</span>
              <span className={`font-black text-xs mt-1 block ${
                track.status.includes('Operational') ? 'text-emerald-800' : 'text-amber-800'
              }`}>
                ● {track.status}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Responsible Dept</span>
              <span className="font-bold text-slate-900 text-xs mt-1 block">{track.responsibleDept || 'Track / Engineering'}</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center col-span-2 sm:col-span-1">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Active Block</span>
              <span className="font-mono font-black text-[#0f4833] text-xs mt-1 block">{track.activeBlock || 'None (#BR-1024 Pending)'}</span>
            </div>
          </div>

          {/* Track Condition Report */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <h4 className="text-xs font-black uppercase text-slate-800 tracking-wider flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#0f4833]" />
              Track Condition Details
            </h4>
            <div className="grid grid-cols-2 gap-3 text-xs pt-1">
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Track Geometry Index (TGI)</span>
                <strong className="text-slate-900 font-mono text-sm">{track.tgiScore || '84 / 100'}</strong>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Rail Temperature</span>
                <strong className="text-slate-900 font-mono text-sm">{track.railTemp || '42°C (Normal)'}</strong>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Ultrasonic Flaw Detection (USFD)</span>
                <strong className="text-amber-900 font-semibold">{track.usfdStatus || 'Routine Scan Overdue by 48h'}</strong>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Ballast Cushion</span>
                <strong className="text-slate-900 font-semibold">{track.ballastCushion || '280 mm (Adequate)'}</strong>
              </div>
            </div>
          </div>

          {/* Current Maintenance & Affected Trains */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-1.5">
              <h5 className="text-[11px] font-black uppercase text-slate-700 flex items-center gap-1">
                <Wrench className="w-3.5 h-3.5 text-amber-600" />
                <span>Current Maintenance</span>
              </h5>
              <p className="text-slate-600 text-xs">
                {track.currentMaintenance || 'Scheduled track tamping, sleeper alignment and OHE insulator cleaning.'}
              </p>
            </div>

            <div className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-1.5">
              <h5 className="text-[11px] font-black uppercase text-slate-700 flex items-center gap-1">
                <Train className="w-3.5 h-3.5 text-blue-600" />
                <span>Affected Trains (Today)</span>
              </h5>
              <p className="text-slate-600 text-xs">
                {track.affectedTrainsSummary || 'Train 12723 (Telangana Exp), Train 17015 (Visakha Exp).'}
              </p>
            </div>
          </div>

          {/* Maintenance History */}
          <div className="space-y-2">
            <h4 className="text-xs font-black uppercase text-slate-800 tracking-wider flex items-center gap-1.5">
              <History className="w-3.5 h-3.5 text-[#0f4833]" />
              Maintenance History (Past 30 Days)
            </h4>
            <div className="divide-y divide-slate-100 bg-slate-50 rounded-xl border border-slate-200 p-2 text-[11px]">
              <div className="p-2 flex items-center justify-between">
                <span>04 Sep 2026: Deep Ballast Cleaning (BCM Machine #91)</span>
                <span className="font-mono text-emerald-800 font-bold">Completed (180 min)</span>
              </div>
              <div className="p-2 flex items-center justify-between">
                <span>28 Aug 2026: Ultrasonic Rail Flaw Testing (USFD Gang #2)</span>
                <span className="font-mono text-emerald-800 font-bold">Completed (120 min)</span>
              </div>
              <div className="p-2 flex items-center justify-between">
                <span>15 Aug 2026: OHE Catenary Wire Dropper Replacement</span>
                <span className="font-mono text-emerald-800 font-bold">Completed (90 min)</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <span className="text-[11px] text-slate-500 font-medium">
            Track Dossier synchronized with TMS (Track Management System, Indian Railways)
          </span>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
