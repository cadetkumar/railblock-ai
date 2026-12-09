import React from 'react';
import { Radio, Train, Network, Layers, AlertTriangle } from 'lucide-react';

export default function SectionOverviewHeader({ activeSection }) {
  const trainsCount = activeSection?.trainsToday || activeSection?.trains?.length || 24;
  const stationsCount = activeSection?.stationsCount || 8;
  const tracksCount = activeSection?.tracksCount || 4;
  const maintenanceCount = activeSection?.maintenanceIssuesCount || activeSection?.requests?.length || 3;

  return (
    <div className="bg-white rounded-xl border border-[#E5E0D5] p-4 sm:p-5 shadow-xs">
      
      {/* Top Title Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5E0D5]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#0B5D3B] bg-[#EBF4F0] px-2 py-0.5 rounded border border-emerald-300">
              MY RAILWAY SECTION
            </span>
            <span className="text-xs font-mono font-bold text-slate-500">
              Section ID: <strong className="text-[#12304A]">{activeSection.id}</strong>
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-[#12304A] tracking-tight mt-1">
            {activeSection.name}
          </h2>
          <p className="text-xs text-slate-600 font-medium mt-0.5">
            {activeSection.details || 'South Central Railway • Main Trunk Corridor'} • {activeSection.kmRange}
          </p>
        </div>

        {/* Live Corridor Status Indicator */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#EBF4F0] border border-emerald-300 text-xs font-black text-[#0B5D3B] self-start sm:self-center">
          <span className="w-2 h-2 rounded-full bg-[#0B5D3B] animate-pulse" />
          <span>Operational Section Control</span>
        </div>
      </div>

      {/* 4 Compact Operational Indicators */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-4">
        
        {/* 1. Trains Today */}
        <div className="p-3 rounded-lg bg-[#F7F5EF] border border-[#E5E0D5] flex items-center justify-between">
          <div>
            <div className="text-2xl font-black text-[#12304A] font-mono leading-none">
              {trainsCount}
            </div>
            <div className="text-xs font-extrabold text-slate-600 mt-1 uppercase tracking-wider">
              Trains Today
            </div>
          </div>
          <div className="w-8 h-8 rounded-lg bg-[#12304A]/10 text-[#12304A] flex items-center justify-center">
            <Train className="w-4 h-4" />
          </div>
        </div>

        {/* 2. Stations */}
        <div className="p-3 rounded-lg bg-[#F7F5EF] border border-[#E5E0D5] flex items-center justify-between">
          <div>
            <div className="text-2xl font-black text-[#12304A] font-mono leading-none">
              {stationsCount}
            </div>
            <div className="text-xs font-extrabold text-slate-600 mt-1 uppercase tracking-wider">
              Stations
            </div>
          </div>
          <div className="w-8 h-8 rounded-lg bg-[#0B5D3B]/10 text-[#0B5D3B] flex items-center justify-center">
            <Network className="w-4 h-4" />
          </div>
        </div>

        {/* 3. Active Tracks */}
        <div className="p-3 rounded-lg bg-[#F7F5EF] border border-[#E5E0D5] flex items-center justify-between">
          <div>
            <div className="text-2xl font-black text-[#12304A] font-mono leading-none">
              {tracksCount}
            </div>
            <div className="text-xs font-extrabold text-slate-600 mt-1 uppercase tracking-wider">
              Active Tracks
            </div>
          </div>
          <div className="w-8 h-8 rounded-lg bg-emerald-100 text-[#0B5D3B] flex items-center justify-center">
            <Layers className="w-4 h-4" />
          </div>
        </div>

        {/* 4. Maintenance Issues */}
        <div className="p-3 rounded-lg bg-[#F7F5EF] border border-[#E5E0D5] flex items-center justify-between">
          <div>
            <div className="text-2xl font-black text-[#D97706] font-mono leading-none">
              {maintenanceCount}
            </div>
            <div className="text-xs font-extrabold text-slate-600 mt-1 uppercase tracking-wider">
              Maintenance Issues
            </div>
          </div>
          <div className="w-8 h-8 rounded-lg bg-amber-100 text-[#D97706] flex items-center justify-center">
            <AlertTriangle className="w-4 h-4" />
          </div>
        </div>

      </div>

    </div>
  );
}
