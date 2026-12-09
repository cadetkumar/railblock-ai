import React, { useState } from 'react';
import {
  Network,
  MapPin,
  Train,
  SlidersHorizontal,
  Wrench,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Eye,
  Search,
  Filter,
  Users
} from 'lucide-react';
import SectionDetailModal from './SectionDetailModal';

export default function RailwaySectionsModule({ onSelectSection }) {
  const [sections, setSections] = useState([
    {
      id: 'SEC-01',
      code: 'SC-KZP-01',
      name: 'SECUNDERABAD → KAZIPET',
      stationsCount: 8,
      tracksCount: 4,
      trainsToday: 24,
      maintenanceCount: 3,
      status: 'Operational',
      assignedPlanner: 'SC-KZP-01',
      stationsList: [
        { name: 'Secunderabad', code: 'SC', km: 'KM 0' },
        { name: 'Moula Ali', code: 'MLY', km: 'KM 7.2' },
        { name: 'Cherlapalli', code: 'CHZ', km: 'KM 14.8' },
        { name: 'Ghatkesar', code: 'GT', km: 'KM 21.4' },
        { name: 'Bhongir', code: 'BG', km: 'KM 47.1' },
        { name: 'Aler', code: 'ALER', km: 'KM 69.5' },
        { name: 'Jangaon', code: 'ZN', km: 'KM 84.0' },
        { name: 'Kazipet Jn', code: 'KZP', km: 'KM 132.0' }
      ]
    },
    {
      id: 'SEC-02',
      code: 'HYD-SC-01',
      name: 'HYDERABAD → SECUNDERABAD',
      stationsCount: 6,
      tracksCount: 3,
      trainsToday: 18,
      maintenanceCount: 1,
      status: 'Operational',
      assignedPlanner: 'HYD-SC-01',
      stationsList: [
        { name: 'Hyderabad Deccan', code: 'HYB', km: 'KM 0' },
        { name: 'Lakdikapul', code: 'LKPL', km: 'KM 1.5' },
        { name: 'Khairatabad', code: 'KQD', km: 'KM 3.2' },
        { name: 'Necklace Road', code: 'NLRD', km: 'KM 4.8' },
        { name: 'Hussain Sagar', code: 'HSJ', km: 'KM 6.9' },
        { name: 'Secunderabad', code: 'SC', km: 'KM 9.8' }
      ]
    },
    {
      id: 'SEC-03',
      code: 'KZP-BZA-01',
      name: 'KAZIPET → VIJAYAWADA',
      stationsCount: 14,
      tracksCount: 4,
      trainsToday: 32,
      maintenanceCount: 2,
      status: 'Operational',
      assignedPlanner: 'KZP-BZA-01',
      stationsList: [
        { name: 'Kazipet Jn', code: 'KZP', km: 'KM 0' },
        { name: 'Warangal', code: 'WL', km: 'KM 10.2' },
        { name: 'Nekkonda', code: 'NKD', km: 'KM 39.8' },
        { name: 'Kesamudram', code: 'KDM', km: 'KM 55.4' },
        { name: 'Mahbubabad', code: 'MABD', km: 'KM 70.6' },
        { name: 'Dornakal Jn', code: 'DKJ', km: 'KM 94.7' },
        { name: 'Khammam', code: 'KMT', km: 'KM 117.3' },
        { name: 'Vijayawada Jn', code: 'BZA', km: 'KM 217.0' }
      ]
    },
    {
      id: 'SEC-04',
      code: 'BZA-RJY-01',
      name: 'VIJAYAWADA → RAJAHMUNDRY',
      stationsCount: 10,
      tracksCount: 3,
      trainsToday: 28,
      maintenanceCount: 1,
      status: 'Operational',
      assignedPlanner: 'SC-VJA-02',
      stationsList: [
        { name: 'Vijayawada Jn', code: 'BZA', km: 'KM 0' },
        { name: 'Gannavaram', code: 'GWM', km: 'KM 20.1' },
        { name: 'Eluru', code: 'EE', km: 'KM 60.3' },
        { name: 'Tadepalligudem', code: 'TDD', km: 'KM 107.9' },
        { name: 'Nidadavolu', code: 'NDD', km: 'KM 127.8' },
        { name: 'Rajahmundry', code: 'RJY', km: 'KM 150.1' }
      ]
    }
  ]);

  const [selectedSectionModal, setSelectedSectionModal] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSections = sections.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.assignedPlanner.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenSectionModal = (sec) => {
    setSelectedSectionModal(sec);
    if (onSelectSection) onSelectSection(sec);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      
      {/* Header */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-[#0b2545] via-[#0f4833] to-[#0a2e20] text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
              <Network className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black tracking-tight uppercase">
              RAILWAY SECTIONS (ZONAL CORRIDORS)
            </h3>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-emerald-400 text-slate-950 border border-emerald-300">
              {sections.length} ACTIVE CORRIDORS
            </span>
          </div>
          <p className="text-xs text-slate-200 font-medium">
            Monitor infrastructure inventory, track configuration, train volume, and assigned divisional planners.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search section or planner..."
            className="w-full pl-8 pr-3 py-1.5 bg-white/10 hover:bg-white/15 focus:bg-white text-xs text-white focus:text-slate-900 placeholder-slate-300 focus:placeholder-slate-400 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-all"
          />
          <Search className="w-3.5 h-3.5 text-slate-300 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Sections Grid / List */}
      <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredSections.map((sec) => (
          <div
            key={sec.id}
            className="p-4 rounded-xl border border-slate-200 bg-white hover:border-[#0f4833] hover:shadow-md transition-all flex flex-col justify-between space-y-3"
          >
            {/* Top Code & Status */}
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-black px-2 py-0.5 rounded bg-slate-100 text-slate-800 border border-slate-300">
                    {sec.code}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>{sec.status}</span>
                  </span>
                </div>
                <h4 className="text-sm font-black text-[#0b2545] tracking-tight mt-1.5">
                  {sec.name}
                </h4>
              </div>

              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Planner</span>
                <span className="font-mono text-xs font-bold text-[#0f4833]">{sec.assignedPlanner}</span>
              </div>
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-4 gap-2 text-center bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-xs">
              <div>
                <span className="text-[10px] text-slate-500 uppercase font-bold block">Stations</span>
                <span className="font-black text-slate-900 text-xs">{sec.stationsCount}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase font-bold block">Tracks</span>
                <span className="font-black text-slate-900 text-xs">{sec.tracksCount}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase font-bold block">Trains Today</span>
                <span className="font-black text-blue-800 text-xs">{sec.trainsToday}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase font-bold block">Issues</span>
                <span className={`font-black text-xs ${sec.maintenanceCount > 1 ? 'text-amber-700' : 'text-slate-800'}`}>
                  {sec.maintenanceCount}
                </span>
              </div>
            </div>

            {/* Bottom Action */}
            <div className="pt-1 flex items-center justify-between">
              <span className="text-[11px] text-slate-500 font-medium">
                Double Broad Gauge (1676mm) • Electrified 25kV
              </span>

              <button
                onClick={() => handleOpenSectionModal(sec)}
                className="px-3.5 py-1.5 rounded-lg bg-[#0f4833] hover:bg-[#0c3928] text-white font-extrabold text-xs shadow-2xs transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-emerald-300" />
                <span>VIEW SECTION</span>
                <ChevronRight className="w-3.5 h-3.5 text-emerald-300" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Section Detail Modal */}
      <SectionDetailModal
        isOpen={!!selectedSectionModal}
        onClose={() => setSelectedSectionModal(null)}
        section={selectedSectionModal}
      />

    </div>
  );
}
