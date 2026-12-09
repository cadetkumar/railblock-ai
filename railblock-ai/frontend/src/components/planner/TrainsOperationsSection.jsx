import React, { useState } from 'react';
import {
  Train,
  Clock,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Radio,
  Layers,
  Wrench,
  ChevronRight,
  Filter
} from 'lucide-react';

export default function TrainsOperationsSection({
  trains = [],
  sectionCode = 'SC-KZP-01',
  onSelectTrain,
  timelineSlots = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00']
}) {
  const [filter, setFilter] = useState('all');
  const [selectedTrainId, setSelectedTrainId] = useState(null);

  const filteredTrains = trains.filter((t) => {
    if (filter === 'running') return t.status.toLowerCase() === 'running';
    if (filter === 'delayed') return t.status.toLowerCase() === 'delayed' || t.status.toLowerCase() === 'warning';
    return true;
  });

  // Track lines for visual timeline (Tracks 1 to 4)
  const trackTimelineData = [
    {
      track: 'TRACK 1',
      trackCode: 'T1',
      items: [
        {
          id: '12723',
          label: 'TRAIN 12723 (Telangana Exp)',
          fromTime: '10:15',
          toTime: '11:45',
          type: 'train',
          left: '5%',
          width: '32%',
          color: 'bg-[#0B5D3B] text-white border-emerald-400',
          conflict: false
        },
        {
          id: '12760',
          label: 'TRAIN 12760 (Charminar Exp)',
          fromTime: '12:15',
          toTime: '13:40',
          type: 'train',
          left: '42%',
          width: '28%',
          color: 'bg-[#0B5D3B] text-white border-emerald-400',
          conflict: false
        }
      ]
    },
    {
      track: 'TRACK 2',
      trackCode: 'T2',
      items: [
        {
          id: '17015',
          label: 'TRAIN 17015 (Visakha Exp)',
          fromTime: '10:28',
          toTime: '11:35',
          type: 'train',
          left: '10%',
          width: '26%',
          color: 'bg-[#0B5D3B] text-white border-emerald-400',
          conflict: false
        },
        {
          id: '20833',
          label: 'TRAIN 20833 (Vande Bharat)',
          fromTime: '13:00',
          toTime: '14:15',
          type: 'train',
          left: '55%',
          width: '24%',
          color: 'bg-[#12304A] text-white border-cyan-400',
          conflict: false
        }
      ]
    },
    {
      track: 'TRACK 3',
      trackCode: 'T3',
      items: [
        {
          id: '17645',
          label: 'TRAIN 17645 (Circar Exp)',
          fromTime: '11:05',
          toTime: '12:30',
          type: 'train',
          left: '20%',
          width: '30%',
          color: 'bg-[#D97706] text-white border-amber-300',
          conflict: false
        },
        {
          id: 'CONF-T3',
          label: 'MAINTENANCE (14:00 - 15:30)',
          fromTime: '14:00',
          toTime: '15:30',
          type: 'maintenance',
          left: '68%',
          width: '28%',
          color: 'bg-[#DC2626] text-white border-rose-300 animate-pulse',
          conflict: true
        }
      ]
    },
    {
      track: 'TRACK 4',
      trackCode: 'T4',
      items: [
        {
          id: 'M-T4',
          label: 'ELECTRICAL REPAIR (09:40 - 11:30)',
          fromTime: '09:40',
          toTime: '11:30',
          type: 'maintenance',
          left: '0%',
          width: '30%',
          color: 'bg-rose-800 text-white border-rose-400',
          conflict: false
        },
        {
          id: 'BOXN',
          label: 'GOODS COAL RAKE (13:10 - 14:50)',
          fromTime: '13:10',
          toTime: '14:50',
          type: 'train',
          left: '52%',
          width: '34%',
          color: 'bg-slate-700 text-slate-100 border-slate-500',
          conflict: false
        }
      ]
    }
  ];

  return (
    <div className="bg-white rounded-xl border border-[#E5E0D5] shadow-xs overflow-hidden">
      
      {/* Header */}
      <div className="px-5 py-3.5 bg-[#12304A] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#0B5D3B] text-white flex items-center justify-center border border-emerald-400/40">
            <Train className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-black tracking-tight uppercase leading-tight font-sans">
              TRAIN MOVEMENT — TODAY
            </h3>
            <p className="text-xs text-slate-300 font-medium">
              Live and scheduled train movement through your section.
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-1.5 bg-[#0B1E2E] p-1 rounded-lg border border-[#1B476D]/60 text-xs">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded font-bold transition-all cursor-pointer ${
              filter === 'all'
                ? 'bg-[#0B5D3B] text-white shadow-2xs'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            All Trains ({trains.length})
          </button>
          <button
            onClick={() => setFilter('running')}
            className={`px-3 py-1 rounded font-bold transition-all cursor-pointer ${
              filter === 'running'
                ? 'bg-[#0B5D3B] text-white shadow-2xs'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Running
          </button>
          <button
            onClick={() => setFilter('delayed')}
            className={`px-3 py-1 rounded font-bold transition-all cursor-pointer ${
              filter === 'delayed'
                ? 'bg-amber-600 text-white shadow-2xs'
                : 'text-slate-300 hover:text-amber-300'
            }`}
          >
            Delayed
          </button>
        </div>
      </div>

      {/* 1. Railway Timetable Style Table (HERO) */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse font-sans">
          <thead>
            <tr className="bg-[#F7F5EF] text-[#12304A] border-b border-[#E5E0D5] font-black uppercase text-[11px] tracking-wider">
              <th className="py-3 px-4">Train</th>
              <th className="py-3 px-4">From</th>
              <th className="py-3 px-4">Destination</th>
              <th className="py-3 px-3 text-center font-mono">Arrival</th>
              <th className="py-3 px-3 text-center font-mono">Departure</th>
              <th className="py-3 px-3 text-center">Track</th>
              <th className="py-3 px-4 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E0D5]">
            {filteredTrains.map((train) => {
              const isSelected = selectedTrainId === train.trainNo;
              const isDelayed = train.status.toLowerCase() === 'delayed' || train.status.toLowerCase() === 'warning';

              return (
                <tr
                  key={train.trainNo}
                  onClick={() => {
                    setSelectedTrainId(train.trainNo);
                    if (onSelectTrain) onSelectTrain(train);
                  }}
                  className={`transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#EBF4F0] font-bold'
                      : 'hover:bg-[#FAF8F3]'
                  }`}
                >
                  {/* Train */}
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-black text-sm text-[#12304A]">
                        {train.trainNo}
                      </span>
                      {train.name && (
                        <span className="text-[11px] text-slate-600 font-semibold hidden md:inline">
                          • {train.name}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* From */}
                  <td className="py-3 px-4 font-bold text-slate-800">
                    {train.from || train.origin || 'Hyderabad'}
                  </td>

                  {/* Destination */}
                  <td className="py-3 px-4 font-bold text-slate-800">
                    {train.destination || train.to || 'New Delhi'}
                  </td>

                  {/* Arrival */}
                  <td className="py-3 px-3 text-center font-mono font-black text-slate-700">
                    {train.arrival || train.time || '10:15'}
                  </td>

                  {/* Departure */}
                  <td className="py-3 px-3 text-center font-mono font-black text-[#12304A]">
                    {train.departure || '10:20'}
                  </td>

                  {/* Track */}
                  <td className="py-3 px-3 text-center">
                    <span className="inline-block px-2.5 py-0.5 rounded font-mono font-black text-xs bg-[#12304A] text-white border border-[#1B476D]">
                      {train.track || 'T1'}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-black border ${
                        isDelayed
                          ? 'bg-amber-100 text-amber-900 border-amber-300'
                          : 'bg-[#EBF4F0] text-[#0B5D3B] border-emerald-300'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isDelayed ? 'bg-[#D97706]' : 'bg-[#0B5D3B]'
                        }`}
                      />
                      <span>{train.status}</span>
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* 2. Horizontal Railway Movement Visual Timeline */}
      <div className="p-4 sm:p-5 bg-[#0B1E2E] text-white border-t border-[#E5E0D5]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 pb-2 border-b border-[#1B476D]/60">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-black uppercase tracking-wider text-emerald-400">
              TRAIN MOVEMENT VISUAL TIMELINE
            </span>
            <span className="text-[10px] text-slate-400 font-mono">
              (Live Section Occupancy)
            </span>
          </div>
          <span className="text-[10px] font-mono text-slate-400">
            TIME WINDOW: 10:00 — 15:00 IST
          </span>
        </div>

        {/* Time Grid Header */}
        <div className="min-w-[640px] overflow-x-auto select-none space-y-2.5">
          <div className="grid grid-cols-12 gap-1 text-[11px] font-mono text-slate-400 pb-1 border-b border-[#1B476D]/40">
            <div className="col-span-2 font-sans font-bold text-slate-300 text-[10px] uppercase">
              TRACK
            </div>
            <div className="col-span-10 grid grid-cols-6 text-center">
              {timelineSlots.map((time, idx) => (
                <div key={idx} className="font-bold">
                  {time}
                </div>
              ))}
            </div>
          </div>

          {/* Timeline Tracks Rows */}
          <div className="space-y-2">
            {trackTimelineData.map((row) => (
              <div key={row.trackCode} className="grid grid-cols-12 gap-1 items-center">
                
                {/* Track Code Label */}
                <div className="col-span-2 flex items-center gap-1.5 pr-2">
                  <span className="font-mono font-black text-xs text-white bg-[#12304A] px-2 py-1 rounded border border-[#1B476D] w-full text-center">
                    {row.track}
                  </span>
                </div>

                {/* Track Lane Bar */}
                <div className="col-span-10 h-7 bg-[#07131D] rounded relative p-1 border border-[#1B476D]/60 flex items-center overflow-hidden">
                  {/* Grid Lines */}
                  <div className="absolute inset-0 grid grid-cols-6 divide-x divide-[#1B476D]/40 pointer-events-none" />

                  {/* Elements */}
                  {row.items.map((item) => (
                    <div
                      key={item.id}
                      style={{ left: item.left, width: item.width }}
                      className={`absolute top-1 bottom-1 rounded px-2 flex items-center justify-between text-[10px] font-extrabold shadow border transition-all ${item.color}`}
                    >
                      <span className="truncate flex items-center gap-1">
                        {item.type === 'maintenance' ? (
                          <Wrench className="w-3 h-3 shrink-0" />
                        ) : (
                          <Train className="w-3 h-3 shrink-0" />
                        )}
                        <span className="truncate">{item.label}</span>
                      </span>
                      <ArrowRight className="w-3 h-3 shrink-0 ml-1 opacity-75" />
                    </div>
                  ))}
                </div>

              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-[10px] text-slate-400 border-t border-[#1B476D]/40 mt-3">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#0B5D3B] border border-emerald-400" />
                <span>Scheduled Train Run</span>
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#D97706] border border-amber-300" />
                <span>Delayed Train</span>
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#DC2626] border border-rose-300" />
                <span>Maintenance / Conflict Zone</span>
              </span>
            </div>
            <span className="font-mono text-emerald-400">
              Synchronized with Section Telemetry
            </span>
          </div>

        </div>
      </div>

    </div>
  );
}
