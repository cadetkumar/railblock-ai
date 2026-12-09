import React, { useState } from 'react';
import {
  AlertTriangle,
  Clock,
  ArrowRight,
  ShieldCheck,
  Zap,
  Train,
  Wrench,
  Radio,
  CheckCircle2,
  AlertOctagon
} from 'lucide-react';

export default function ConflictTimeline({ onOpenConflictMonitor }) {
  const [selectedConflict, setSelectedConflict] = useState(null);

  const timeSlots = ['13:00', '14:00', '15:00', '16:00', '17:00'];

  const rows = [
    {
      id: 'express',
      label: 'EXPRESS 12723',
      sublabel: 'Telangana Superfast',
      type: 'train',
      icon: Train,
      blocks: [
        {
          start: '13:00',
          span: '13:00 - 15:30',
          left: '0%',
          width: '60%',
          status: 'running',
          color: 'bg-emerald-600 text-white',
          label: 'On Schedule'
        },
        {
          start: '14:20',
          span: '14:20 - 14:50',
          left: '32%',
          width: '18%',
          status: 'conflict',
          color: 'bg-rose-600 text-white animate-pulse',
          label: 'CONFLICT @ SEC A-B',
          isConflict: true
        }
      ]
    },
    {
      id: 'passenger',
      label: 'PASSENGER 17011',
      sublabel: 'Kazipet Local',
      type: 'train',
      icon: Train,
      blocks: [
        {
          start: '13:45',
          span: '13:45 - 16:15',
          left: '18%',
          width: '55%',
          status: 'warning',
          color: 'bg-amber-500 text-slate-950 font-bold',
          label: 'Regulated (+8m)'
        }
      ]
    },
    {
      id: 'track',
      label: 'TRACK MAINTENANCE',
      sublabel: 'Section A-B (KM 142/6)',
      type: 'maintenance',
      icon: Wrench,
      blocks: [
        {
          start: '14:00',
          span: '14:00 - 15:30',
          left: '25%',
          width: '35%',
          status: 'conflict',
          color: 'bg-rose-700 text-white border-2 border-rose-300 shadow-sm',
          label: 'Defect Block (Overlaps Exp 12723)',
          isConflict: true
        }
      ]
    },
    {
      id: 'ohe',
      label: 'OHE INSPECTION',
      sublabel: 'Section B-C Catenary',
      type: 'maintenance',
      icon: Zap,
      blocks: [
        {
          start: '14:00',
          span: '14:00 - 16:00',
          left: '25%',
          width: '50%',
          status: 'optimized',
          color: 'bg-[#0f4833] text-emerald-100 border border-emerald-400',
          label: 'AI Bundled (Shadow Block)'
        }
      ]
    },
    {
      id: 'signal',
      label: 'SIGNAL TESTING',
      sublabel: 'Cherlapalli Point 104',
      type: 'maintenance',
      icon: Radio,
      blocks: [
        {
          start: '14:00',
          span: '14:00 - 16:00',
          left: '25%',
          width: '50%',
          status: 'optimized',
          color: 'bg-[#0f4833] text-emerald-100 border border-emerald-400',
          label: 'AI Bundled (Coordinated)'
        }
      ]
    }
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col h-full">
      {/* Header */}
      <div className="px-4 py-3 bg-slate-900 text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-rose-500/20 text-rose-400 flex items-center justify-center border border-rose-500/30">
            <AlertOctagon className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-extrabold tracking-tight uppercase flex items-center gap-2">
              <span>Conflict Detection & Corridor Timeline</span>
              <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-rose-500/30 text-rose-300 border border-rose-500/50">
                1 ACTIVE CRITICAL
              </span>
            </h3>
            <span className="text-[10px] text-slate-300 font-medium">
              Real-Time Headway & Track Occupation Matrix
            </span>
          </div>
        </div>

        <button
          onClick={onOpenConflictMonitor}
          className="text-[11px] font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 transition-colors cursor-pointer"
        >
          <span>Open Conflict Monitor</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Main Timeline Matrix */}
      <div className="p-4 flex-1 flex flex-col justify-between overflow-x-auto select-none">
        <div className="min-w-[560px]">
          {/* Time Header Axis */}
          <div className="grid grid-cols-12 gap-1 pb-2 border-b border-slate-200 text-xs font-mono font-bold text-slate-500">
            <div className="col-span-4 text-[11px] font-sans font-extrabold text-slate-700">
              CORRIDOR ENTITY
            </div>
            <div className="col-span-8 grid grid-cols-5 text-center text-[11px]">
              {timeSlots.map((time, idx) => (
                <div key={idx} className="flex items-center justify-center gap-1">
                  <Clock className="w-2.5 h-2.5 text-slate-400" />
                  <span>{time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline Rows */}
          <div className="divide-y divide-slate-100 py-1 space-y-1">
            {rows.map((row) => {
              const Icon = row.icon;
              return (
                <div key={row.id} className="grid grid-cols-12 gap-1 items-center py-2">
                  {/* Entity Label */}
                  <div className="col-span-4 flex items-center gap-2 pr-2">
                    <div className="p-1 rounded bg-slate-100 text-slate-700 shrink-0">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-black text-slate-900 truncate">
                        {row.label}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">
                        {row.sublabel}
                      </div>
                    </div>
                  </div>

                  {/* Horizontal Bar Chart Track */}
                  <div className="col-span-8 h-8 bg-slate-100/80 rounded-lg relative overflow-hidden p-1 border border-slate-200/80 flex items-center">
                    {/* Time Grid Lines */}
                    <div className="absolute inset-0 grid grid-cols-5 divide-x divide-slate-200/60 pointer-events-none" />

                    {/* Timeline Event Blocks */}
                    {row.blocks.map((block, bIdx) => (
                      <div
                        key={bIdx}
                        onClick={() => setSelectedConflict(block)}
                        style={{ left: block.left, width: block.width }}
                        className={`absolute top-1 bottom-1 rounded px-2 flex items-center justify-center text-[10px] font-extrabold truncate cursor-pointer transition-transform hover:scale-[1.02] shadow-2xs z-10 ${block.color}`}
                        title={`${row.label}: ${block.span} (${block.label})`}
                      >
                        <span className="truncate">{block.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Timeline Status Footer Note */}
        <div className="mt-3 pt-2.5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-3 text-[11px] font-semibold">
            <div className="flex items-center gap-1 text-rose-700">
              <span className="w-2.5 h-2.5 rounded bg-rose-600 ring-2 ring-rose-200 animate-pulse" />
              <span>Red = Active Conflict Hazard</span>
            </div>
            <div className="flex items-center gap-1 text-emerald-800">
              <span className="w-2.5 h-2.5 rounded bg-[#0f4833] ring-2 ring-emerald-200" />
              <span>Green = AI Resolved / Shadow Block</span>
            </div>
          </div>

          <button
            onClick={onOpenConflictMonitor}
            className="text-[11px] font-bold text-[#0f4833] hover:underline flex items-center gap-0.5 cursor-pointer"
          >
            <span>Resolve Conflict Options</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
