import React, { useState, useEffect } from 'react';
import {
  Train,
  Wrench,
  Zap,
  Radio,
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  Maximize2,
  ArrowRight,
  Clock,
  Layers,
  Activity
} from 'lucide-react';

export default function PlannerCorridorVisualization({
  activeSection,
  onSelectTrack,
  onSelectEntity
}) {
  const [trainPositions, setTrainPositions] = useState({
    t1: 35,
    t2: 70,
    t3: 20
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTrainPositions((prev) => ({
        t1: (prev.t1 + 0.4) % 100,
        t2: (prev.t2 + 0.25) % 100,
        t3: (prev.t3 + 0.35) % 100
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const stationList = activeSection?.stations || [
    { code: 'SC', name: 'SECUNDERABAD', km: '0.0 KM' },
    { code: 'BMT', name: 'BEGUMPET', km: '5.2 KM' },
    { code: 'MLY', name: 'MOULA ALI', km: '18.4 KM' },
    { code: 'KZJ', name: 'KAZIPET', km: '132.8 KM' }
  ];

  return (
    <div className="bg-white rounded-xl border border-[#E5E0D5] shadow-xs overflow-hidden">
      
      {/* Header */}
      <div className="px-5 py-3.5 bg-[#12304A] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#0B5D3B] text-white flex items-center justify-center border border-emerald-400/40">
            <Radio className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-black tracking-tight uppercase leading-tight font-sans">
                RAILWAY SECTION CORRIDOR DIAGRAM
              </h3>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-black bg-[#0B1E2E] text-emerald-300 border border-[#1B476D]">
                {activeSection?.id || 'SC-KZP-01'}
              </span>
            </div>
            <p className="text-xs text-slate-300 font-medium">
              Simplified section control room mimic • Station junctions, track circuits, and live train positions.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>Live CTC Signaling Feed</span>
        </div>
      </div>

      {/* Corridor Diagram Canvas */}
      <div className="p-5 sm:p-6 bg-[#FAF8F3] overflow-x-auto">
        <div className="min-w-[760px] max-w-5xl mx-auto space-y-6">
          
          {/* Station Stations Row Header */}
          <div className="grid grid-cols-4 gap-4 pb-3 border-b-2 border-[#12304A]/20">
            {stationList.map((stn, idx) => (
              <div key={stn.code} className="flex flex-col items-center text-center">
                <div className="w-8 h-8 rounded-lg bg-[#12304A] text-white font-mono font-black text-xs flex items-center justify-center shadow-xs">
                  {stn.code}
                </div>
                <div className="text-xs font-black text-[#12304A] mt-1.5 uppercase tracking-tight">
                  {stn.name}
                </div>
                <div className="text-[10px] font-mono text-slate-500 font-bold">
                  {stn.km}
                </div>
              </div>
            ))}
          </div>

          {/* 4 Tracks Schematic Corridor */}
          <div className="space-y-4 py-2">
            
            {/* TRACK 1 */}
            <div
              onClick={() => onSelectTrack && onSelectTrack('T1')}
              className="p-3 bg-white rounded-lg border-2 border-emerald-300 hover:border-[#0B5D3B] transition-all cursor-pointer shadow-2xs group"
            >
              <div className="flex items-center justify-between mb-2 text-xs">
                <div className="flex items-center gap-2 font-mono font-black text-[#12304A]">
                  <span className="px-2 py-0.5 rounded bg-[#0B5D3B] text-white">T1</span>
                  <span>TRACK 1 (Up Trunk Line)</span>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-black text-[#0B5D3B]">
                  <span className="w-2 h-2 rounded-full bg-[#0B5D3B]" />
                  <span>OPERATIONAL</span>
                </span>
              </div>

              {/* Rails Bar with Moving Train */}
              <div className="relative h-6 bg-[#0B1E2E] rounded overflow-hidden flex items-center px-1">
                <div className="h-[2px] bg-emerald-400/80 w-full" />
                
                {/* Signals */}
                <span className="absolute left-4 top-1 w-2 h-2 rounded-full bg-emerald-400" title="Signal Clear" />
                <span className="absolute left-1/3 top-1 w-2 h-2 rounded-full bg-emerald-400" title="Signal Clear" />
                <span className="absolute left-2/3 top-1 w-2 h-2 rounded-full bg-emerald-400" title="Signal Clear" />
                <span className="absolute right-4 top-1 w-2 h-2 rounded-full bg-emerald-400" title="Signal Clear" />

                {/* Train 12723 Marker */}
                <div
                  style={{ left: `${Math.min(88, Math.max(6, trainPositions.t1))}%` }}
                  className="absolute -top-1 -translate-x-1/2 flex flex-col items-center z-10 transition-all duration-300"
                >
                  <div className="px-2 py-0.5 rounded bg-[#0B5D3B] text-white text-[10px] font-black shadow flex items-center gap-1 border border-emerald-300">
                    <Train className="w-3 h-3" />
                    <span>Exp 12723 (112 km/h)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* TRACK 2 */}
            <div
              onClick={() => onSelectTrack && onSelectTrack('T2')}
              className="p-3 bg-white rounded-lg border-2 border-emerald-300 hover:border-[#0B5D3B] transition-all cursor-pointer shadow-2xs group"
            >
              <div className="flex items-center justify-between mb-2 text-xs">
                <div className="flex items-center gap-2 font-mono font-black text-[#12304A]">
                  <span className="px-2 py-0.5 rounded bg-[#0B5D3B] text-white">T2</span>
                  <span>TRACK 2 (Down Trunk Line)</span>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-black text-[#0B5D3B]">
                  <span className="w-2 h-2 rounded-full bg-[#0B5D3B]" />
                  <span>OPERATIONAL</span>
                </span>
              </div>

              {/* Rails Bar with Train 17015 */}
              <div className="relative h-6 bg-[#0B1E2E] rounded overflow-hidden flex items-center px-1">
                <div className="h-[2px] bg-emerald-400/80 w-full" />
                
                <span className="absolute left-4 top-1 w-2 h-2 rounded-full bg-emerald-400" />
                <span className="absolute left-1/3 top-1 w-2 h-2 rounded-full bg-emerald-400" />
                <span className="absolute left-2/3 top-1 w-2 h-2 rounded-full bg-emerald-400" />
                <span className="absolute right-4 top-1 w-2 h-2 rounded-full bg-emerald-400" />

                <div
                  style={{ left: `${Math.min(88, Math.max(6, trainPositions.t2))}%` }}
                  className="absolute -top-1 -translate-x-1/2 flex flex-col items-center z-10 transition-all duration-300"
                >
                  <div className="px-2 py-0.5 rounded bg-[#12304A] text-white text-[10px] font-black shadow flex items-center gap-1 border border-cyan-300">
                    <Train className="w-3 h-3 text-cyan-300" />
                    <span>Exp 17015 (95 km/h)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* TRACK 3 */}
            <div
              onClick={() => onSelectTrack && onSelectTrack('T3')}
              className="p-3 bg-white rounded-lg border-2 border-amber-400 hover:border-amber-600 transition-all cursor-pointer shadow-2xs group"
            >
              <div className="flex items-center justify-between mb-2 text-xs">
                <div className="flex items-center gap-2 font-mono font-black text-[#12304A]">
                  <span className="px-2 py-0.5 rounded bg-[#D97706] text-white">T3</span>
                  <span>TRACK 3 (Middle Loop / OHE Section)</span>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-black text-[#D97706]">
                  <span className="w-2 h-2 rounded-full bg-[#D97706]" />
                  <span>INSPECTION REQUIRED</span>
                </span>
              </div>

              {/* Rails Bar with Maintenance Possession Window */}
              <div className="relative h-6 bg-[#0B1E2E] rounded overflow-hidden flex items-center px-1">
                <div className="h-[2px] bg-amber-400/80 w-full" />
                
                <span className="absolute left-4 top-1 w-2 h-2 rounded-full bg-amber-400" />
                <span className="absolute left-1/3 top-1 w-2 h-2 rounded-full bg-amber-400" />
                <span className="absolute right-4 top-1 w-2 h-2 rounded-full bg-emerald-400" />

                {/* Maintenance Possession Box */}
                <div className="absolute left-[40%] w-[35%] h-full bg-amber-500/30 border-x-2 border-amber-500 flex items-center justify-center">
                  <span className="text-[9px] font-black bg-[#D97706] text-white px-2 py-0.5 rounded shadow flex items-center gap-1">
                    <Wrench className="w-2.5 h-2.5" />
                    <span>Inspection Zone (KM 28.2)</span>
                  </span>
                </div>

                {/* Train 17645 */}
                <div
                  style={{ left: `${Math.min(35, Math.max(6, trainPositions.t3))}%` }}
                  className="absolute -top-1 -translate-x-1/2 flex flex-col items-center z-10 transition-all duration-300"
                >
                  <div className="px-2 py-0.5 rounded bg-amber-600 text-white text-[10px] font-black shadow flex items-center gap-1 border border-amber-200">
                    <Train className="w-3 h-3" />
                    <span>Exp 17645</span>
                  </div>
                </div>
              </div>
            </div>

            {/* TRACK 4 */}
            <div
              onClick={() => onSelectTrack && onSelectTrack('T4')}
              className="p-3 bg-white rounded-lg border-2 border-rose-400 hover:border-rose-600 transition-all cursor-pointer shadow-2xs group"
            >
              <div className="flex items-center justify-between mb-2 text-xs">
                <div className="flex items-center gap-2 font-mono font-black text-[#12304A]">
                  <span className="px-2 py-0.5 rounded bg-[#DC2626] text-white">T4</span>
                  <span>TRACK 4 (Goods / Catenary Feeder)</span>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-black text-[#DC2626]">
                  <span className="w-2 h-2 rounded-full bg-[#DC2626] animate-pulse" />
                  <span>MAINTENANCE REQUIRED</span>
                </span>
              </div>

              {/* Rails Bar with Electrical Defect / Red Flag */}
              <div className="relative h-6 bg-[#0B1E2E] rounded overflow-hidden flex items-center px-1">
                <div className="h-[2px] bg-rose-500/80 w-full" />
                
                <span className="absolute left-4 top-1 w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                <span className="absolute left-1/2 top-1 w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                <span className="absolute right-4 top-1 w-2 h-2 rounded-full bg-rose-500 animate-pulse" />

                {/* Electrical Fault Zone */}
                <div className="absolute left-[20%] w-[50%] h-full bg-rose-600/35 border-x-2 border-rose-600 flex items-center justify-center">
                  <span className="text-[9px] font-black bg-[#DC2626] text-white px-2 py-0.5 rounded shadow flex items-center gap-1">
                    <AlertOctagon className="w-2.5 h-2.5" />
                    <span>Electrical Circuit Abnormality • 3 Trains Affected</span>
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Footer Instruction */}
          <div className="flex items-center justify-between pt-2 text-xs text-slate-600 font-semibold border-t border-[#E5E0D5]">
            <span>Click any track above to open the detailed operational dossier and notify department.</span>
            <span className="text-[#0B5D3B] font-bold">Interactive Control View</span>
          </div>

        </div>
      </div>

    </div>
  );
}
