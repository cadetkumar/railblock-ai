import React, { useState } from 'react';
import {
  Train,
  Clock,
  ArrowRight,
  Filter,
  CheckCircle2,
  AlertTriangle,
  Radio,
  ChevronRight
} from 'lucide-react';

export default function TrainScheduleTable({ onViewFullSchedule, onSelectTrain }) {
  const [filter, setFilter] = useState('all');

  const trains = [
    {
      id: 'EXP-12723',
      time: '14:00',
      trainNo: '12723',
      name: 'Telangana Express',
      type: 'Superfast',
      section: 'A-B',
      sectionName: 'Secunderabad ⇄ Moula Ali',
      speed: '112 km/h',
      status: 'Running',
      statusType: 'running',
      statusColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      statusDot: 'bg-emerald-500'
    },
    {
      id: 'PAS-17011',
      time: '14:30',
      trainNo: '17011',
      name: 'Kazipet Passenger',
      type: 'Passenger',
      section: 'A-B',
      sectionName: 'Secunderabad ⇄ Moula Ali',
      speed: '58 km/h',
      status: 'Warning',
      statusType: 'warning',
      statusColor: 'bg-amber-100 text-amber-900 border-amber-300',
      statusDot: 'bg-amber-500',
      note: 'Headway Regulation'
    },
    {
      id: 'EXP-12725',
      time: '15:00',
      trainNo: '12725',
      name: 'Dakshin SF Express',
      type: 'Superfast',
      section: 'B-C',
      sectionName: 'Moula Ali ⇄ Cherlapalli',
      speed: '105 km/h',
      status: 'Running',
      statusType: 'running',
      statusColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      statusDot: 'bg-emerald-500'
    },
    {
      id: 'VB-20833',
      time: '15:45',
      trainNo: '20833',
      name: 'Vande Bharat Express',
      type: 'Semi-High Speed',
      section: 'C-D',
      sectionName: 'Cherlapalli ⇄ Kazipet',
      speed: '130 km/h',
      status: 'On Time',
      statusType: 'running',
      statusColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      statusDot: 'bg-emerald-500'
    },
    {
      id: 'FRT-BOXN',
      time: '16:15',
      trainNo: 'BOXN-92',
      name: 'Goods Freight Loop',
      type: 'Freight',
      section: 'C-D',
      sectionName: 'Cherlapalli Yard Loop',
      speed: '65 km/h',
      status: 'Siding Wait',
      statusType: 'siding',
      statusColor: 'bg-blue-100 text-blue-800 border-blue-300',
      statusDot: 'bg-blue-500'
    }
  ];

  const filteredTrains = trains.filter((t) => {
    if (filter === 'express') return t.type.includes('Express') || t.type.includes('Superfast');
    if (filter === 'warning') return t.statusType === 'warning';
    return true;
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col h-full">
      {/* Header */}
      <div className="px-4 py-3 bg-[#0b2545] text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-white/10 flex items-center justify-center text-emerald-300">
            <Train className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-extrabold tracking-tight uppercase">
              Train Schedule & Live Timetable
            </h3>
            <span className="text-[10px] text-slate-300 font-medium">
              Real-Time Section Occupancy Telemetry
            </span>
          </div>
        </div>

        <button
          onClick={onViewFullSchedule}
          className="text-[11px] font-bold text-emerald-300 hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
        >
          <span>View Full Schedule</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Table Container */}
      <div className="flex-1 overflow-x-auto select-none">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
              <th className="py-2.5 px-3">TIME</th>
              <th className="py-2.5 px-3">TRAIN</th>
              <th className="py-2.5 px-3">SECTION</th>
              <th className="py-2.5 px-3 text-right">STATUS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium">
            {filteredTrains.map((train) => (
              <tr
                key={train.id}
                onClick={() => onSelectTrain && onSelectTrain(train)}
                className="hover:bg-slate-50/80 transition-colors cursor-pointer group"
              >
                {/* Time */}
                <td className="py-2.5 px-3 font-mono font-bold text-slate-900 whitespace-nowrap">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <span>{train.time}</span>
                  </div>
                </td>

                {/* Train Name & Number */}
                <td className="py-2.5 px-3">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#0b2545] group-hover:text-[#0f4833] transition-colors whitespace-nowrap">
                      {train.name}
                    </span>
                    <span className="text-[10px] font-mono px-1.5 py-0.2 bg-slate-100 text-slate-600 rounded">
                      #{train.trainNo}
                    </span>
                  </div>
                </td>

                {/* Section */}
                <td className="py-2.5 px-3">
                  <div className="flex items-center gap-1.5">
                    <span className="px-1.5 py-0.5 rounded font-black text-[10px] bg-[#0b2545]/10 text-[#0b2545]">
                      {train.section}
                    </span>
                    <span className="text-[11px] text-slate-500 hidden sm:inline truncate max-w-[140px]">
                      {train.sectionName}
                    </span>
                  </div>
                </td>

                {/* Status */}
                <td className="py-2.5 px-3 text-right whitespace-nowrap">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${train.statusColor}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${train.statusDot}`} />
                    <span>{train.status}</span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="p-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs">
        <span className="text-[10px] text-slate-500">
          Source: FOIS & COA (Control Office Application)
        </span>
        <button
          onClick={onViewFullSchedule}
          className="text-[11px] font-bold text-[#0f4833] hover:underline flex items-center gap-0.5 cursor-pointer"
        >
          <span>All 48 Trains in Corridor</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
