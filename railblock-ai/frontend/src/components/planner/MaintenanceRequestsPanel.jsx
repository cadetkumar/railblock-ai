import React, { useState } from 'react';
import {
  Wrench,
  Zap,
  Radio,
  Clock,
  Send,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  ArrowRight,
  Filter
} from 'lucide-react';

export default function MaintenanceRequestsPanel({
  requests = [],
  onNotifyDepartment,
  onAddToBlock
}) {
  const [selectedDept, setSelectedDept] = useState('all');

  // Default departmental requests if not passed
  const maintenanceList = requests.length > 0 ? requests : [
    {
      id: 'M-1',
      asset: 'Rail Weld KM 142/6',
      issue: 'Rail defect (Micro-fissure)',
      severity: 'CRITICAL',
      track: 'T1',
      department: 'TRACK / ENGINEERING',
      deptKey: 'track',
      duration: '2 Hours',
      status: 'Block Required'
    },
    {
      id: 'M-2',
      asset: 'Catenary Wire KM 28.2',
      issue: 'OHE inspection & tension adjust',
      severity: 'HIGH',
      track: 'T3',
      department: 'OHE / TRACTION',
      deptKey: 'ohe',
      duration: '1 Hour',
      status: 'Inspection Due'
    },
    {
      id: 'M-3',
      asset: 'Point Machine 104 / Signal S-14',
      issue: 'Track circuit abnormality',
      severity: 'HIGH',
      track: 'T4',
      department: 'SIGNAL & TELECOM',
      deptKey: 'signal',
      duration: '1 Hour',
      status: 'Action Required'
    }
  ];

  const filteredItems = maintenanceList.filter((item) => {
    if (selectedDept === 'track') return item.deptKey === 'track';
    if (selectedDept === 'ohe') return item.deptKey === 'ohe';
    if (selectedDept === 'signal') return item.deptKey === 'signal';
    return true;
  });

  return (
    <div className="bg-white rounded-xl border border-[#E5E0D5] shadow-xs overflow-hidden flex flex-col h-full">
      
      {/* Header */}
      <div className="px-5 py-3.5 bg-[#12304A] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#0B5D3B] text-white flex items-center justify-center border border-emerald-400/40">
            <Wrench className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-black tracking-tight uppercase leading-tight font-sans">
              MAINTENANCE REQUIREMENTS
            </h3>
            <p className="text-xs text-slate-300 font-medium">
              Organized by responsible engineering departments.
            </p>
          </div>
        </div>

        {/* Department Filters */}
        <div className="flex items-center gap-1 bg-[#0B1E2E] p-1 rounded-lg border border-[#1B476D]/60 text-xs">
          <button
            onClick={() => setSelectedDept('all')}
            className={`px-2.5 py-1 rounded font-bold transition-all cursor-pointer ${
              selectedDept === 'all'
                ? 'bg-[#0B5D3B] text-white shadow-2xs'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            All ({maintenanceList.length})
          </button>
          <button
            onClick={() => setSelectedDept('track')}
            className={`px-2.5 py-1 rounded font-bold transition-all cursor-pointer flex items-center gap-1 ${
              selectedDept === 'track'
                ? 'bg-[#0B5D3B] text-white shadow-2xs'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Wrench className="w-3 h-3" />
            <span>Track</span>
          </button>
          <button
            onClick={() => setSelectedDept('ohe')}
            className={`px-2.5 py-1 rounded font-bold transition-all cursor-pointer flex items-center gap-1 ${
              selectedDept === 'ohe'
                ? 'bg-[#0B5D3B] text-white shadow-2xs'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Zap className="w-3 h-3" />
            <span>OHE</span>
          </button>
          <button
            onClick={() => setSelectedDept('signal')}
            className={`px-2.5 py-1 rounded font-bold transition-all cursor-pointer flex items-center gap-1 ${
              selectedDept === 'signal'
                ? 'bg-[#0B5D3B] text-white shadow-2xs'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Radio className="w-3 h-3" />
            <span>Signal</span>
          </button>
        </div>
      </div>

      {/* Clean Tabular / Compact List (NOT giant cards) */}
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left text-xs border-collapse font-sans">
          <thead>
            <tr className="bg-[#F7F5EF] text-[#12304A] border-b border-[#E5E0D5] font-black uppercase text-[11px] tracking-wider">
              <th className="py-3 px-4">Track</th>
              <th className="py-3 px-4">Asset & Issue</th>
              <th className="py-3 px-3">Department</th>
              <th className="py-3 px-3">Severity</th>
              <th className="py-3 px-3 font-mono">Duration</th>
              <th className="py-3 px-3">Status</th>
              <th className="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E0D5]">
            {filteredItems.map((item) => {
              const isCritical = item.severity === 'CRITICAL';
              const isHigh = item.severity === 'HIGH';

              return (
                <tr key={item.id} className="hover:bg-[#FAF8F3] transition-colors">
                  
                  {/* Track */}
                  <td className="py-3.5 px-4 font-mono font-black text-[#12304A]">
                    <span className="px-2 py-0.5 rounded bg-[#12304A] text-white text-xs">
                      {item.track}
                    </span>
                  </td>

                  {/* Asset & Issue */}
                  <td className="py-3.5 px-4">
                    <div className="font-extrabold text-[#12304A]">{item.asset}</div>
                    <div className="text-[11px] text-slate-600 font-medium">{item.issue}</div>
                  </td>

                  {/* Department */}
                  <td className="py-3.5 px-3">
                    <span className="inline-flex items-center gap-1 font-bold text-slate-800">
                      {item.deptKey === 'track' && <Wrench className="w-3.5 h-3.5 text-amber-700" />}
                      {item.deptKey === 'ohe' && <Zap className="w-3.5 h-3.5 text-blue-700" />}
                      {item.deptKey === 'signal' && <Radio className="w-3.5 h-3.5 text-emerald-700" />}
                      <span>{item.department}</span>
                    </span>
                  </td>

                  {/* Severity */}
                  <td className="py-3.5 px-3">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                        isCritical
                          ? 'bg-rose-100 text-rose-900 border border-rose-300'
                          : isHigh
                          ? 'bg-amber-100 text-amber-900 border border-amber-300'
                          : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                      }`}
                    >
                      {item.severity}
                    </span>
                  </td>

                  {/* Duration */}
                  <td className="py-3.5 px-3 font-mono font-bold text-slate-700">
                    {item.duration}
                  </td>

                  {/* Status */}
                  <td className="py-3.5 px-3">
                    <span className="text-[11px] font-bold text-slate-700">
                      {item.status}
                    </span>
                  </td>

                  {/* Action */}
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => onNotifyDepartment && onNotifyDepartment(item.track, item)}
                      className="px-3 py-1.5 bg-[#F37021] hover:bg-[#D95E12] text-white font-black text-xs rounded-lg transition-all flex items-center gap-1 ml-auto cursor-pointer"
                    >
                      <Send className="w-3 h-3" />
                      <span>Notify</span>
                    </button>
                  </td>

                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

    </div>
  );
}
