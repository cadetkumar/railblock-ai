import React, { useState } from 'react';
import {
  X,
  Users,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  Building2,
  Train
} from 'lucide-react';

export default function AssignPlannerModal({
  isOpen,
  onClose,
  planners,
  onAssign
}) {
  if (!isOpen) return null;

  const [selectedPlannerId, setSelectedPlannerId] = useState(planners[0]?.id || '');
  const [selectedSection, setSelectedSection] = useState('SECUNDERABAD → KAZIPET (SC-KZP-01)');
  const [role, setRole] = useState('Railway Section Planner');
  const [isSuccess, setIsSuccess] = useState(false);

  const sectionsList = [
    'SECUNDERABAD → KAZIPET (SC-KZP-01)',
    'HYDERABAD → SECUNDERABAD (HYD-SC-01)',
    'KAZIPET → VIJAYAWADA (KZP-BZA-01)',
    'VIJAYAWADA → RAJAHMUNDRY (BZA-RJY-01)',
    'GUNTAKAL → WADI (GTL-WADI-01)'
  ];

  const handleSave = () => {
    if (onAssign) {
      onAssign(selectedPlannerId, selectedSection, role);
    }
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full border border-slate-200 overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-[#071a12] via-[#0f4833] to-[#0b2545] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-black tracking-tight uppercase">
                ASSIGN PLANNER TO SECTION
              </h3>
              <span className="text-[11px] text-emerald-200">
                Divisional Territory & Block Submission Authority
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-4 text-xs">
          
          {/* Select Planner */}
          <div className="space-y-1.5">
            <label className="text-xs font-black uppercase text-slate-700 tracking-wider block">
              Select Railway Planner
            </label>
            <select
              value={selectedPlannerId}
              onChange={(e) => setSelectedPlannerId(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-bold focus:ring-2 focus:ring-[#0f4833] focus:outline-none"
            >
              {planners.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.badge} • Currently: {p.assignedSection})
                </option>
              ))}
            </select>
          </div>

          {/* Select Railway Section */}
          <div className="space-y-1.5">
            <label className="text-xs font-black uppercase text-slate-700 tracking-wider block">
              Assign Railway Section
            </label>
            <select
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-bold focus:ring-2 focus:ring-[#0f4833] focus:outline-none"
            >
              {sectionsList.map((sec) => (
                <option key={sec} value={sec}>
                  {sec}
                </option>
              ))}
            </select>
          </div>

          {/* Role */}
          <div className="space-y-1.5">
            <label className="text-xs font-black uppercase text-slate-700 tracking-wider block">
              Operating Role
            </label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-bold focus:ring-2 focus:ring-[#0f4833] focus:outline-none"
            />
          </div>

          {isSuccess && (
            <div className="p-3 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-950 font-bold text-center flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <span>Section assigned successfully!</span>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-200"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-2.5 rounded-xl bg-[#0f4833] hover:bg-[#0c3928] text-white font-extrabold text-xs shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-300" />
            <span>ASSIGN SECTION</span>
          </button>
        </div>

      </div>
    </div>
  );
}
