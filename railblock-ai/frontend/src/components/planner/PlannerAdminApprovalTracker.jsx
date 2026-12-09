import React from 'react';
import {
  Clock,
  CheckCircle2,
  AlertTriangle,
  Send,
  Building2,
  FileCheck2,
  RefreshCw,
  ShieldCheck,
  XCircle,
  ChevronRight,
  Sparkles
} from 'lucide-react';

export default function PlannerAdminApprovalTracker({
  proposals = [],
  onSendBackToAi
}) {
  const defaultProposals = [
    {
      id: 'BR-1024',
      section: 'SECUNDERABAD → KAZIPET (SC-KZP-01)',
      track: 'T3',
      maintenanceType: 'Track Inspection + OHE Maintenance',
      window: '15:20 – 16:30',
      duration: '70 Minutes',
      status: 'Awaiting Admin Review',
      submittedAt: '08:42 Today',
      adminFeedback: null,
      notifiedDepartments: null
    },
    {
      id: 'BR-1019',
      section: 'SECUNDERABAD → KAZIPET (SC-KZP-01)',
      track: 'T1',
      maintenanceType: 'Axle Counter Head Replacement',
      window: '13:00 – 14:00',
      duration: '60 Minutes',
      status: 'Approved & Departments Notified',
      submittedAt: '07:15 Today',
      adminFeedback: 'Block approved and finalized for 13:00 window.',
      notifiedDepartments: ['Track / Engineering', 'Signal & Telecom', 'Operating']
    },
    {
      id: 'BR-1015',
      section: 'SECUNDERABAD → KAZIPET (SC-KZP-01)',
      track: 'T4',
      maintenanceType: 'OHE Catenary Wire Dropper Check',
      window: '11:00 – 12:30',
      duration: '90 Minutes',
      status: 'Changes Requested by Admin',
      submittedAt: 'Yesterday 17:30',
      adminFeedback: 'Maintenance window overlaps with scheduled express movement. Please generate alternative schedule via AI.',
      notifiedDepartments: null
    }
  ];

  const list = proposals.length > 0 ? proposals : defaultProposals;

  const getStatusBadge = (status) => {
    if (status.includes('Approved')) {
      return 'bg-emerald-100 text-emerald-950 border-emerald-300 font-extrabold';
    }
    if (status.includes('Changes') || status.includes('Revision')) {
      return 'bg-amber-100 text-amber-950 border-amber-300 font-extrabold';
    }
    if (status.includes('Reject')) {
      return 'bg-rose-100 text-rose-900 border-rose-300 font-extrabold';
    }
    return 'bg-blue-100 text-blue-900 border-blue-300 font-extrabold animate-pulse';
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      
      {/* Header */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-[#0b2545] via-[#071a12] to-[#0f4833] text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black tracking-tight uppercase">
              ADMIN APPROVAL STATUS TRACKER
            </h3>
          </div>
          <p className="text-xs text-slate-200 font-medium">
            Track block proposals submitted to the Admin Control Desk. Inspect approvals, change requests, and department notification stamps.
          </p>
        </div>

        <span className="text-[11px] font-mono text-emerald-300 font-bold bg-emerald-950 px-2.5 py-1 rounded-lg border border-emerald-800">
          ZONAL AUDIT LOG
        </span>
      </div>

      {/* Proposals List */}
      <div className="p-4 sm:p-5 space-y-4 text-xs">
        {list.map((item) => {
          const isPending = item.status.includes('Awaiting');
          const isApproved = item.status.includes('Approved');
          const isChangesRequested = item.status.includes('Changes') || item.status.includes('Revision');

          return (
            <div
              key={item.id}
              className={`p-4 sm:p-5 rounded-xl border transition-all ${
                isApproved
                  ? 'bg-emerald-50/30 border-emerald-200'
                  : isChangesRequested
                  ? 'bg-amber-50/40 border-amber-300'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="space-y-3">
                
                {/* Header Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-black bg-slate-900 text-white px-2.5 py-0.5 rounded">
                      BLOCK PROPOSAL #{item.id}
                    </span>
                    <span className="font-bold text-[#0f4833] font-mono">
                      Track {item.track}
                    </span>
                  </div>

                  <span className={`px-2.5 py-0.5 rounded text-[11px] border ${getStatusBadge(item.status)}`}>
                    ● {item.status}
                  </span>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Section</span>
                    <strong className="text-[#0b2545] font-bold block truncate">{item.section}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Proposed Window</span>
                    <strong className="text-slate-900 font-mono text-sm block">{item.window}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Submitted Time</span>
                    <span className="text-slate-600 font-mono block">{item.submittedAt}</span>
                  </div>
                </div>

                {/* Admin Feedback Display (Section 23) */}
                {isChangesRequested && item.adminFeedback && (
                  <div className="p-3 rounded-xl bg-amber-100/70 border border-amber-300 text-amber-950 space-y-2">
                    <div className="flex items-center gap-1.5 font-black text-xs uppercase text-amber-900">
                      <AlertTriangle className="w-4 h-4 text-amber-700" />
                      <span>ADMIN REQUESTED MODIFICATION:</span>
                    </div>
                    <p className="text-xs font-medium italic">
                      “{item.adminFeedback}”
                    </p>
                    <div className="pt-1">
                      <button
                        onClick={() => onSendBackToAi && onSendBackToAi(item)}
                        className="px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-black text-xs shadow-2xs transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-white" />
                        <span>SEND BACK TO AI FOR RE-CALCULATION</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Department Notification Stamp (Section 24 - Clear that Admin sends notifications) */}
                {isApproved && item.notifiedDepartments && (
                  <div className="p-3 rounded-xl bg-emerald-100/70 border border-emerald-300 text-emerald-950 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-black text-xs uppercase text-[#0f4833] flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                        <span>DEPARTMENTS NOTIFIED BY ADMIN</span>
                      </span>
                      <span className="text-[10px] text-emerald-800 font-mono font-bold">
                        Work Permits Dispatched
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-bold text-slate-800">
                      {item.notifiedDepartments.map((dept, i) => (
                        <span key={i} className="px-2 py-0.5 rounded bg-white border border-emerald-300 shadow-2xs">
                          ✓ {dept}
                        </span>
                      ))}
                    </div>
                    <p className="text-[10px] text-slate-600 pt-0.5 italic">
                      Official maintenance permits issued by Admin Control Desk.
                    </p>
                  </div>
                )}

              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Governance Note (Section 24) */}
      <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500 font-medium">
        <span>Planner submits proposal → Admin approves and notifies departments.</span>
        <span>SCR Zonal Governance</span>
      </div>

    </div>
  );
}
