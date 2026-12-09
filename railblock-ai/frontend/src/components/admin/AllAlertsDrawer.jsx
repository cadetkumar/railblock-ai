import React, { useState } from 'react';
import {
  X,
  AlertOctagon,
  AlertTriangle,
  Clock,
  Filter,
  CheckCircle2,
  Train,
  Wrench,
  Zap,
  Radio,
  Search,
  ExternalLink
} from 'lucide-react';

export default function AllAlertsDrawer({ isOpen, onClose, onSelectAlert }) {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  if (!isOpen) return null;

  const alerts = [
    {
      id: 'ALT-101',
      severity: 'critical',
      title: 'Track Defect - Longitudinal Micro-Fissure',
      section: 'Section A-B (KM 142/6)',
      dept: 'Track Engineering',
      time: '5 min ago',
      details: 'Ultrasonic rail flaw detector detected internal weld fissure on Up Line. Urgent maintenance block required.',
      status: 'Action Required',
      icon: AlertOctagon
    },
    {
      id: 'ALT-102',
      severity: 'warning',
      title: 'Train Conflict - Express 12723 Overlap',
      section: 'Section A-B',
      dept: 'Operations',
      time: '12 min ago',
      details: 'Telangana Express timetable intersects with requested Track Defect work window at 14:30.',
      status: 'AI Solution Available',
      icon: Train
    },
    {
      id: 'ALT-103',
      severity: 'pending',
      title: 'OHE Catenary Wire Tension Check',
      section: 'Section B-C (KM 28.2)',
      dept: 'Traction / OHE',
      time: '24 min ago',
      details: 'Scheduled thermal expansion inspection for overhead catenary wires.',
      status: 'Bundled with AI Block',
      icon: Zap
    },
    {
      id: 'ALT-104',
      severity: 'warning',
      title: 'Point Machine 104 Intermittent Resistance',
      section: 'Cherlapalli Yard',
      dept: 'Signal & Telecom',
      time: '45 min ago',
      details: 'Point detection circuit reported transient 4-ohm impedance shift.',
      status: 'Under Investigation',
      icon: Radio
    },
    {
      id: 'ALT-105',
      severity: 'resolved',
      title: 'Speed Restriction Revoked (Section C-D)',
      section: 'Cherlapalli ⇄ Kazipet',
      dept: 'Civil Engineering',
      time: '1h 10m ago',
      details: 'Deep screening track work completed. Line cleared for full 130 km/h speed.',
      status: 'Resolved',
      icon: CheckCircle2
    }
  ];

  const filtered = alerts.filter((a) => {
    if (filter === 'critical' && a.severity !== 'critical') return false;
    if (filter === 'warning' && a.severity !== 'warning') return false;
    if (filter === 'resolved' && a.severity !== 'resolved') return false;
    if (search && !a.title.toLowerCase().includes(search.toLowerCase()) && !a.section.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-xl bg-white h-full shadow-2xl flex flex-col border-l border-slate-200 animate-in slide-in-from-right duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 bg-[#0b2545] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <AlertOctagon className="w-5 h-5 text-rose-400" />
            <div>
              <h3 className="text-sm font-extrabold tracking-tight uppercase">
                Corridor Alerts & Conflict Center
              </h3>
              <span className="text-[11px] text-slate-300 font-medium">
                Live Section Anomaly Registry
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter and Search Bar */}
        <div className="p-4 bg-slate-50 border-b border-slate-200 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search alert by keyword, section, or train..."
              className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0f4833]"
            />
          </div>

          <div className="flex items-center gap-2 text-xs">
            {['all', 'critical', 'warning', 'resolved'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 rounded-lg font-bold capitalize transition-colors cursor-pointer ${
                  filter === f
                    ? 'bg-[#0f4833] text-white shadow-2xs'
                    : 'bg-white text-slate-600 border border-slate-300 hover:bg-slate-100'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* List of Alerts */}
        <div className="p-4 flex-1 overflow-y-auto space-y-3 custom-scrollbar">
          {filtered.map((alert) => {
            const isCritical = alert.severity === 'critical';
            const isWarning = alert.severity === 'warning';
            const isResolved = alert.severity === 'resolved';

            return (
              <div
                key={alert.id}
                onClick={() => {
                  if (onSelectAlert) onSelectAlert(alert);
                }}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  isCritical
                    ? 'bg-rose-50/70 border-rose-200 hover:border-rose-400'
                    : isWarning
                    ? 'bg-amber-50/70 border-amber-200 hover:border-amber-400'
                    : isResolved
                    ? 'bg-emerald-50/70 border-emerald-200 hover:border-emerald-400'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`p-1.5 rounded-lg ${
                        isCritical
                          ? 'bg-rose-600 text-white'
                          : isWarning
                          ? 'bg-amber-500 text-slate-900'
                          : isResolved
                          ? 'bg-emerald-600 text-white'
                          : 'bg-blue-600 text-white'
                      }`}
                    >
                      <alert.icon className="w-4 h-4" />
                    </span>
                    <div>
                      <h4 className="text-xs font-black text-slate-900 leading-tight">
                        {alert.title}
                      </h4>
                      <span className="text-[11px] font-bold text-slate-600">
                        {alert.section}
                      </span>
                    </div>
                  </div>

                  <span className="text-[10px] font-medium text-slate-400">
                    {alert.time}
                  </span>
                </div>

                <p className="text-xs text-slate-600 my-2 leading-relaxed">
                  {alert.details}
                </p>

                <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between text-xs">
                  <span className="text-[11px] font-semibold text-slate-500">
                    Dept: <strong className="text-slate-700">{alert.dept}</strong>
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded font-extrabold text-[10px] ${
                      isCritical
                        ? 'bg-rose-200 text-rose-900'
                        : isWarning
                        ? 'bg-amber-200 text-amber-900'
                        : isResolved
                        ? 'bg-emerald-200 text-emerald-900'
                        : 'bg-blue-200 text-blue-900'
                    }`}
                  >
                    {alert.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <span className="text-xs text-slate-500">Showing {filtered.length} total alerts</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer"
          >
            Close Panel
          </button>
        </div>

      </div>
    </div>
  );
}
