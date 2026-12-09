import React from 'react';
import { Activity, ShieldCheck, AlertTriangle, AlertOctagon, ChevronRight, CheckCircle2 } from 'lucide-react';

export default function TrackConditionSection({ onSelectTrack }) {
  const tracks = [
    {
      id: 'T1',
      name: 'TRACK 1',
      status: 'Operational',
      subtext: 'Last inspection: 08:30',
      color: 'green',
      statusText: 'Safe & Cleared',
      badgeBg: 'bg-[#EBF4F0]',
      badgeText: 'text-[#0B5D3B]',
      dot: 'bg-[#0B5D3B]',
      border: 'border-emerald-300',
      issue: null,
      dept: 'Track / Engineering'
    },
    {
      id: 'T2',
      name: 'TRACK 2',
      status: 'Operational',
      subtext: 'No issues detected',
      color: 'green',
      statusText: 'Safe & Cleared',
      badgeBg: 'bg-[#EBF4F0]',
      badgeText: 'text-[#0B5D3B]',
      dot: 'bg-[#0B5D3B]',
      border: 'border-emerald-300',
      issue: null,
      dept: 'Track / Engineering'
    },
    {
      id: 'T3',
      name: 'TRACK 3',
      status: 'Inspection Required',
      subtext: 'Minor defect detected',
      color: 'amber',
      statusText: 'Needs Attention',
      badgeBg: 'bg-amber-50',
      badgeText: 'text-[#D97706]',
      dot: 'bg-[#D97706]',
      border: 'border-amber-300',
      issue: 'OHE catenary tension deviation',
      dept: 'OHE / Traction'
    },
    {
      id: 'T4',
      name: 'TRACK 4',
      status: 'Maintenance Required',
      subtext: 'Electrical issue detected',
      color: 'red',
      statusText: 'Unavailable / Action Due',
      badgeBg: 'bg-rose-50',
      badgeText: 'text-[#DC2626]',
      dot: 'bg-[#DC2626] animate-pulse',
      border: 'border-rose-300',
      issue: 'Track circuit abnormality',
      dept: 'Signal & Telecom'
    }
  ];

  return (
    <div className="bg-white rounded-xl border border-[#E5E0D5] p-5 shadow-xs">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-[#E5E0D5]">
        <div>
          <h3 className="text-base font-black text-[#12304A] tracking-tight uppercase flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#0B5D3B]" />
            <span>TRACK CONDITION</span>
          </h3>
          <p className="text-xs text-slate-600 font-medium">
            Real-time operational condition and readiness of all assigned section tracks.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs font-bold text-slate-600">
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0B5D3B]" />
            <span>Safe (2)</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D97706]" />
            <span>Attention (1)</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#DC2626]" />
            <span>Action Required (1)</span>
          </span>
        </div>
      </div>

      {/* Track Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {tracks.map((track) => (
          <div
            key={track.id}
            onClick={() => onSelectTrack && onSelectTrack(track.id)}
            className={`p-4 rounded-xl border-2 ${track.border} bg-[#FAF8F3] hover:bg-white hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono font-black text-sm text-[#12304A]">
                  {track.name}
                </span>
                <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${track.badgeBg} ${track.badgeText} border ${track.border}`}>
                  <span className={`w-2 h-2 rounded-full ${track.dot}`} />
                  <span>{track.status}</span>
                </span>
              </div>

              <div className="text-xs font-bold text-slate-700 mt-2">
                {track.subtext}
              </div>

              <div className="text-[11px] text-slate-500 mt-0.5">
                Dept: {track.dept}
              </div>
            </div>

            <div className="mt-3 pt-2.5 border-t border-[#E5E0D5] flex items-center justify-between text-xs font-bold text-[#0B5D3B] group-hover:translate-x-0.5 transition-transform">
              <span>Inspect details</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
