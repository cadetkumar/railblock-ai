import React, { useState } from 'react';
import {
  X,
  MapPin,
  Train,
  SlidersHorizontal,
  Wrench,
  AlertTriangle,
  CheckCircle2,
  Users,
  Clock,
  Radio,
  Layers,
  ArrowRight,
  ShieldCheck,
  Zap,
  Activity
} from 'lucide-react';

export default function SectionDetailModal({
  isOpen,
  onClose,
  section,
  onReviewRequest
}) {
  if (!isOpen || !section) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Top Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-[#0b2545] via-[#071a12] to-[#0f4833] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-black tracking-tight uppercase">
                  SECTION OPERATIONAL DIAGRAM: {section.name}
                </h3>
                <span className="font-mono text-xs font-black bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded border border-emerald-700">
                  {section.code}
                </span>
              </div>
              <span className="text-xs text-emerald-200/90 font-medium">
                Live Interlocking, Track Status, Active Blocks & Train Progression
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
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 custom-scrollbar text-xs">
          
          {/* Top Operational Status Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Assigned Planner</span>
              <span className="font-black text-[#0f4833] text-xs font-mono mt-0.5 block">{section.assignedPlanner || 'SC-KZP-01'}</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Tracks Configuration</span>
              <span className="font-black text-slate-900 text-xs mt-0.5 block">{section.tracksCount || 4} Parallel Lines (T1-T4)</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Trains Today</span>
              <span className="font-black text-blue-800 text-xs mt-0.5 block">{section.trainsToday || 24} Scheduled</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Corridor Health</span>
              <span className="font-black text-emerald-800 text-xs mt-0.5 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>● Operational (99.4%)</span>
              </span>
            </div>
          </div>

          {/* Railway Stations Schematic Track Diagram (authentic control style) */}
          <div className="bg-[#0b1726] text-white p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-4 shadow-inner">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
                <span className="text-xs font-black uppercase tracking-wider text-emerald-300">
                  Railway Section Schematic Line Diagram ({section.code})
                </span>
              </div>
              <span className="text-[11px] font-mono text-slate-400">Total Route: 132 KM • 130 km/h PSR</span>
            </div>

            {/* Stations Flow Diagram */}
            <div className="overflow-x-auto pb-2 custom-scrollbar">
              <div className="min-w-[700px] flex items-center justify-between relative py-6 px-4">
                
                {/* Horizontal Railway Track Line */}
                <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-1 bg-slate-700">
                  <div className="h-full bg-emerald-500/60 w-3/4 rounded-full" />
                </div>

                {/* Stations */}
                {(section.stationsList || [
                  { name: 'Secunderabad', code: 'SC', km: 'KM 0' },
                  { name: 'Moula Ali', code: 'MLY', km: 'KM 7.2' },
                  { name: 'Cherlapalli', code: 'CHZ', km: 'KM 14.8' },
                  { name: 'Ghatkesar', code: 'GT', km: 'KM 21.4' },
                  { name: 'Bhongir', code: 'BG', km: 'KM 47.1' },
                  { name: 'Aler', code: 'ALER', km: 'KM 69.5' },
                  { name: 'Jangaon', code: 'ZN', km: 'KM 84.0' },
                  { name: 'Kazipet Jn', code: 'KZP', km: 'KM 132.0' }
                ]).map((stn, idx) => (
                  <div key={idx} className="relative z-10 flex flex-col items-center group">
                    {/* Station Dot */}
                    <div className="w-4 h-4 rounded-full bg-[#0b2545] border-2 border-emerald-400 group-hover:scale-125 transition-transform flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    </div>
                    {/* Station Name */}
                    <span className="text-[11px] font-black text-slate-100 mt-2 block font-mono">
                      {stn.code}
                    </span>
                    <span className="text-[9px] text-slate-400 block max-w-[65px] text-center truncate">
                      {stn.name}
                    </span>
                    <span className="text-[8px] font-mono text-emerald-400/80 block mt-0.5">
                      {stn.km}
                    </span>
                  </div>
                ))}

              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800 text-[10px] text-slate-400">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded bg-emerald-500" />
                  <span>Line Clear</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded bg-amber-500" />
                  <span>Speed Restriction (30 km/h)</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded bg-rose-500" />
                  <span>Active Block Window</span>
                </span>
              </div>
              <span className="font-mono text-emerald-300">Absolute Block System • Axle Counters Online</span>
            </div>
          </div>

          {/* Tracks Live Operational Matrix */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-slate-800 tracking-wider flex items-center justify-between">
              <span>Tracks Live Operational Matrix (T1 – T4)</span>
              <span className="text-[10px] font-normal text-slate-500">Continuous Monitoring</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              
              {/* Track T1 */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-[#0f4833] text-white font-mono font-black text-xs">
                      T1
                    </span>
                    <span className="font-bold text-slate-900 text-xs">Up Main Line (towards KZP)</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 font-extrabold text-[10px]">
                    ● Operational
                  </span>
                </div>
                <div className="text-[11px] text-slate-600">
                  Current Traffic: <strong>Train 12723 Telangana Exp</strong> (110 km/h, Pass @ 14:45)
                </div>
              </div>

              {/* Track T2 */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-[#0f4833] text-white font-mono font-black text-xs">
                      T2
                    </span>
                    <span className="font-bold text-slate-900 text-xs">Down Main Line (towards SC)</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 font-extrabold text-[10px]">
                    ● Operational
                  </span>
                </div>
                <div className="text-[11px] text-slate-600">
                  Current Traffic: <strong>Train 12704 Falaknuma Exp</strong> (90 km/h, Pass @ 14:15)
                </div>
              </div>

              {/* Track T3 */}
              <div className="p-3.5 rounded-xl border border-amber-300 bg-amber-50/40 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-amber-600 text-white font-mono font-black text-xs">
                      T3
                    </span>
                    <span className="font-bold text-slate-900 text-xs">Loop Line 1 (Goods / Overtake)</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-amber-200 text-amber-950 font-extrabold text-[10px]">
                    ● Inspection Required
                  </span>
                </div>
                <div className="text-[11px] text-slate-700">
                  Maintenance Pending: <strong>Block Request #BR-1024</strong> (15:20 – 16:30 proposed)
                </div>
              </div>

              {/* Track T4 */}
              <div className="p-3.5 rounded-xl border border-rose-300 bg-rose-50/40 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-rose-600 text-white font-mono font-black text-xs">
                      T4
                    </span>
                    <span className="font-bold text-slate-900 text-xs">Loop Line 2 (Shunting / Siding)</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-rose-200 text-rose-950 font-extrabold text-[10px]">
                    🔴 Electrical Fault
                  </span>
                </div>
                <div className="text-[11px] text-slate-700">
                  Fault: OHE catenary drop. Power isolation in effect at Cherlapalli yard.
                </div>
              </div>

            </div>
          </div>

          {/* Active Maintenance Blocks & Conflicts */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <h4 className="text-xs font-black uppercase text-slate-800 tracking-wider">
              Assigned Operational Summary
            </h4>
            <div className="text-xs text-slate-600 leading-relaxed">
              Section <strong>{section.code}</strong> has <strong>{section.maintenanceCount || 3} maintenance requests</strong> in queue. Admin block reviews are active. Priority is designated to Track T3 tamping and Track T4 catenary restoration.
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <span className="text-[11px] text-slate-500 font-medium">
            Section Controller Phone: <strong>+91 40 2782 9112 (SCR Control Desk)</strong>
          </span>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs shadow-sm transition-colors cursor-pointer"
          >
            Close Section View
          </button>
        </div>

      </div>
    </div>
  );
}
