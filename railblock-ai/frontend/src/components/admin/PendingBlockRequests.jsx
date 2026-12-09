import React, { useState } from 'react';
import {
  FileCheck2,
  Filter,
  ArrowUpDown,
  Clock,
  Train,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  SlidersHorizontal,
  Eye,
  Wrench,
  Zap,
  Radio,
  Layers,
  Send,
  User,
  MapPin,
  Calendar
} from 'lucide-react';

export default function PendingBlockRequests({
  blockRequests,
  onReviewRequest,
  onOpenNotificationModal,
  selectedFilterSection = 'all'
}) {
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [sectionFilter, setSectionFilter] = useState(selectedFilterSection || 'all');
  const [trackFilter, setTrackFilter] = useState('all');
  const [plannerFilter, setPlannerFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('priority');

  // Filter requests
  const filtered = blockRequests.filter((req) => {
    if (priorityFilter !== 'all' && req.priority.toLowerCase() !== priorityFilter.toLowerCase()) return false;
    if (sectionFilter !== 'all' && req.sectionCode !== sectionFilter && req.section !== sectionFilter) return false;
    if (trackFilter !== 'all' && req.track !== trackFilter) return false;
    if (plannerFilter !== 'all' && req.planner !== plannerFilter) return false;
    if (statusFilter !== 'all' && req.status.toLowerCase() !== statusFilter.toLowerCase()) return false;
    return true;
  });

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'priority') {
      const pOrder = { CRITICAL: 4, HIGH: 3, MEDIUM: 2, LOW: 1 };
      return (pOrder[b.priority] || 0) - (pOrder[a.priority] || 0);
    }
    if (sortBy === 'time') {
      return a.requestedTime.localeCompare(b.requestedTime);
    }
    if (sortBy === 'trains') {
      return b.affectedTrains - a.affectedTrains;
    }
    return 0;
  });

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'CRITICAL':
        return 'bg-rose-100 text-rose-900 border-rose-300 font-extrabold';
      case 'HIGH':
        return 'bg-amber-100 text-amber-950 border-amber-300 font-extrabold';
      case 'MEDIUM':
        return 'bg-blue-100 text-blue-900 border-blue-300 font-bold';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-300 font-semibold';
    }
  };

  const getStatusBadge = (status) => {
    if (status.includes('Approved') || status.includes('Notified')) {
      return 'bg-emerald-100 text-emerald-900 border-emerald-300';
    }
    if (status.includes('Revision') || status.includes('Change')) {
      return 'bg-orange-100 text-orange-900 border-orange-300';
    }
    if (status.includes('Reject')) {
      return 'bg-rose-100 text-rose-900 border-rose-300';
    }
    return 'bg-amber-50 text-amber-900 border-amber-300 animate-pulse';
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      
      {/* Header Area */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-[#0b2545] via-[#0d3b66] to-[#0f4833] text-white flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-black tracking-tight text-white uppercase">
              PENDING BLOCK REQUESTS
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-amber-400 text-slate-950 border border-amber-300 shadow-xs">
              {blockRequests.filter(r => r.status === 'Awaiting Admin Review').length} ACTION REQUIRED
            </span>
          </div>
          <p className="text-xs text-slate-200 font-medium">
            Review maintenance block requests submitted by Railway Planners. Modify schedule, check train conflicts, approve, and notify departments.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto text-xs">
          <span className="text-[11px] font-mono text-emerald-300 font-semibold bg-white/10 px-2.5 py-1 rounded-lg border border-white/20">
            Total In Queue: {blockRequests.length}
          </span>
        </div>
      </div>

      {/* Operational Filter Strip */}
      <div className="p-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
        
        {/* Filters Group */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 text-slate-500 font-bold text-[11px] uppercase mr-1">
            <Filter className="w-3.5 h-3.5 text-[#0f4833]" />
            <span>Filter By:</span>
          </div>

          {/* Priority */}
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0f4833]"
          >
            <option value="all">Priority: All</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          {/* Section */}
          <select
            value={sectionFilter}
            onChange={(e) => setSectionFilter(e.target.value)}
            className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0f4833]"
          >
            <option value="all">Section: All</option>
            <option value="SC-KZP-01">SECUNDERABAD → KAZIPET (SC-KZP-01)</option>
            <option value="HYD-SC-01">HYDERABAD → SECUNDERABAD (HYD-SC-01)</option>
            <option value="KZP-BZA-01">KAZIPET → VIJAYAWADA (KZP-BZA-01)</option>
            <option value="BZA-RJY-01">VIJAYAWADA → RAJAHMUNDRY (BZA-RJY-01)</option>
          </select>

          {/* Track */}
          <select
            value={trackFilter}
            onChange={(e) => setTrackFilter(e.target.value)}
            className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0f4833]"
          >
            <option value="all">Track: All</option>
            <option value="T1">Track T1 (Up Main)</option>
            <option value="T2">Track T2 (Dn Main)</option>
            <option value="T3">Track T3 (Loop 1)</option>
            <option value="T4">Track T4 (Loop 2)</option>
          </select>

          {/* Planner */}
          <select
            value={plannerFilter}
            onChange={(e) => setPlannerFilter(e.target.value)}
            className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0f4833]"
          >
            <option value="all">Planner: All</option>
            <option value="SC-KZP-01">Planner SC-KZP-01</option>
            <option value="HYD-SC-01">Planner HYD-SC-01</option>
            <option value="KZP-BZA-01">Planner KZP-BZA-01</option>
            <option value="SC-KZP-02">Planner SC-KZP-02</option>
          </select>

          {/* Status */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0f4833]"
          >
            <option value="all">Status: All</option>
            <option value="Awaiting Admin Review">Awaiting Review</option>
            <option value="Approved">Approved</option>
            <option value="In Revision">In Revision</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        {/* Sort Group */}
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold text-slate-500 uppercase">Sort:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0f4833]"
          >
            <option value="priority">Priority (Highest First)</option>
            <option value="time">Requested Window</option>
            <option value="trains">Affected Trains Impact</option>
          </select>

          {(priorityFilter !== 'all' || sectionFilter !== 'all' || trackFilter !== 'all' || plannerFilter !== 'all' || statusFilter !== 'all') && (
            <button
              onClick={() => {
                setPriorityFilter('all');
                setSectionFilter('all');
                setTrackFilter('all');
                setPlannerFilter('all');
                setStatusFilter('all');
              }}
              className="px-2 py-1 text-[11px] font-bold text-rose-700 hover:text-rose-900 underline cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Block Requests List */}
      <div className="divide-y divide-slate-200">
        {sorted.length === 0 ? (
          <div className="p-10 text-center text-slate-500 space-y-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto opacity-70" />
            <p className="text-sm font-bold text-slate-800">No Block Requests match the selected filters.</p>
            <p className="text-xs text-slate-500">Adjust the filters above to inspect pending requests.</p>
          </div>
        ) : (
          sorted.map((req) => {
            const isPending = req.status === 'Awaiting Admin Review';
            const hasConflict = req.conflicts > 0;

            return (
              <div
                key={req.id}
                className={`p-4 sm:p-5 transition-all hover:bg-slate-50/80 ${
                  req.priority === 'CRITICAL' && isPending
                    ? 'bg-rose-50/20'
                    : isPending
                    ? 'bg-white'
                    : 'bg-slate-50/40 opacity-90'
                }`}
              >
                <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
                  
                  {/* Left Main Block Information */}
                  <div className="space-y-2.5 flex-1 min-w-0">
                    
                    {/* Top Tagline Row */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs sm:text-sm font-black text-[#0b2545] bg-slate-100 px-2.5 py-0.5 rounded border border-slate-300">
                        {req.id}
                      </span>

                      <span className={`px-2 py-0.5 rounded text-[11px] border ${getPriorityBadge(req.priority)}`}>
                        {req.priority === 'CRITICAL' ? '🔴 CRITICAL PRIORITY' : req.priority === 'HIGH' ? '🟠 HIGH PRIORITY' : req.priority}
                      </span>

                      <span className={`px-2 py-0.5 rounded text-[11px] border font-bold ${getStatusBadge(req.status)}`}>
                        ● {req.status}
                      </span>

                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium ml-auto sm:ml-0">
                        <User className="w-3.5 h-3.5 text-slate-400" />
                        <span>Planner: <strong className="text-slate-800 font-mono">{req.planner}</strong></span>
                      </div>
                    </div>

                    {/* Section & Track & Maintenance Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 text-xs">
                      
                      {/* Section */}
                      <div className="sm:col-span-4 bg-slate-50 p-2.5 rounded-xl border border-slate-200/90">
                        <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#0f4833]" />
                          <span>Railway Section</span>
                        </div>
                        <div className="font-extrabold text-[#0b2545] text-xs sm:text-sm mt-0.5 truncate">
                          {req.section}
                        </div>
                        <div className="text-[10px] font-mono text-slate-500 mt-0.5">
                          Code: {req.sectionCode}
                        </div>
                      </div>

                      {/* Track & Maintenance Type */}
                      <div className="sm:col-span-5 bg-slate-50 p-2.5 rounded-xl border border-slate-200/90">
                        <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1">
                          <SlidersHorizontal className="w-3 h-3 text-[#0f4833]" />
                          <span>Track & Maintenance Work</span>
                        </div>
                        <div className="font-bold text-slate-900 mt-0.5 flex items-center gap-1.5">
                          <span className="px-1.5 py-0.5 rounded bg-[#0f4833] text-white font-mono text-xs font-black">
                            {req.track}
                          </span>
                          <span className="truncate">{req.maintenanceType}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] text-slate-500 mt-1">
                          <span>Departments:</span>
                          <span className="font-semibold text-slate-700">{req.departments.join(', ')}</span>
                        </div>
                      </div>

                      {/* Requested Window */}
                      <div className="sm:col-span-3 bg-slate-50 p-2.5 rounded-xl border border-slate-200/90">
                        <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#0f4833]" />
                          <span>Requested Window</span>
                        </div>
                        <div className="font-black text-[#0b2545] text-xs sm:text-sm mt-0.5">
                          {req.requestedTime}
                        </div>
                        <div className="text-[10px] font-semibold text-slate-600 mt-0.5">
                          Duration: {req.durationMinutes} mins
                        </div>
                      </div>

                    </div>

                    {/* Operational Impact Pill Row */}
                    <div className="flex flex-wrap items-center gap-3 text-xs pt-0.5">
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <Train className="w-3.5 h-3.5 text-blue-700" />
                        <span>Affected Trains: <strong className="text-blue-900 font-bold">{req.affectedTrains}</strong></span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <AlertTriangle className={`w-3.5 h-3.5 ${hasConflict ? 'text-rose-600' : 'text-emerald-600'}`} />
                        <span>Conflicts: </span>
                        <strong className={`font-bold ${hasConflict ? 'text-rose-700 font-extrabold' : 'text-emerald-700'}`}>
                          {req.conflicts} {hasConflict ? '(Overlap Detected)' : '(Clear)'}
                        </strong>
                      </div>

                      {req.aiRecommendedTime && (
                        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-900 font-semibold text-[11px]">
                          <Sparkles className="w-3 h-3 text-emerald-600" />
                          <span>AI Recommended Window: <strong className="font-mono text-emerald-950">{req.aiRecommendedTime}</strong></span>
                        </div>
                      )}
                    </div>

                  </div>

                  {/* Right Action Trigger */}
                  <div className="flex flex-row xl:flex-col items-center xl:items-end justify-between xl:justify-center gap-2 border-t xl:border-t-0 pt-3 xl:pt-0 border-slate-200 shrink-0">
                    
                    <button
                      onClick={() => onReviewRequest(req)}
                      className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#0f4833] hover:bg-[#0b3827] text-white font-extrabold text-xs shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Eye className="w-4 h-4 text-emerald-300" />
                      <span>REVIEW REQUEST</span>
                      <ChevronRight className="w-3.5 h-3.5 text-emerald-300" />
                    </button>

                    {req.status.includes('Approved') && (
                      <button
                        onClick={() => onOpenNotificationModal(req)}
                        className="w-full sm:w-auto px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300 text-[11px] font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Send className="w-3 h-3 text-emerald-700" />
                        <span>Re-notify Depts</span>
                      </button>
                    )}

                  </div>

                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer Guidance */}
      <div className="p-3 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-2">
        <div className="flex items-center gap-1.5 font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>Operational Block Approval Authority: <strong>Admin Control Desk (IRSE/Sr.DOM)</strong></span>
        </div>
        <div className="text-[10px] text-slate-400">
          Showing {sorted.length} of {blockRequests.length} total corridor block proposals
        </div>
      </div>

    </div>
  );
}
