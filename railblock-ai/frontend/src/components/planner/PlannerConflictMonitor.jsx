import React, { useState } from 'react';
import {
  AlertTriangle,
  Train,
  Clock,
  SlidersHorizontal,
  Sparkles,
  CheckCircle2,
  ChevronRight,
  RefreshCw,
  ArrowRight
} from 'lucide-react';

export default function PlannerConflictMonitor({ onResolveWithAi }) {
  const [conflicts, setConflicts] = useState([
    {
      id: 'CONF-102',
      track: 'T3',
      maintenanceWindow: '14:00 – 15:30',
      trainNo: '12723',
      trainName: 'Telangana Express (Hyderabad → New Delhi)',
      trainMovementTime: '14:45',
      status: 'Overlap Detected',
      problem: 'Headway collision: Telangana Express path intersects requested Track T3 maintenance window at 14:45.',
      aiSuggestedWindow: '15:20 – 16:50',
      isResolved: false
    }
  ]);

  const handleResolve = (id) => {
    setConflicts(prev =>
      prev.map(c => (c.id === id ? { ...c, isResolved: true, status: 'Resolved with AI Shift' } : c))
    );
    if (onResolveWithAi) onResolveWithAi();
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      
      {/* Header */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-slate-900 via-[#1a2332] to-[#0b2545] text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
          <h3 className="text-sm font-black tracking-tight uppercase">
            OPERATIONAL CONFLICT MONITOR (SC-KZP-01)
          </h3>
        </div>
        <span className="text-[10px] font-mono text-rose-300 font-bold bg-rose-950 px-2 py-0.5 rounded border border-rose-800">
          {conflicts.filter(c => !c.isResolved).length} UNRESOLVED OVERLAP
        </span>
      </div>

      {/* Conflicts List */}
      <div className="p-4 sm:p-5 space-y-3 text-xs">
        {conflicts.map((c) => (
          <div
            key={c.id}
            className={`p-4 rounded-xl border transition-all ${
              c.isResolved
                ? 'bg-emerald-50/50 border-emerald-300'
                : 'bg-rose-50/40 border-rose-300'
            }`}
          >
            <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3">
              
              <div className="space-y-2 flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-black text-xs bg-slate-900 text-white px-2 py-0.5 rounded">
                    {c.id}
                  </span>
                  <span className="font-bold text-[#0f4833] font-mono">
                    Track {c.track}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold border ${
                    c.isResolved ? 'bg-emerald-100 text-emerald-900 border-emerald-300' : 'bg-rose-100 text-rose-900 border-rose-300 animate-pulse'
                  }`}>
                    ● {c.status}
                  </span>
                </div>

                <h4 className="text-sm font-black text-slate-900">
                  {c.problem}
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs bg-white/80 p-2.5 rounded-lg border border-slate-200">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Proposed Maintenance</span>
                    <strong className="text-slate-900 font-mono">{c.maintenanceWindow}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Conflicting Train</span>
                    <strong className="text-slate-900 font-mono">{c.trainNo} ({c.trainMovementTime})</strong>
                  </div>
                </div>

                {/* AI Recalculation Suggestion */}
                <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-950 font-bold flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-emerald-600" />
                    <span>AI Suggested Window (Zero Conflict): <strong className="font-mono text-sm">{c.aiSuggestedWindow}</strong></span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="shrink-0 flex items-center xl:self-center border-t xl:border-t-0 pt-3 xl:pt-0 border-slate-200">
                {!c.isResolved ? (
                  <button
                    onClick={() => handleResolve(c.id)}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-white" />
                    <span>APPLY AI SHIFT (15:20 – 16:50)</span>
                  </button>
                ) : (
                  <span className="text-emerald-800 font-extrabold flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Resolved</span>
                  </span>
                )}
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-3 bg-slate-50 border-t border-slate-200 text-center text-[10px] text-slate-500 font-medium">
        Conflicts are checked against Indian Railways Master Train Timetable & FOIS rake dispatch charts.
      </div>

    </div>
  );
}
