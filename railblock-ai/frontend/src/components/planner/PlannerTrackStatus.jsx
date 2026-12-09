import React, { useState } from 'react';
import {
  SlidersHorizontal,
  Train,
  Wrench,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Zap,
  Radio,
  ChevronRight,
  ShieldCheck,
  Eye
} from 'lucide-react';
import TrackDetailModal from './TrackDetailModal';

export default function PlannerTrackStatus({ onSelectTrack }) {
  const [selectedTrackDetail, setSelectedTrackDetail] = useState(null);

  const tracks = [
    {
      id: 'T1',
      name: 'TRACK 1 (Up Main Line)',
      status: 'Operational',
      currentTrain: '12723 (Telangana Exp)',
      nextTrain: '12760 (Charminar Exp)',
      condition: 'Good (TGI: 89)',
      maintenance: 'None (Clear Passage)',
      issue: 'None',
      lastInspection: '08 Sep 2026 (USFD Scan Clear)',
      responsibleDept: 'Track / Engineering'
    },
    {
      id: 'T2',
      name: 'TRACK 2 (Down Main Line)',
      status: 'Operational',
      currentTrain: '17015 (Visakha Exp)',
      nextTrain: '20833 (Vande Bharat SF)',
      condition: 'Good (TGI: 86)',
      maintenance: 'None (Line Clear)',
      issue: 'None',
      lastInspection: '07 Sep 2026 (Geometry Test Clear)',
      responsibleDept: 'Track / Engineering'
    },
    {
      id: 'T3',
      name: 'TRACK 3 (Loop Line 1)',
      status: 'Inspection Required',
      currentTrain: '17645 (Tirupati Exp - Loop Pass)',
      nextTrain: 'BOXN-88 (Coal Freight Rake)',
      condition: 'Attention Needed (TGI: 72)',
      maintenance: 'Proposed Block #BR-1024 (Awaiting Admin)',
      issue: 'Rail defect (Micro-fissure at KM 142/6)',
      lastInspection: '09 Sep 2026 (Defect Flagged)',
      responsibleDept: 'Track / Engineering & OHE'
    },
    {
      id: 'T4',
      name: 'TRACK 4 (Loop Line 2 / Shunting)',
      status: 'Maintenance',
      currentTrain: '12728 (Godavari Exp - 30 km/h Caution)',
      nextTrain: 'BCNHL-04 (Grain Freight Goods)',
      condition: 'Caution Order in Effect (TGI: 68)',
      maintenance: 'Emergency OHE Catenary Restoration',
      issue: 'Electrical equipment (OHE Catenary tension drop)',
      lastInspection: '10 Sep 2026, 06:30 (Power Isolate Active)',
      responsibleDept: 'OHE / Traction'
    }
  ];

  const getStatusPill = (status) => {
    if (status === 'Operational') {
      return 'bg-emerald-100 text-emerald-900 border-emerald-300 font-extrabold';
    }
    if (status.includes('Inspection')) {
      return 'bg-amber-100 text-amber-950 border-amber-300 font-extrabold animate-pulse';
    }
    return 'bg-rose-100 text-rose-900 border-rose-300 font-extrabold';
  };

  const handleTrackClick = (trk) => {
    setSelectedTrackDetail(trk.id);
    if (onSelectTrack) onSelectTrack(trk.id);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      
      {/* Header */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-[#0b2545] via-[#0f4833] to-[#071a12] text-white flex items-center justify-between">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black tracking-tight uppercase">
              TRACK STATUS (SC-KZP-01)
            </h3>
          </div>
          <p className="text-xs text-slate-200 font-medium">
            Compact operational layout for running lines T1, T2 and loop sidings T3, T4.
          </p>
        </div>

        <span className="text-[11px] font-mono text-emerald-300 font-bold bg-emerald-950/80 px-2.5 py-1 rounded-lg border border-emerald-800">
          4 TRACKS MONITORED
        </span>
      </div>

      {/* Grid of 4 Compact Track Control Cards (Section 8) */}
      <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {tracks.map((trk) => {
          const isClear = trk.status === 'Operational';
          const isInspection = trk.status.includes('Inspection');
          const isMaintenance = trk.status.includes('Maintenance');

          return (
            <div
              key={trk.id}
              onClick={() => handleTrackClick(trk)}
              className={`p-4 rounded-xl border transition-all cursor-pointer hover:shadow-md flex flex-col justify-between space-y-3 ${
                isClear
                  ? 'bg-white border-slate-200 hover:border-[#0f4833]'
                  : isInspection
                  ? 'bg-amber-50/40 border-amber-300 hover:border-amber-500'
                  : 'bg-rose-50/40 border-rose-300 hover:border-rose-500'
              }`}
            >
              {/* Card Top */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className={`px-2.5 py-1 rounded font-mono font-black text-sm text-white ${
                    isClear ? 'bg-[#0f4833]' : isInspection ? 'bg-amber-600' : 'bg-rose-600'
                  }`}>
                    {trk.id}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] border ${getStatusPill(trk.status)}`}>
                    ● {trk.status}
                  </span>
                </div>

                <h4 className="text-xs font-black text-slate-900 mt-2">
                  {trk.name}
                </h4>

                {/* Compact Railway Layout Fields */}
                <div className="mt-2.5 space-y-1.5 text-xs">
                  <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Current Train</span>
                    <strong className="text-slate-900 text-xs truncate block font-mono">{trk.currentTrain}</strong>
                  </div>

                  <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Next Train</span>
                    <strong className="text-blue-900 text-xs truncate block font-mono">{trk.nextTrain}</strong>
                  </div>

                  <div className="text-[11px] text-slate-600 pt-1 space-y-0.5">
                    <div>Condition: <strong className="text-slate-900">{trk.condition}</strong></div>
                    {trk.issue !== 'None' && (
                      <div className="text-rose-700 font-bold">
                        Issue: {trk.issue}
                      </div>
                    )}
                    <div>Dept: <strong className="text-slate-800">{trk.responsibleDept}</strong></div>
                    <div className="text-[10px] text-slate-400">Last: {trk.lastInspection}</div>
                  </div>
                </div>
              </div>

              {/* Bottom Trigger */}
              <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between text-xs">
                <span className="text-[11px] font-bold text-[#0f4833]">Inspect Track Dossier</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#0f4833]" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Track Detail Modal */}
      <TrackDetailModal
        isOpen={!!selectedTrackDetail}
        onClose={() => setSelectedTrackDetail(null)}
        trackId={selectedTrackDetail}
        activeSectionId="SC-KZP-01"
      />

    </div>
  );
}
