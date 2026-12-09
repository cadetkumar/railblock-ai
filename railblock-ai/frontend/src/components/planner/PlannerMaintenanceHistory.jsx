import React, { useState } from 'react';
import {
  History,
  Wrench,
  Zap,
  Radio,
  Clock,
  CheckCircle2,
  SlidersHorizontal,
  FileCheck
} from 'lucide-react';

export default function PlannerMaintenanceHistory() {
  const [selectedTrack, setSelectedTrack] = useState('T3');

  const historyData = {
    T3: [
      { date: '02 Sep 2026', type: 'Track Inspection', gang: 'P-Way Gang #4', duration: '90 mins', status: 'Completed', detail: 'Routine manual ultrasonic head probe scan from KM 138 to 144.' },
      { date: '18 Aug 2026', type: 'Rail Repair', gang: 'Welding Gang #2', duration: '120 mins', status: 'Completed', detail: 'Thermit welding performed at KM 140.2. Speed restored to normal.' },
      { date: '04 Aug 2026', type: 'OHE Inspection', gang: 'Tower Wagon #TW-88', duration: '60 mins', status: 'Completed', detail: 'Contact wire height and stagger alignment adjusted.' },
      { date: '21 Jul 2026', type: 'Track Geometry Test', gang: 'Track Recording Car TRC-12', duration: '45 mins', status: 'Completed', detail: 'Automated track recording car recorded TGI score 84.' }
    ],
    T1: [
      { date: '05 Sep 2026', type: 'Deep Ballast Cleaning', gang: 'BCM #91 Machine', duration: '180 mins', status: 'Completed', detail: 'Deep screening of ballast bed for 1.2 KM stretch.' },
      { date: '20 Aug 2026', type: 'USFD Testing', gang: 'USFD Team #1', duration: '120 mins', status: 'Completed', detail: 'Continuous rail flaw detector scan completed with zero flaws.' }
    ],
    T2: [
      { date: '29 Aug 2026', type: 'Electronic Interlocking Check', gang: 'S&T Inspection Gang', duration: '60 mins', status: 'Completed', detail: 'Moula Ali Home dual axle counter calibration completed.' }
    ],
    T4: [
      { date: '10 Sep 2026', type: 'OHE Emergency Power Isolate', gang: 'Tower Wagon #TW-42', duration: 'In Progress', status: 'Active Maintenance', detail: 'Restoration of 25kV catenary line tension in Cherlapalli yard.' }
    ]
  };

  const currentList = historyData[selectedTrack] || historyData.T3;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      
      {/* Header */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-[#0b2545] via-[#0f4833] to-[#071a12] text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
              <History className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black tracking-tight uppercase">
              TRACK MAINTENANCE HISTORY (SC-KZP-01)
            </h3>
          </div>
          <p className="text-xs text-slate-200 font-medium">
            Historical maintenance logs providing baseline condition records to the AI engine.
          </p>
        </div>

        {/* Track Filter */}
        <div className="flex items-center gap-1 bg-white/10 p-1 rounded-lg border border-white/20 text-xs">
          {['T1', 'T2', 'T3', 'T4'].map((trk) => (
            <button
              key={trk}
              onClick={() => setSelectedTrack(trk)}
              className={`px-3 py-1 rounded font-bold transition-all cursor-pointer ${
                selectedTrack === trk
                  ? 'bg-emerald-400 text-slate-950 font-black'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              Track {trk}
            </button>
          ))}
        </div>
      </div>

      {/* History Items List (Section 26) */}
      <div className="p-4 sm:p-5 space-y-3 text-xs">
        <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
          Track {selectedTrack} Maintenance Records:
        </div>

        {currentList.map((item, idx) => (
          <div
            key={idx}
            className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:border-[#0f4833] transition-all space-y-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-black text-slate-900 bg-slate-200 px-2 py-0.5 rounded">
                  {item.date}
                </span>
                <strong className="text-sm font-black text-[#0b2545]">{item.type}</strong>
              </div>

              <span className={`px-2.5 py-0.5 rounded text-[10px] font-extrabold border ${
                item.status.includes('Active')
                  ? 'bg-rose-100 text-rose-900 border-rose-300 animate-pulse'
                  : 'bg-emerald-100 text-emerald-900 border-emerald-300'
              }`}>
                ● {item.status}
              </span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {item.detail}
            </p>

            <div className="flex items-center gap-4 text-[11px] text-slate-500 pt-1 border-t border-slate-200/60">
              <span>Gang / Unit: <strong className="text-slate-800 font-semibold">{item.gang}</strong></span>
              <span>•</span>
              <span>Duration: <strong className="text-slate-800 font-semibold">{item.duration}</strong></span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-3 bg-slate-50 border-t border-slate-200 text-center text-[11px] text-slate-500 font-medium">
        Historical database synchronized with Track Management System (TMS) & Indian Railways e-Maintenance Portal.
      </div>

    </div>
  );
}
