import React, { useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  Zap,
  Radio,
  Wrench,
  Train,
  Clock,
  ArrowRight,
  ShieldAlert,
  CheckCircle2,
  ChevronRight,
  Filter,
  UserCheck
} from 'lucide-react';

export default function CriticalOperationalIssues({
  onSelectIssue,
  onCreateBlockForIssue
}) {
  const [issues, setIssues] = useState([
    {
      id: 'ISSUE-01',
      severity: 'CRITICAL',
      title: 'TRACK 4 — Electrical Fault (OHE Catenary Drop)',
      section: 'SC-KZP-01',
      sectionName: 'SECUNDERABAD → KAZIPET',
      track: 'T4',
      responsible: 'OHE / Traction',
      icon: Zap,
      timeAgo: '6 min ago',
      details: 'Overhead 25kV catenary line tension dropped to 8.4 kN near Cherlapalli yard (KM 28/4). Traction power safety isolate tripped.',
      actionLabel: 'Initiate Emergency Block',
      actionType: 'block'
    },
    {
      id: 'ISSUE-02',
      severity: 'CRITICAL',
      title: 'SIGNAL SYSTEM — Track Circuit Abnormality (TC-104)',
      section: 'SC-KZP-02',
      sectionName: 'SECUNDERABAD → KAZIPET (Section 2)',
      track: 'T2',
      responsible: 'Signal & Telecom',
      icon: Radio,
      timeAgo: '14 min ago',
      details: 'Dual axle counter pulse mismatch reported on Down Main Line. Signal failing to clear to Green at Moula Ali Home.',
      actionLabel: 'Dispatch S&T Inspector',
      actionType: 'inspect'
    },
    {
      id: 'ISSUE-03',
      severity: 'WARNING',
      title: 'TRACK 3 — Inspection Required (Micro-fissure Risk)',
      section: 'SC-KZP-01',
      sectionName: 'SECUNDERABAD → KAZIPET',
      track: 'T3',
      responsible: 'Track / Engineering',
      icon: Wrench,
      timeAgo: '28 min ago',
      details: 'Ultrasonic flaw test detected 3mm longitudinal fracture indicator at KM 142/6. Speed restriction advised to 30 km/h.',
      actionLabel: 'Review Track Condition',
      actionType: 'review'
    },
    {
      id: 'ISSUE-04',
      severity: 'WARNING',
      title: 'POINT MACHINE 12B — Slow Transition Time (4.2s)',
      section: 'HYD-SC-01',
      sectionName: 'HYDERABAD → SECUNDERABAD',
      track: 'T1',
      responsible: 'Signal & Telecom',
      icon: Radio,
      timeAgo: '42 min ago',
      details: 'Point machine switch operating time exceeded 3.5s statutory threshold. Motor current draw elevated.',
      actionLabel: 'Schedule S&T Check',
      actionType: 'inspect'
    }
  ]);

  const [activeFilter, setActiveFilter] = useState('ALL');

  const filteredIssues = issues.filter((iss) => {
    if (activeFilter === 'CRITICAL') return iss.severity === 'CRITICAL';
    if (activeFilter === 'WARNING') return iss.severity === 'WARNING';
    if (activeFilter === 'OHE') return iss.responsible.includes('OHE');
    if (activeFilter === 'SIGNAL') return iss.responsible.includes('Signal');
    if (activeFilter === 'TRACK') return iss.responsible.includes('Track');
    return true;
  });

  const handleAction = (issue) => {
    if (issue.actionType === 'block' && onCreateBlockForIssue) {
      onCreateBlockForIssue(issue);
    } else {
      alert(`Action '${issue.actionLabel}' initiated for ${issue.title}. Dispatched to ${issue.responsible} control desk.`);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
      
      {/* Header */}
      <div className="p-4 bg-gradient-to-r from-slate-900 via-[#1a2332] to-[#0b2545] text-white flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
          <h3 className="text-sm font-black tracking-tight uppercase">
            CRITICAL OPERATIONAL ISSUES
          </h3>
          <span className="px-2 py-0.5 rounded text-[10px] font-black bg-rose-600 text-white border border-rose-400">
            {issues.filter(i => i.severity === 'CRITICAL').length} CRITICAL
          </span>
        </div>

        <span className="text-[11px] text-slate-300 font-mono hidden sm:inline-block">
          Live Interlocking & Sensor Feed
        </span>
      </div>

      {/* Filter Tabs */}
      <div className="p-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Filter:</span>
          {['ALL', 'CRITICAL', 'WARNING', 'TRACK', 'OHE', 'SIGNAL'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`px-2 py-0.5 rounded text-[10px] font-bold transition-colors cursor-pointer ${
                activeFilter === tab
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <span className="text-[10px] text-slate-500 font-semibold">
          {filteredIssues.length} actionable items
        </span>
      </div>

      {/* Issues Feed (Actionable railway cards, not generic charts!) */}
      <div className="p-4 space-y-3 flex-1 overflow-y-auto max-h-[480px] custom-scrollbar">
        {filteredIssues.map((issue) => {
          const isCritical = issue.severity === 'CRITICAL';
          const Icon = issue.icon;

          return (
            <div
              key={issue.id}
              className={`p-3.5 rounded-xl border transition-all hover:shadow-sm ${
                isCritical
                  ? 'bg-rose-50/40 border-rose-200 hover:border-rose-400'
                  : 'bg-amber-50/40 border-amber-200 hover:border-amber-400'
              }`}
            >
              {/* Top Row: Title + Time */}
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-start gap-2.5 min-w-0">
                  <div className={`p-2 rounded-lg shrink-0 mt-0.5 ${
                    isCritical ? 'bg-rose-600 text-white' : 'bg-amber-500 text-slate-950'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs sm:text-sm font-black text-slate-900 leading-snug">
                      {isCritical ? '🔴 ' : '🟠 '}
                      {issue.title}
                    </h4>
                    <div className="flex items-center gap-2 text-[11px] text-slate-600 mt-0.5">
                      <span>Section: <strong className="text-slate-800 font-mono">{issue.section}</strong></span>
                      <span>•</span>
                      <span>Track: <strong className="text-[#0f4833] font-black">{issue.track}</strong></span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[10px] font-mono text-slate-500 shrink-0">
                  <Clock className="w-3 h-3 text-slate-400" />
                  <span>{issue.timeAgo}</span>
                </div>
              </div>

              {/* Responsible Department & Details */}
              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase font-bold text-slate-500">Responsible Dept:</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-black ${
                    issue.responsible.includes('OHE')
                      ? 'bg-blue-100 text-blue-900 border border-blue-300'
                      : issue.responsible.includes('Signal')
                      ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                      : 'bg-amber-100 text-amber-900 border border-amber-300'
                  }`}>
                    {issue.responsible}
                  </span>
                </div>

                <p className="text-[11px] text-slate-700 leading-relaxed bg-white/80 p-2 rounded-lg border border-slate-200/80">
                  {issue.details}
                </p>
              </div>

              {/* Action Button Row */}
              <div className="mt-3 pt-2.5 border-t border-slate-200/70 flex items-center justify-between text-xs">
                <span className="text-[11px] text-slate-500 font-medium">
                  ID: <strong className="font-mono text-slate-700">{issue.id}</strong>
                </span>

                <button
                  onClick={() => handleAction(issue)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all flex items-center gap-1.5 shadow-2xs cursor-pointer ${
                    isCritical
                      ? 'bg-rose-600 hover:bg-rose-700 text-white'
                      : 'bg-[#0f4833] hover:bg-[#0c3928] text-white'
                  }`}
                >
                  <span>{issue.actionLabel}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="p-3 bg-slate-50 border-t border-slate-200 text-center text-[11px] text-slate-500 font-medium">
        Issues are synchronized with Divisional Supervisory Control & FOIS Telemetry
      </div>

    </div>
  );
}
