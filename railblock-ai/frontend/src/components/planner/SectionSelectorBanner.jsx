import React, { useState } from 'react';
import {
  MapPin,
  ChevronDown,
  CheckCircle2,
  AlertOctagon,
  AlertTriangle,
  Radio,
  Train,
  Zap,
  Activity,
  Layers,
  Sparkles,
  SlidersHorizontal,
  Info
} from 'lucide-react';

export default function SectionSelectorBanner({
  sections,
  activeSection,
  onSelectSection
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <div className="bg-white rounded-2xl border-2 border-[#0f4833]/30 shadow-md overflow-hidden">
      
      {/* Top Main Section Selector Bar */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-[#071a12] via-[#0a2f20] to-[#0b2545] text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Left: Section Identity */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-extrabold tracking-widest uppercase text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800/70">
              MY RAILWAY SECTION
            </span>
            <span className="text-xs font-mono font-bold text-slate-300">
              ID: {activeSection.id}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white tracking-tight flex items-center gap-2">
              <span>{activeSection.name}</span>
            </h2>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{activeSection.operationalStatus}</span>
            </div>
          </div>

          <p className="text-xs text-slate-300 font-medium">
            {activeSection.details} • {activeSection.trackType} • Max Speed: {activeSection.maxSpeed}
          </p>
        </div>

        {/* Right: Interactive Section Switcher Dropdown */}
        <div className="relative shrink-0">
          <div className="text-[10px] font-bold uppercase text-slate-300 mb-1 text-right hidden sm:block">
            Authorized Section Desk
          </div>
          
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="w-full sm:w-auto px-4 py-2.5 bg-white text-[#0b2545] hover:bg-slate-50 font-extrabold text-xs rounded-xl shadow-md border border-slate-200 transition-all flex items-center justify-between gap-3 cursor-pointer"
          >
            <div className="flex items-center gap-2 text-left">
              <MapPin className="w-4 h-4 text-[#0f4833]" />
              <div>
                <div className="leading-tight">{activeSection.name}</div>
                <div className="text-[10px] text-slate-500 font-normal">Switch Railway Section</div>
              </div>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-500" />
          </button>

          {/* Dropdown Options */}
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden z-40 animate-in fade-in duration-150 text-xs">
              <div className="p-2.5 bg-slate-900 text-white font-bold text-[11px] uppercase tracking-wider flex items-center justify-between">
                <span>Select Operating Territory</span>
                <span className="text-[10px] text-emerald-400 font-mono">SCR Division</span>
              </div>
              <div className="p-1.5 space-y-1">
                {sections.map((sec) => (
                  <button
                    key={sec.id}
                    onClick={() => {
                      onSelectSection(sec);
                      setDropdownOpen(false);
                    }}
                    className={`w-full text-left p-2.5 rounded-lg transition-all flex items-start justify-between gap-2 cursor-pointer ${
                      sec.id === activeSection.id
                        ? 'bg-emerald-50 text-[#0f4833] font-bold border border-emerald-200'
                        : 'text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <div>
                      <div className="font-extrabold">{sec.name}</div>
                      <div className="text-[10px] text-slate-500">{sec.id} • {sec.kmRange}</div>
                    </div>
                    <span
                      className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded ${
                        sec.statusBadge === 'Critical Issue'
                          ? 'bg-rose-100 text-rose-800'
                          : sec.statusBadge === 'Maintenance Active'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {sec.statusBadge}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>

      {/* Subsystems Live Status Strip */}
      <div className="px-4 py-3 bg-[#f3f7f4] border-t border-slate-200/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-slate-700 font-bold shrink-0">
          <Activity className="w-4 h-4 text-[#0f4833]" />
          <span>SECTION {activeSection.id} SUBSYSTEMS:</span>
        </div>

        {/* 5 Subsystems */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 w-full sm:w-auto text-[11px]">
          {activeSection.subsystems.map((sub, idx) => (
            <div
              key={idx}
              className={`px-3 py-1.5 rounded-lg border font-bold flex items-center justify-between gap-2 ${
                sub.status === 'defect'
                  ? 'bg-rose-50 border-rose-300 text-rose-800'
                  : sub.status === 'inspection'
                  ? 'bg-amber-50 border-amber-300 text-amber-800'
                  : 'bg-white border-slate-200 text-slate-800'
              }`}
            >
              <span>{sub.name}</span>
              <span className="flex items-center gap-1">
                {sub.status === 'defect' ? (
                  <span className="flex items-center gap-0.5 text-rose-700">
                    <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse" />
                    <span>Defect</span>
                  </span>
                ) : sub.status === 'inspection' ? (
                  <span className="flex items-center gap-0.5 text-amber-700">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    <span>Due</span>
                  </span>
                ) : (
                  <span className="flex items-center gap-0.5 text-emerald-700">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>OK</span>
                  </span>
                )}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
