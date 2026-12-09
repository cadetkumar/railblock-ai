import React from 'react';
import {
  Network,
  Train,
  MapPin,
  SlidersHorizontal,
  Wrench,
  ShieldCheck,
  Radio,
  Clock
} from 'lucide-react';

export default function PlannerSectionOverview({ activeSection }) {
  const section = activeSection || {
    id: 'SC-KZP-01',
    name: 'SECUNDERABAD → KAZIPET',
    kmRange: 'KM 0.0 - 132.8',
    trainsToday: 24,
    stationsCount: 8,
    tracksCount: 4,
    maintenanceIssuesCount: 3
  };

  return (
    <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
      
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-black uppercase tracking-wider text-[#0f4833] bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#0f4833]" />
              MY ASSIGNED SECTION
            </span>
            <span className="font-mono text-xs font-black bg-slate-900 text-white px-2 py-0.5 rounded">
              {section.id}
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-[#0b2545] tracking-tight uppercase">
            {section.name}
          </h2>

          <p className="text-xs text-slate-500 font-medium">
            South Central Railway • Main Grand Trunk Corridor ({section.kmRange || 'KM 0.0 - 132.8'}) • 130 km/h Sectional Speed
          </p>
        </div>

        {/* 4 Compact Operational Indicators (Item 5: 24 Trains Today, 8 Stations, 4 Tracks, 3 Maintenance Issues) */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 shrink-0">
          
          {/* Trains Today */}
          <div className="px-3.5 py-2.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-950 flex items-center gap-3 shadow-2xs">
            <div className="p-2 rounded-lg bg-blue-600 text-white font-black text-xs">
              <Train className="w-4 h-4" />
            </div>
            <div>
              <span className="text-base sm:text-lg font-black font-mono leading-none block">
                {section.trainsToday || 24}
              </span>
              <span className="text-[10px] uppercase font-bold text-blue-800 tracking-tight">
                Trains Today
              </span>
            </div>
          </div>

          {/* Stations */}
          <div className="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 flex items-center gap-3 shadow-2xs">
            <div className="p-2 rounded-lg bg-slate-800 text-white font-black text-xs">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <span className="text-base sm:text-lg font-black font-mono leading-none block">
                {section.stationsCount || 8}
              </span>
              <span className="text-[10px] uppercase font-bold text-slate-600 tracking-tight">
                Stations
              </span>
            </div>
          </div>

          {/* Tracks */}
          <div className="px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 flex items-center gap-3 shadow-2xs">
            <div className="p-2 rounded-lg bg-[#0f4833] text-white font-black text-xs">
              <SlidersHorizontal className="w-4 h-4" />
            </div>
            <div>
              <span className="text-base sm:text-lg font-black font-mono leading-none block">
                {section.tracksCount || 4}
              </span>
              <span className="text-[10px] uppercase font-bold text-emerald-800 tracking-tight">
                Tracks (T1-T4)
              </span>
            </div>
          </div>

          {/* Maintenance Issues */}
          <div className="px-3.5 py-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 flex items-center gap-3 shadow-2xs">
            <div className="p-2 rounded-lg bg-amber-500 text-slate-950 font-black text-xs">
              <Wrench className="w-4 h-4" />
            </div>
            <div>
              <span className="text-base sm:text-lg font-black font-mono leading-none block text-amber-900">
                {section.maintenanceIssuesCount || 3}
              </span>
              <span className="text-[10px] uppercase font-bold text-amber-800 tracking-tight">
                Issues in Section
              </span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
