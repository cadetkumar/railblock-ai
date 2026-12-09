import React, { useState } from 'react';
import {
  SlidersHorizontal,
  Wrench,
  Train,
  CheckCircle2,
  AlertTriangle,
  Zap,
  Eye,
  ChevronRight,
  ShieldCheck,
  Radio
} from 'lucide-react';
import TrackDetailModal from './TrackDetailModal';

export default function TrackStatusModule() {
  const [tracks, setTracks] = useState([
    {
      id: 'T1',
      name: 'Track 1 (Up Main Line)',
      section: 'SC-KZP-01',
      status: 'Operational',
      responsibleDept: 'Track / Engineering',
      activeBlock: 'None (Line Clear)',
      tgiScore: '89 / 100',
      railTemp: '41°C',
      usfdStatus: 'USFD Scanned (Clear)',
      ballastCushion: '300 mm',
      currentMaintenance: 'No active maintenance. Track free for express trains up to 130 km/h.',
      affectedTrainsSummary: 'Vande Bharat 20834, Telangana Exp (Down link)'
    },
    {
      id: 'T2',
      name: 'Track 2 (Down Main Line)',
      section: 'SC-KZP-01',
      status: 'Operational',
      responsibleDept: 'Track / Engineering',
      activeBlock: 'None (Line Clear)',
      tgiScore: '86 / 100',
      railTemp: '42°C',
      usfdStatus: 'USFD Scanned (Clear)',
      ballastCushion: '290 mm',
      currentMaintenance: 'Regular traffic flow. Interlocking functioning normally.',
      affectedTrainsSummary: 'Falaknuma Exp 12704, Charminar Exp 12760'
    },
    {
      id: 'T3',
      name: 'Track 3 (Loop Line 1)',
      section: 'SC-KZP-01',
      status: 'Inspection Required',
      responsibleDept: 'Track / Engineering & OHE',
      activeBlock: 'Block Request #BR-1024 Pending Review',
      tgiScore: '72 / 100',
      railTemp: '44°C',
      usfdStatus: 'Micro-fissure scan required at KM 142/6',
      ballastCushion: '260 mm',
      currentMaintenance: 'Pending Admin approval for 15:20 – 16:30 maintenance window.',
      affectedTrainsSummary: 'Telangana Exp 12723, Visakha Exp 17015'
    },
    {
      id: 'T4',
      name: 'Track 4 (Loop Line 2 / Shunting)',
      section: 'SC-KZP-01',
      status: 'Maintenance / Electrical Fault',
      responsibleDept: 'OHE / Traction',
      activeBlock: 'Emergency Power Isolation Active',
      tgiScore: '68 / 100',
      railTemp: '40°C',
      usfdStatus: 'Pending post-repair audit',
      ballastCushion: '250 mm',
      currentMaintenance: 'OHE catenary wire tension dropped. Tower Wagon deployed.',
      affectedTrainsSummary: 'Godavari Exp 12728, Goods BCNHL rake'
    }
  ]);

  const [selectedTrack, setSelectedTrack] = useState(null);

  const getStatusBadge = (status) => {
    if (status.includes('Operational')) {
      return 'bg-emerald-100 text-emerald-900 border-emerald-300';
    }
    if (status.includes('Inspection')) {
      return 'bg-amber-100 text-amber-950 border-amber-300';
    }
    return 'bg-rose-100 text-rose-900 border-rose-300';
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      
      {/* Header */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-[#0b2545] via-[#0f4833] to-[#071a12] text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black tracking-tight uppercase">
              TRACK CONDITION & STATUS (SC-KZP-01)
            </h3>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-emerald-400 text-slate-950 border border-emerald-300">
              4 RUNNING TRACKS
            </span>
          </div>
          <p className="text-xs text-slate-200 font-medium">
            Inspect individual track geometry, maintenance status, active corridor blocks, and affected trains.
          </p>
        </div>
      </div>

      {/* Grid of Track Cards */}
      <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {tracks.map((trk) => {
          const isClear = trk.status.includes('Operational');
          const isWarning = trk.status.includes('Inspection');
          const isCritical = trk.status.includes('Maintenance') || trk.status.includes('Fault');

          return (
            <div
              key={trk.id}
              onClick={() => setSelectedTrack(trk)}
              className={`p-4 rounded-xl border transition-all cursor-pointer hover:shadow-md flex flex-col justify-between space-y-3 ${
                isClear
                  ? 'bg-white border-slate-200 hover:border-emerald-600'
                  : isWarning
                  ? 'bg-amber-50/40 border-amber-300 hover:border-amber-500'
                  : 'bg-rose-50/40 border-rose-300 hover:border-rose-500'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className={`px-2.5 py-1 rounded font-mono font-black text-sm text-white ${
                    isClear ? 'bg-[#0f4833]' : isWarning ? 'bg-amber-600' : 'bg-rose-600'
                  }`}>
                    {trk.id}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold border ${getStatusBadge(trk.status)}`}>
                    ● {trk.status}
                  </span>
                </div>

                <h4 className="text-xs font-black text-slate-900 mt-2">
                  {trk.name}
                </h4>

                <div className="text-[11px] text-slate-600 mt-1 space-y-1">
                  <div>TGI Score: <strong className="text-slate-900 font-mono">{trk.tgiScore}</strong></div>
                  <div>Dept: <strong className="text-slate-800">{trk.responsibleDept}</strong></div>
                  <div className="text-[10px] font-mono text-slate-500 mt-1 truncate">
                    Block: {trk.activeBlock}
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between text-xs">
                <span className="text-[11px] font-bold text-[#0f4833]">Open Dossier</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#0f4833]" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Track Detail Modal */}
      <TrackDetailModal
        isOpen={!!selectedTrack}
        onClose={() => setSelectedTrack(null)}
        track={selectedTrack}
      />

    </div>
  );
}
