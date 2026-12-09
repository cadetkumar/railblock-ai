import React, { useState } from 'react';
import {
  X,
  UserPlus,
  CheckCircle2,
  ShieldCheck,
  Building2,
  Train
} from 'lucide-react';

export default function CreatePlannerModal({ isOpen, onClose, onCreatePlanner }) {
  if (!isOpen) return null;

  const [name, setName] = useState('');
  const [badge, setBadge] = useState('SC-PLN-05');
  const [section, setSection] = useState('SECUNDERABAD → KAZIPET (SC-KZP-01)');
  const [division, setDivision] = useState('Secunderabad (SCR)');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleCreate = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      alert('Please enter planner name.');
      return;
    }

    onCreatePlanner({
      id: `PLN-${Date.now().toString().slice(-3)}`,
      name,
      badge,
      assignedSection: section,
      division,
      status: 'Active',
      currentRequests: 0,
      phone: '+91 94901 82991'
    });

    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setName('');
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
              <UserPlus className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-black tracking-tight uppercase">
                CREATE NEW RAILWAY PLANNER
              </h3>
              <span className="text-[11px] text-emerald-200">
                Register Authorized Divisional Block Planning Officer
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleCreate} className="p-6 space-y-4 text-xs">
          
          <div className="space-y-1">
            <label className="text-xs font-black uppercase text-slate-700 tracking-wider block">
              Planner Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. S. Venkat Rao, SSE (P-Way)"
              className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-bold focus:ring-2 focus:ring-[#0f4833] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase text-slate-700 tracking-wider block">
                Badge / Desk ID
              </label>
              <input
                type="text"
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-mono font-bold focus:ring-2 focus:ring-[#0f4833] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase text-slate-700 tracking-wider block">
                Division / Zone
              </label>
              <input
                type="text"
                value={division}
                onChange={(e) => setDivision(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-bold focus:ring-2 focus:ring-[#0f4833] focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-black uppercase text-slate-700 tracking-wider block">
              Assigned Railway Section
            </label>
            <select
              value={section}
              onChange={(e) => setSection(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-bold focus:ring-2 focus:ring-[#0f4833] focus:outline-none"
            >
              <option value="SECUNDERABAD → KAZIPET (SC-KZP-01)">SECUNDERABAD → KAZIPET (SC-KZP-01)</option>
              <option value="HYDERABAD → SECUNDERABAD (HYD-SC-01)">HYDERABAD → SECUNDERABAD (HYD-SC-01)</option>
              <option value="KAZIPET → VIJAYAWADA (KZP-BZA-01)">KAZIPET → VIJAYAWADA (KZP-BZA-01)</option>
              <option value="VIJAYAWADA → RAJAHMUNDRY (BZA-RJY-01)">VIJAYAWADA → RAJAHMUNDRY (BZA-RJY-01)</option>
            </select>
          </div>

          {isSuccess && (
            <div className="p-3 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-950 font-bold text-center flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <span>Planner registered successfully!</span>
            </div>
          )}

          {/* Actions */}
          <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-200"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#0f4833] hover:bg-[#0c3928] text-white font-extrabold text-xs shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <UserPlus className="w-4 h-4 text-emerald-300" />
              <span>CREATE PLANNER</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
