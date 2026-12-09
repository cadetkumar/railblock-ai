import React, { useState } from 'react';
import {
  Users,
  UserPlus,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  ShieldCheck,
  UserCheck,
  UserX,
  SlidersHorizontal,
  Search
} from 'lucide-react';
import AssignPlannerModal from './AssignPlannerModal';
import CreatePlannerModal from './CreatePlannerModal';

export default function PlannerManagementModule() {
  const [planners, setPlanners] = useState([
    {
      id: 'PLN-01',
      name: 'Planner 01 (K. Srinivas, SSE)',
      badge: 'SC-KZP-01',
      assignedSection: 'SECUNDERABAD → KAZIPET (SC-KZP-01)',
      division: 'Secunderabad (SCR)',
      status: 'Active',
      currentRequests: 3,
      phone: '+91 94901 82110'
    },
    {
      id: 'PLN-02',
      name: 'Planner 02 (M. Anitha, AXEN)',
      badge: 'HYD-SC-01',
      assignedSection: 'HYDERABAD → SECUNDERABAD (HYD-SC-01)',
      division: 'Hyderabad (SCR)',
      status: 'Active',
      currentRequests: 1,
      phone: '+91 94901 82114'
    },
    {
      id: 'PLN-03',
      name: 'Planner 03 (T. Ramanathan, SSE)',
      badge: 'SC-VJA-02',
      assignedSection: 'VIJAYAWADA → RAJAHMUNDRY (BZA-RJY-01)',
      division: 'Vijayawada (SCR)',
      status: 'Inactive',
      currentRequests: 0,
      phone: '+91 94901 82199'
    },
    {
      id: 'PLN-04',
      name: 'Planner 04 (V. Suresh, ADEE/TRD)',
      badge: 'KZP-BZA-01',
      assignedSection: 'KAZIPET → VIJAYAWADA (KZP-BZA-01)',
      division: 'Secunderabad / BZA (SCR)',
      status: 'Active',
      currentRequests: 2,
      phone: '+91 94901 82155'
    }
  ]);

  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleToggleStatus = (id) => {
    setPlanners((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, status: p.status === 'Active' ? 'Inactive' : 'Active' } : p
      )
    );
  };

  const handleAssignSection = (plannerId, newSection, role) => {
    setPlanners((prev) =>
      prev.map((p) =>
        p.id === plannerId ? { ...p, assignedSection: newSection, status: 'Active' } : p
      )
    );
  };

  const handleCreatePlanner = (newPlanner) => {
    setPlanners((prev) => [newPlanner, ...prev]);
  };

  const handleRemovePlanner = (id) => {
    if (confirm('Are you sure you want to remove this planner from the control registry?')) {
      setPlanners((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const filteredPlanners = planners.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.badge.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.assignedSection.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      
      {/* Header */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-[#0b2545] via-[#0f4833] to-[#071a12] text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black tracking-tight uppercase">
              PLANNERS MANAGEMENT
            </h3>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-emerald-400 text-slate-950 border border-emerald-300">
              {planners.filter(p => p.status === 'Active').length} ACTIVE PLANNERS
            </span>
          </div>
          <p className="text-xs text-slate-200 font-medium">
            Manage authorized divisional planners, assign territorial railway sections, and audit block request quotas.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsAssignModalOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5 text-emerald-300" />
            <span>ASSIGN SECTION</span>
          </button>

          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>CREATE PLANNER</span>
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="p-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3 text-xs">
        <div className="relative w-full sm:w-72">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search planner name, badge, section..."
            className="w-full pl-8 pr-3 py-1.5 bg-white text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0f4833]"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        <span className="text-[11px] text-slate-500 font-semibold hidden sm:inline-block">
          Total Registered: {planners.length} Officers
        </span>
      </div>

      {/* Planners Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px] tracking-wider">
            <tr>
              <th className="p-3.5 pl-5">Planner Name & Badge</th>
              <th className="p-3.5">Assigned Section</th>
              <th className="p-3.5">Division</th>
              <th className="p-3.5">Status</th>
              <th className="p-3.5">Current Requests</th>
              <th className="p-3.5 pr-5 text-right">Admin Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
            {filteredPlanners.map((p) => {
              const isActive = p.status === 'Active';

              return (
                <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-3.5 pl-5">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg font-black text-xs flex items-center justify-center ${
                        isActive ? 'bg-[#0f4833] text-white' : 'bg-slate-200 text-slate-600'
                      }`}>
                        {p.badge.slice(0, 2)}
                      </div>
                      <div>
                        <strong className="text-slate-900 block text-xs">{p.name}</strong>
                        <span className="text-[10px] font-mono text-slate-500">Badge ID: {p.badge}</span>
                      </div>
                    </div>
                  </td>

                  <td className="p-3.5">
                    <div className="font-bold text-[#0b2545]">{p.assignedSection}</div>
                  </td>

                  <td className="p-3.5 text-slate-600 font-semibold">
                    {p.division}
                  </td>

                  <td className="p-3.5">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-extrabold border ${
                        isActive
                          ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                          : 'bg-slate-100 text-slate-600 border-slate-300'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-emerald-600' : 'bg-slate-400'}`} />
                      <span>{p.status}</span>
                    </span>
                  </td>

                  <td className="p-3.5">
                    <span className="font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                      {p.currentRequests} Requests
                    </span>
                  </td>

                  <td className="p-3.5 pr-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => setIsAssignModalOpen(true)}
                        className="px-2.5 py-1 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded-lg text-[11px] font-bold transition-colors cursor-pointer"
                      >
                        Reassign
                      </button>

                      <button
                        onClick={() => handleToggleStatus(p.id)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200'
                            : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200'
                        }`}
                      >
                        {isActive ? 'Deactivate' : 'Activate'}
                      </button>

                      <button
                        onClick={() => handleRemovePlanner(p.id)}
                        className="px-2 py-1 text-slate-400 hover:text-rose-600 transition-colors text-xs"
                        title="Remove Planner"
                      >
                        ×
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500 font-medium">
        <span>Admin Governance: Planners formulate maintenance requests; Admin grants zonal clearance.</span>
        <span>SCR Zonal Directorate</span>
      </div>

      {/* Modals */}
      <AssignPlannerModal
        isOpen={isAssignModalOpen}
        onClose={() => setIsAssignModalOpen(false)}
        planners={planners}
        onAssign={handleAssignSection}
      />

      <CreatePlannerModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreatePlanner={handleCreatePlanner}
      />

    </div>
  );
}
