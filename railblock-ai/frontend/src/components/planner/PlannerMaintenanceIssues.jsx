import React from 'react';
import {
  Wrench,
  Zap,
  Radio,
  Clock,
  AlertTriangle,
  ChevronRight,
  Sparkles,
  Building2,
  SlidersHorizontal,
  FileSpreadsheet
} from 'lucide-react';

export default function PlannerMaintenanceIssues({ onPrepareAiReport }) {
  const issues = [
    {
      id: 'ISSUE-TRK-01',
      track: 'T3',
      location: 'KM 142/6 (Near Bhongir Loop)',
      issue: 'Rail defect (Micro-fissure detected in head)',
      severity: 'HIGH',
      estimatedDuration: '90 minutes',
      durationMins: 90,
      department: 'Track / Engineering',
      requiredDepts: ['Track / Engineering', 'OHE / Traction'],
      status: 'Awaiting AI Scheduling',
      icon: Wrench,
      description: 'Ultrasonic flaw scan identified 3mm longitudinal fracture indicator. Speed restricted to 30 km/h until tamping and rail replacement completed.'
    },
    {
      id: 'ISSUE-OHE-02',
      track: 'T4',
      location: 'KM 28.2 (Cherlapalli Yard Siding)',
      issue: 'OHE abnormality (Catenary dropper tension drop)',
      severity: 'MEDIUM',
      estimatedDuration: '60 minutes',
      durationMins: 60,
      department: 'OHE / Traction',
      requiredDepts: ['OHE / Traction'],
      status: 'Inspection Due',
      icon: Zap,
      description: 'Catenary wire tension reduced to 8.4 kN. Tower Wagon #TW-88 inspection and contact wire re-tensioning needed.'
    },
    {
      id: 'ISSUE-SIG-03',
      track: 'T2',
      location: 'KM 18.4 (Moula Ali Home Signal)',
      issue: 'Track circuit abnormality (Point Machine 104)',
      severity: 'HIGH',
      estimatedDuration: '45 minutes',
      durationMins: 45,
      department: 'Signal & Telecom',
      requiredDepts: ['Signal & Telecom'],
      status: 'Action Required',
      icon: Radio,
      description: 'Dual axle counter pulse mismatch reported on Down Main. Point machine operating time exceeded 3.5s threshold.'
    }
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      
      {/* Header */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-[#0b2545] via-[#071a12] to-[#0f4833] text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
              <Wrench className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black tracking-tight uppercase">
              MAINTENANCE ISSUES IN SECTION (SC-KZP-01)
            </h3>
          </div>
          <p className="text-xs text-slate-200 font-medium">
            Inspect detected defects, required railway departments, and forward operational parameters to the AI Scheduler.
          </p>
        </div>

        <span className="text-[11px] font-mono text-amber-300 font-bold bg-amber-950/80 px-2.5 py-1 rounded-lg border border-amber-800">
          3 ISSUES DETECTED
        </span>
      </div>

      {/* Issues List (Section 10) */}
      <div className="p-4 sm:p-5 space-y-3">
        {issues.map((item) => {
          const Icon = item.icon;
          const isHigh = item.severity === 'HIGH';

          return (
            <div
              key={item.id}
              className={`p-4 rounded-xl border transition-all hover:shadow-md ${
                isHigh ? 'bg-amber-50/30 border-amber-200' : 'bg-slate-50/50 border-slate-200'
              }`}
            >
              <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3">
                
                {/* Info */}
                <div className="space-y-2 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-black bg-[#0f4833] text-white px-2 py-0.5 rounded">
                      Track {item.track}
                    </span>

                    <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold border ${
                      isHigh ? 'bg-amber-100 text-amber-950 border-amber-300' : 'bg-blue-100 text-blue-950 border-blue-300'
                    }`}>
                      {item.severity} SEVERITY
                    </span>

                    <span className="text-xs font-bold text-slate-500 font-mono">
                      {item.location}
                    </span>

                    <span className="text-[11px] font-bold text-amber-900 bg-amber-100/70 px-2 py-0.5 rounded ml-auto xl:ml-0">
                      ● {item.status}
                    </span>
                  </div>

                  <h4 className="text-sm font-black text-[#0b2545]">
                    {item.issue}
                  </h4>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs pt-1">
                    <div className="flex items-center gap-1.5 text-slate-700 font-medium">
                      <Clock className="w-3.5 h-3.5 text-[#0f4833]" />
                      <span>Estimated Duration: <strong className="text-slate-900 font-bold">{item.estimatedDuration}</strong></span>
                    </div>

                    <div className="flex items-center gap-1.5 text-slate-700 font-medium">
                      <Building2 className="w-3.5 h-3.5 text-[#0f4833]" />
                      <span>Required Depts: <strong className="text-slate-900 font-bold">{item.requiredDepts.join(', ')}</strong></span>
                    </div>
                  </div>
                </div>

                {/* Action: Send to AI */}
                <div className="shrink-0 flex items-center xl:self-center border-t xl:border-t-0 pt-3 xl:pt-0 border-slate-200">
                  <button
                    onClick={() => onPrepareAiReport && onPrepareAiReport(item)}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#0f4833] hover:bg-[#0c3928] text-white font-black text-xs shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-emerald-300" />
                    <span>PREPARE AI SCHEDULING REPORT</span>
                    <ChevronRight className="w-3.5 h-3.5 text-emerald-300" />
                  </button>
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="p-3 bg-slate-50 border-t border-slate-200 text-center text-[11px] text-slate-500 font-medium">
        Issues are populated directly from Track Management System (TMS) & SCADA OHE sensors.
      </div>

    </div>
  );
}
