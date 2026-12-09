import React, { useState } from 'react';
import {
  Train,
  Clock,
  AlertTriangle,
  CheckCircle2,
  SlidersHorizontal,
  MapPin,
  ArrowRight,
  ShieldAlert,
  Search,
  Filter
} from 'lucide-react';

export default function TrainMovementModule({ onSelectTrain }) {
  const [trains, setTrains] = useState([
    {
      trainNo: '12723',
      name: 'Telangana Express',
      route: 'Hyderabad → New Delhi',
      section: 'SC-KZP-01',
      track: 'T3',
      arrivalTime: '14:45',
      speed: '110 km/h',
      status: 'On Time',
      impact: 'Potential conflict with proposed Track T3 Block (#BR-1024)',
      impactType: 'warning'
    },
    {
      trainNo: '17015',
      name: 'Visakha Express',
      route: 'Secunderabad → Vijayawada',
      section: 'SC-KZP-01',
      track: 'T3',
      arrivalTime: '15:05',
      speed: '95 km/h',
      status: 'On Time',
      impact: 'No conflict (Cleared slot buffer)',
      impactType: 'clear'
    },
    {
      trainNo: '12704',
      name: 'Falaknuma Express',
      route: 'Secunderabad → Howrah',
      section: 'SC-KZP-01',
      track: 'T2',
      arrivalTime: '14:15',
      speed: '105 km/h',
      status: 'On Time',
      impact: 'Line clear on Down Main',
      impactType: 'clear'
    },
    {
      trainNo: '20834',
      name: 'Vande Bharat Express',
      route: 'Secunderabad → Visakhapatnam',
      section: 'SC-KZP-01',
      track: 'T1',
      arrivalTime: '15:00',
      speed: '130 km/h (PSR)',
      status: 'On Time (High Priority)',
      impact: 'Priority passage cleared on Track T1',
      impactType: 'clear'
    },
    {
      trainNo: '12728',
      name: 'Godavari Express',
      route: 'Hyderabad → Visakhapatnam',
      section: 'HYD-SC-01',
      track: 'T4',
      arrivalTime: '17:15',
      speed: '30 km/h Caution',
      status: 'Delayed 10m',
      impact: 'Caution order issued due to Track T4 catenary work',
      impactType: 'caution'
    }
  ]);

  const [filter, setFilter] = useState('ALL');

  const filteredTrains = trains.filter((t) => {
    if (filter === 'IMPACTED') return t.impactType === 'warning' || t.impactType === 'caution';
    if (filter === 'CLEAR') return t.impactType === 'clear';
    return true;
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      
      {/* Header */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-[#0b2545] via-[#0f4833] to-[#071a12] text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-500/20 border border-blue-400/40 flex items-center justify-center text-blue-300">
              <Train className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black tracking-tight uppercase">
              TRAIN MOVEMENT (OPERATIONALLY RELEVANT)
            </h3>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-blue-400 text-slate-950 border border-blue-300">
              FOIS & NTES SYNCED
            </span>
          </div>
          <p className="text-xs text-slate-200 font-medium">
            Displays only trains intersecting with proposed or active maintenance block zones.
          </p>
        </div>

        {/* Filter */}
        <div className="flex items-center gap-1.5 bg-white/10 p-1 rounded-lg border border-white/20 text-xs">
          {['ALL', 'IMPACTED', 'CLEAR'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-2.5 py-1 rounded font-bold transition-all cursor-pointer ${
                filter === tab
                  ? 'bg-emerald-400 text-slate-950 font-black'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Table / List */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px] tracking-wider">
            <tr>
              <th className="p-3 pl-5">Train No. & Name</th>
              <th className="p-3">Route & Section</th>
              <th className="p-3">Track</th>
              <th className="p-3">Arrival / Pass</th>
              <th className="p-3">Speed / Status</th>
              <th className="p-3 pr-5">Operational Impact</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
            {filteredTrains.map((train) => {
              const isWarning = train.impactType === 'warning';
              const isCaution = train.impactType === 'caution';

              return (
                <tr
                  key={train.trainNo}
                  className={`hover:bg-slate-50/80 transition-colors ${
                    isWarning ? 'bg-rose-50/25' : isCaution ? 'bg-amber-50/20' : ''
                  }`}
                >
                  <td className="p-3 pl-5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-black text-slate-900 bg-slate-100 px-2 py-0.5 rounded border border-slate-300">
                        {train.trainNo}
                      </span>
                      <strong className="text-slate-900">{train.name}</strong>
                    </div>
                  </td>

                  <td className="p-3">
                    <div className="text-slate-900 font-semibold">{train.route}</div>
                    <div className="text-[10px] font-mono text-slate-500">Sec: {train.section}</div>
                  </td>

                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded bg-[#0f4833] text-white font-mono font-black text-xs">
                      {train.track}
                    </span>
                  </td>

                  <td className="p-3 font-mono font-bold text-slate-900">
                    {train.arrivalTime}
                  </td>

                  <td className="p-3">
                    <div className="font-semibold text-slate-800">{train.status}</div>
                    <div className="text-[10px] text-slate-500">{train.speed}</div>
                  </td>

                  <td className="p-3 pr-5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                        isWarning
                          ? 'bg-rose-100 text-rose-900 border-rose-300'
                          : isCaution
                          ? 'bg-amber-100 text-amber-900 border-amber-300'
                          : 'bg-emerald-100 text-emerald-900 border-emerald-300'
                      }`}
                    >
                      {isWarning ? (
                        <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                      ) : (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      )}
                      <span>{train.impact}</span>
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="p-3 bg-slate-50 border-t border-slate-200 text-center text-[11px] text-slate-500 font-medium">
        Train movements are filtered strictly for corridor block decision support. Full timetable in NTES live gateway.
      </div>

    </div>
  );
}
