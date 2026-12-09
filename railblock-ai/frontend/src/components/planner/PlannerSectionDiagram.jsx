import React from 'react';
import {
  Network,
  Radio,
  Train,
  AlertTriangle,
  Wrench,
  SlidersHorizontal,
  MapPin,
  CheckCircle2
} from 'lucide-react';

export default function PlannerSectionDiagram({ activeSection, onSelectTrack }) {
  const stations = [
    { code: 'SC', name: 'Secunderabad', km: '0 KM' },
    { code: 'MLY', name: 'Moula Ali', km: '7.2 KM' },
    { code: 'CHZ', name: 'Cherlapalli', km: '14.8 KM' },
    { code: 'GT', name: 'Ghatkesar', km: '21.4 KM' },
    { code: 'BG', name: 'Bhongir', km: '47.1 KM' },
    { code: 'ALER', name: 'Aler', km: '69.5 KM' },
    { code: 'ZN', name: 'Jangaon', km: '84.0 KM' },
    { code: 'KZP', name: 'Kazipet Jn', km: '132.8 KM' }
  ];

  return (
    <div className="bg-[#0b1726] text-white p-5 rounded-2xl border border-slate-800 shadow-sm space-y-4">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
          <h3 className="text-xs sm:text-sm font-black uppercase tracking-wider text-emerald-300">
            RAILWAY SECTION OPERATIONAL DIAGRAM (SC-KZP-01)
          </h3>
        </div>
        <div className="flex items-center gap-3 text-[11px] font-mono text-slate-400">
          <span>Axle Counters: <strong>ONLINE</strong></span>
          <span>•</span>
          <span>Interlocking: <strong>CLEAR</strong></span>
        </div>
      </div>

      {/* Schematic Track Layout (T1 to T4) */}
      <div className="overflow-x-auto pb-3 custom-scrollbar">
        <div className="min-w-[760px] space-y-4 py-2 px-3">
          
          {/* Station Headers Bar */}
          <div className="flex justify-between items-center px-4">
            {stations.map((s, idx) => (
              <div key={idx} className="text-center group">
                <div className="w-3 h-3 rounded-full bg-[#0b2545] border-2 border-emerald-400 mx-auto group-hover:scale-125 transition-transform" />
                <span className="text-[10px] font-mono font-black text-slate-200 mt-1 block">
                  {s.code}
                </span>
                <span className="text-[8px] text-slate-400 font-mono block">
                  {s.km}
                </span>
              </div>
            ))}
          </div>

          {/* Track T1 (Up Main) */}
          <div className="space-y-1 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800 relative">
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-1">
              <span className="text-emerald-400 font-bold">TRACK 1 (Up Main Line)</span>
              <span className="text-slate-500">130 km/h PSR • Line Clear</span>
            </div>
            {/* Track rail line */}
            <div className="h-2 bg-slate-700 rounded-full relative flex items-center">
              <div className="absolute left-0 right-0 h-0.5 bg-emerald-500/70" />
              {/* Train 12723 Position */}
              <div
                className="absolute left-[35%] -top-3.5 bg-blue-600 text-white text-[9px] font-black px-2 py-0.5 rounded-md flex items-center gap-1 shadow-md animate-pulse cursor-pointer"
                title="Train 12723 Telangana Express (Passing Moula Ali KM 18.4)"
              >
                <Train className="w-3 h-3" />
                <span>12723 (110 km/h)</span>
              </div>
            </div>
          </div>

          {/* Track T2 (Down Main) */}
          <div className="space-y-1 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800 relative">
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-1">
              <span className="text-emerald-400 font-bold">TRACK 2 (Down Main Line)</span>
              <span className="text-slate-500">130 km/h PSR • Line Clear</span>
            </div>
            {/* Track rail line */}
            <div className="h-2 bg-slate-700 rounded-full relative flex items-center">
              <div className="absolute left-0 right-0 h-0.5 bg-emerald-500/70" />
              {/* Train 17015 Position */}
              <div
                className="absolute left-[65%] -top-3.5 bg-blue-600 text-white text-[9px] font-black px-2 py-0.5 rounded-md flex items-center gap-1 shadow-md cursor-pointer"
                title="Train 17015 Visakha Express (Approaching Bhongir KM 47.1)"
              >
                <Train className="w-3 h-3" />
                <span>17015 (95 km/h)</span>
              </div>
            </div>
          </div>

          {/* Track T3 (Loop 1 - Caution / Defect Zone) */}
          <div className="space-y-1 bg-amber-950/20 p-2.5 rounded-xl border border-amber-800/40 relative">
            <div className="flex items-center justify-between text-[10px] font-mono text-amber-300 mb-1">
              <span className="font-bold">TRACK 3 (Loop Line 1)</span>
              <span className="text-amber-400 font-semibold">⚠ Rail defect detected at KM 142/6</span>
            </div>
            {/* Track rail line */}
            <div className="h-2 bg-slate-700 rounded-full relative flex items-center">
              <div className="absolute left-0 right-0 h-0.5 bg-amber-500/60" />
              {/* Defect Flag */}
              <div
                className="absolute left-[82%] -top-3.5 bg-amber-500 text-slate-950 text-[9px] font-black px-2 py-0.5 rounded-md flex items-center gap-1 shadow-md cursor-pointer"
                title="Micro-fissure at KM 142/6 (Speed restriction: 30 km/h)"
              >
                <AlertTriangle className="w-3 h-3 text-slate-950" />
                <span>DEFECT KM 142/6</span>
              </div>
            </div>
          </div>

          {/* Track T4 (Loop 2 - Maintenance Zone) */}
          <div className="space-y-1 bg-rose-950/20 p-2.5 rounded-xl border border-rose-800/40 relative">
            <div className="flex items-center justify-between text-[10px] font-mono text-rose-300 mb-1">
              <span className="font-bold">TRACK 4 (Loop Line 2 / Shunting)</span>
              <span className="text-rose-400 font-semibold">🔴 Emergency OHE Catenary Work in Progress</span>
            </div>
            {/* Track rail line */}
            <div className="h-2 bg-slate-700 rounded-full relative flex items-center">
              <div className="absolute left-0 right-0 h-0.5 bg-rose-500/60" />
              {/* Maintenance Block Marker */}
              <div
                className="absolute left-[18%] -top-3.5 bg-rose-600 text-white text-[9px] font-black px-2 py-0.5 rounded-md flex items-center gap-1 shadow-md cursor-pointer"
                title="Active Power Isolate (Cherlapalli Yard)"
              >
                <Wrench className="w-3 h-3 text-white" />
                <span>MAINT ZONE (OHE-88)</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Diagram Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800 text-[10px] text-slate-400 font-mono">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-blue-500" />
            <span>Train in Transit</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-amber-500" />
            <span>Caution / Defect Flag</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-rose-500" />
            <span>Active Maintenance Block</span>
          </span>
        </div>
        <span>Double Broad Gauge 1676mm • Absolute Block System</span>
      </div>

    </div>
  );
}
