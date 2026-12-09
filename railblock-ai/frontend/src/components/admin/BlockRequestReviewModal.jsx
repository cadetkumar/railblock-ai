import React, { useState, useEffect } from 'react';
import {
  X,
  Sparkles,
  CheckCircle2,
  Clock,
  Wrench,
  Zap,
  Radio,
  Train,
  AlertTriangle,
  Layers,
  ShieldCheck,
  Edit3,
  Sliders,
  Send,
  AlertCircle,
  MapPin,
  Calendar,
  Building2,
  Check,
  XCircle,
  HelpCircle,
  FileText,
  User,
  ArrowRight
} from 'lucide-react';

export default function BlockRequestReviewModal({
  isOpen,
  onClose,
  request,
  onApprove,
  onRequestChanges,
  onReject
}) {
  if (!isOpen || !request) return null;

  // Schedule Modification State
  const [selectedScheduleMode, setSelectedScheduleMode] = useState('planner'); // 'planner' | 'ai' | 'custom'
  const [customStartTime, setCustomStartTime] = useState('15:20');
  const [customEndTime, setCustomEndTime] = useState('16:30');
  const [activeWindow, setActiveWindow] = useState(request.requestedTime);

  // Reasons for Reject / Request changes
  const [showReasonModal, setShowReasonModal] = useState(null); // 'change' | 'reject' | null
  const [actionReason, setActionReason] = useState('');

  // Department Checklist for this request
  const [includedDepartments, setIncludedDepartments] = useState({
    track: request.departments ? request.departments.some(d => d.toLowerCase().includes('track') || d.toLowerCase().includes('eng')) : true,
    ohe: request.departments ? request.departments.some(d => d.toLowerCase().includes('ohe') || d.toLowerCase().includes('traction')) : true,
    signal: request.departments ? request.departments.some(d => d.toLowerCase().includes('signal') || d.toLowerCase().includes('s&t')) : false
  });

  // Keep schedule in sync when request changes
  useEffect(() => {
    if (request) {
      setSelectedScheduleMode('planner');
      setActiveWindow(request.requestedTime);
      const [start, end] = request.requestedTime.split('–').map(s => s.trim());
      if (start && end) {
        setCustomStartTime(start);
        setCustomEndTime(end);
      }
      if (request.departments) {
        setIncludedDepartments({
          track: request.departments.some(d => d.toLowerCase().includes('track') || d.toLowerCase().includes('eng')),
          ohe: request.departments.some(d => d.toLowerCase().includes('ohe') || d.toLowerCase().includes('traction')),
          signal: request.departments.some(d => d.toLowerCase().includes('signal') || d.toLowerCase().includes('s&t'))
        });
      }
    }
  }, [request]);

  // Handle schedule mode change
  const handleScheduleChange = (mode) => {
    setSelectedScheduleMode(mode);
    if (mode === 'planner') {
      setActiveWindow(request.requestedTime);
    } else if (mode === 'ai') {
      setActiveWindow(request.aiRecommendedTime || '15:20 – 16:30');
    } else if (mode === 'custom') {
      setActiveWindow(`${customStartTime} – ${customEndTime}`);
    }
  };

  const handleCustomTimeUpdate = (start, end) => {
    setCustomStartTime(start);
    setCustomEndTime(end);
    setActiveWindow(`${start} – ${end}`);
  };

  // Conflict evaluation logic based on active window
  const getScheduleConflictStatus = () => {
    if (activeWindow === request.requestedTime && request.conflicts > 0) {
      return {
        hasConflict: true,
        message: 'Conflict detected: Express Train 12723 (Telangana Exp) uses Track T3 at 14:45.',
        details: [
          '⚠️ Train 12723 overlaps with requested window (14:20 – 15:30)',
          '⚠️ Headway separation insufficient (< 15 min buffer)'
        ]
      };
    }

    if (activeWindow.includes('16:00') || (customStartTime >= '15:45' && customStartTime <= '16:15')) {
      return {
        hasConflict: true,
        message: 'Conflict detected: Express Train 12723 uses Track T3 at 16:00.',
        details: [
          '⚠️ Schedule window overlaps with scheduled express train path',
          '⚠️ Requires train loop diversion or time shift'
        ]
      };
    }

    // Default clear
    return {
      hasConflict: false,
      message: 'No conflicts detected with current railway timetable.',
      checks: [
        '✓ No train movement conflict on specified track',
        '✓ Track T3 corridor slot available',
        '✓ Maintenance duration sufficient for combined gang work',
        '✓ Department resources aligned'
      ]
    };
  };

  const conflictStatus = getScheduleConflictStatus();

  // Mock affected trains data for this specific request
  const affectedTrainsList = request.affectedTrainsList || [
    {
      trainNo: '12723',
      trainName: 'Telangana Express',
      route: 'Hyderabad → New Delhi',
      track: request.track,
      time: '14:45',
      status: activeWindow === request.requestedTime ? 'Potential conflict' : 'Cleared (Slot Shifted)',
      isConflict: activeWindow === request.requestedTime
    },
    {
      trainNo: '17015',
      trainName: 'Visakha Express',
      route: 'Secunderabad → Vijayawada',
      track: request.track,
      time: '15:05',
      status: 'No conflict',
      isConflict: false
    }
  ];

  const handleApproveClick = () => {
    onApprove({
      ...request,
      approvedWindow: activeWindow,
      includedDepartments
    });
  };

  const handleConfirmActionWithReason = () => {
    if (!actionReason.trim()) {
      alert('Please enter a valid operational reason.');
      return;
    }
    if (showReasonModal === 'change') {
      onRequestChanges(request, actionReason);
    } else if (showReasonModal === 'reject') {
      onReject(request, actionReason);
    }
    setShowReasonModal(null);
    setActionReason('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Top Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-[#0b2545] via-[#071a12] to-[#0f4833] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-black tracking-tight uppercase">
                  OPERATIONAL BLOCK REQUEST REVIEW
                </h3>
                <span className="font-mono text-xs font-black bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded border border-emerald-700">
                  {request.id}
                </span>
              </div>
              <span className="text-xs text-emerald-200/90 font-medium">
                Review section parameters, train impacts, track condition, and adjust schedules before final approval.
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

        {/* Scrollable Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 custom-scrollbar text-xs">
          
          {/* 1. REQUEST INFORMATION */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <span className="text-xs font-black uppercase text-slate-800 tracking-wider flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-[#0f4833]" />
                1. Request Information
              </span>
              <span className={`px-2 py-0.5 rounded text-[11px] font-extrabold border ${
                request.priority === 'CRITICAL' ? 'bg-rose-100 text-rose-900 border-rose-300' : 'bg-amber-100 text-amber-950 border-amber-300'
              }`}>
                {request.priority} PRIORITY
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Request ID</span>
                <span className="font-mono font-black text-slate-900 text-sm">{request.id}</span>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Assigned Planner</span>
                <span className="font-bold text-[#0f4833] text-xs font-mono">{request.planner}</span>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Railway Section</span>
                <span className="font-extrabold text-[#0b2545] text-xs truncate block">{request.section}</span>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Track</span>
                <span className="font-black text-white bg-[#0f4833] px-2 py-0.5 rounded text-xs inline-block">
                  {request.track}
                </span>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Maintenance Type</span>
                <span className="font-bold text-slate-900 text-xs">{request.maintenanceType}</span>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Duration</span>
                <span className="font-bold text-slate-900 text-xs">{request.durationMinutes || 70} Minutes</span>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Planner Requested Time</span>
                <span className="font-mono font-bold text-slate-900 text-xs">{request.requestedTime}</span>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Current Status</span>
                <span className="font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded text-[11px] inline-block border border-amber-300">
                  {request.status}
                </span>
              </div>
            </div>
          </div>

          {/* 2. TRAIN IMPACT (Shows ONLY affected trains) */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <span className="text-xs font-black uppercase text-slate-800 tracking-wider flex items-center gap-1.5">
                <Train className="w-3.5 h-3.5 text-blue-700" />
                2. Train Impact (Affected Trains Only)
              </span>
              <span className="text-[11px] font-bold text-slate-600">
                {affectedTrainsList.length} Trains Impacted on Track {request.track}
              </span>
            </div>

            <div className="space-y-2">
              {affectedTrainsList.map((train, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 transition-colors ${
                    train.isConflict
                      ? 'bg-rose-50 border-rose-300'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg font-black text-xs font-mono ${
                      train.isConflict ? 'bg-rose-600 text-white' : 'bg-blue-600 text-white'
                    }`}>
                      {train.trainNo}
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 text-xs flex items-center gap-2">
                        <span>{train.trainName}</span>
                        <span className="text-slate-400 font-normal">({train.route})</span>
                      </div>
                      <div className="text-[11px] text-slate-500 font-medium mt-0.5">
                        Assigned Track: <strong className="text-slate-800">{train.track}</strong> • Scheduled Corridor Pass: <strong className="text-slate-800 font-mono">{train.time}</strong>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-start sm:self-center">
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-extrabold border ${
                      train.isConflict
                        ? 'bg-rose-100 text-rose-900 border-rose-300 animate-pulse'
                        : 'bg-emerald-100 text-emerald-900 border-emerald-300'
                    }`}>
                      {train.isConflict ? '⚠ Potential Conflict' : '✓ No Conflict'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. TRACK CONDITION & 4. DEPARTMENT REQUIREMENTS (Side by Side) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Track Condition */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="text-xs font-black uppercase text-slate-800 tracking-wider flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-[#0f4833]" />
                  3. Track Condition
                </span>
                <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-900 border border-rose-300 font-bold text-[10px]">
                  Severity: High
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200">
                  <span className="font-semibold text-slate-600">Track:</span>
                  <strong className="text-slate-900 font-mono">{request.track} (Section {request.sectionCode})</strong>
                </div>

                <div className="flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200">
                  <span className="font-semibold text-slate-600">Status:</span>
                  <strong className="text-amber-900 font-bold">Inspection & Maintenance Required</strong>
                </div>

                <div className="p-2.5 rounded-lg bg-amber-50/80 border border-amber-200 text-amber-950 text-[11px] leading-relaxed">
                  <strong>Defect Note:</strong> Track geometry index (TGI) dropped to 72. Ballast tamping & OHE insulator inspection overdue by 48 hrs.
                </div>
              </div>
            </div>

            {/* Department Requirements */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="text-xs font-black uppercase text-slate-800 tracking-wider flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-[#0f4833]" />
                  4. Department Requirements
                </span>
                <span className="text-[10px] text-slate-500 font-medium">
                  Select required teams
                </span>
              </div>

              <div className="space-y-2">
                
                {/* Track / Engineering */}
                <label className="flex items-center justify-between p-2.5 rounded-lg bg-white border border-slate-200 cursor-pointer hover:bg-slate-100/60">
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={includedDepartments.track}
                      onChange={(e) => setIncludedDepartments({ ...includedDepartments, track: e.target.checked })}
                      className="w-4 h-4 text-[#0f4833] rounded"
                    />
                    <div className="p-1.5 rounded bg-amber-100 text-amber-900">
                      <Wrench className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 text-xs block">Track / Engineering</span>
                      <span className="text-[10px] text-slate-500">P-Way Gang #4 (Track tamping & alignment)</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-900">Required</span>
                </label>

                {/* OHE / Traction */}
                <label className="flex items-center justify-between p-2.5 rounded-lg bg-white border border-slate-200 cursor-pointer hover:bg-slate-100/60">
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={includedDepartments.ohe}
                      onChange={(e) => setIncludedDepartments({ ...includedDepartments, ohe: e.target.checked })}
                      className="w-4 h-4 text-[#0f4833] rounded"
                    />
                    <div className="p-1.5 rounded bg-blue-100 text-blue-900">
                      <Zap className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 text-xs block">OHE / Traction</span>
                      <span className="text-[10px] text-slate-500">Tower Wagon #TW-88 (25kV Power Block)</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-900">Required</span>
                </label>

                {/* Signal & Telecom */}
                <label className="flex items-center justify-between p-2.5 rounded-lg bg-white border border-slate-200 cursor-pointer hover:bg-slate-100/60">
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={includedDepartments.signal}
                      onChange={(e) => setIncludedDepartments({ ...includedDepartments, signal: e.target.checked })}
                      className="w-4 h-4 text-[#0f4833] rounded"
                    />
                    <div className="p-1.5 rounded bg-emerald-100 text-emerald-900">
                      <Radio className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 text-xs block">Signal & Telecom</span>
                      <span className="text-[10px] text-slate-500">Track Circuit & Point Machine verification</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">Optional</span>
                </label>

              </div>
            </div>

          </div>

          {/* 5. SCHEDULE MODIFICATION (Interactive Section 7) */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-200 pb-2">
              <span className="text-xs font-black uppercase text-slate-800 tracking-wider flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#0f4833]" />
                5. Admin Schedule Modification & Conflict Verification
              </span>
              <span className="text-[11px] text-slate-500 font-medium">
                Admin can modify the planner's proposed schedule
              </span>
            </div>

            {/* Schedule Option Selection Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              
              {/* Option 1: Planner Proposed */}
              <button
                type="button"
                onClick={() => handleScheduleChange('planner')}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  selectedScheduleMode === 'planner'
                    ? 'bg-white border-[#0f4833] ring-2 ring-[#0f4833]/30 shadow-xs'
                    : 'bg-white/60 border-slate-300 hover:bg-white'
                }`}
              >
                <div className="text-[10px] uppercase font-bold text-slate-500">1. Planner Proposed</div>
                <div className="text-sm font-black text-slate-900 mt-1 font-mono">{request.requestedTime}</div>
                <div className="text-[11px] text-rose-700 font-semibold mt-0.5">
                  {request.conflicts > 0 ? '⚠️ Has Train Overlap' : '✓ No Conflict'}
                </div>
              </button>

              {/* Option 2: AI / System Suggested */}
              <button
                type="button"
                onClick={() => handleScheduleChange('ai')}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  selectedScheduleMode === 'ai'
                    ? 'bg-emerald-50 border-emerald-600 ring-2 ring-emerald-500/30 shadow-xs'
                    : 'bg-white/60 border-slate-300 hover:bg-white'
                }`}
              >
                <div className="text-[10px] uppercase font-bold text-emerald-800 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-emerald-600" />
                  <span>2. System / AI Suggested</span>
                </div>
                <div className="text-sm font-black text-[#0b2545] mt-1 font-mono">
                  {request.aiRecommendedTime || '15:20 – 16:30'}
                </div>
                <div className="text-[11px] text-emerald-700 font-bold mt-0.5">
                  ✓ 0 Conflict • Optimal Window
                </div>
              </button>

              {/* Option 3: Admin Custom Time */}
              <button
                type="button"
                onClick={() => handleScheduleChange('custom')}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  selectedScheduleMode === 'custom'
                    ? 'bg-white border-[#0b2545] ring-2 ring-[#0b2545]/30 shadow-xs'
                    : 'bg-white/60 border-slate-300 hover:bg-white'
                }`}
              >
                <div className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1">
                  <Edit3 className="w-3 h-3 text-slate-600" />
                  <span>3. Custom Admin Window</span>
                </div>
                <div className="text-sm font-black text-slate-900 mt-1 font-mono">
                  {customStartTime} – {customEndTime}
                </div>
                <div className="text-[11px] text-slate-600 font-medium mt-0.5">
                  Adjust custom hours
                </div>
              </button>

            </div>

            {/* Custom Time Input Controls if in custom mode */}
            {selectedScheduleMode === 'custom' && (
              <div className="p-3 bg-white rounded-xl border border-slate-300 flex flex-wrap items-center gap-4">
                <span className="font-bold text-slate-700 text-xs">Set Custom Window:</span>
                
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 font-medium">Start:</span>
                  <input
                    type="time"
                    value={customStartTime}
                    onChange={(e) => handleCustomTimeUpdate(e.target.value, customEndTime)}
                    className="px-2 py-1 bg-slate-50 border border-slate-300 rounded font-mono font-bold text-xs"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 font-medium">End:</span>
                  <input
                    type="time"
                    value={customEndTime}
                    onChange={(e) => handleCustomTimeUpdate(customStartTime, e.target.value)}
                    className="px-2 py-1 bg-slate-50 border border-slate-300 rounded font-mono font-bold text-xs"
                  />
                </div>

                <span className="text-[11px] text-slate-500 font-mono">
                  Current Setting: <strong>{activeWindow}</strong>
                </span>
              </div>
            )}

            {/* Live Automated Conflict Verification Card */}
            <div className={`p-3.5 rounded-xl border ${
              conflictStatus.hasConflict
                ? 'bg-rose-50 border-rose-300 text-rose-950'
                : 'bg-emerald-50 border-emerald-300 text-emerald-950'
            }`}>
              <div className="flex items-start gap-2.5">
                {conflictStatus.hasConflict ? (
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                )}
                
                <div className="space-y-1.5 flex-1">
                  <div className="font-extrabold text-xs flex items-center justify-between">
                    <span>
                      {conflictStatus.hasConflict ? '⚠ CONFLICT DETECTED FOR ACTIVE WINDOW' : '✓ LIVE SCHEDULE VERIFICATION PASSED'}
                    </span>
                    <span className="font-mono text-[11px]">Window: {activeWindow}</span>
                  </div>

                  <p className="text-xs font-semibold">
                    {conflictStatus.message}
                  </p>

                  {conflictStatus.checks && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px] text-emerald-800 mt-2 font-medium">
                      {conflictStatus.checks.map((chk, i) => (
                        <div key={i}>{chk}</div>
                      ))}
                    </div>
                  )}

                  {conflictStatus.details && (
                    <div className="space-y-1 text-[11px] text-rose-800 mt-2 font-medium">
                      {conflictStatus.details.map((dtl, i) => (
                        <div key={i}>{dtl}</div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Modal Action Buttons (Section 8) */}
        <div className="px-6 py-4 bg-slate-100 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            Cancel Review
          </button>

          <div className="flex flex-wrap items-center justify-end gap-2 w-full sm:w-auto">
            
            {/* Reject Button */}
            <button
              type="button"
              onClick={() => {
                setActionReason('Maintenance window cannot be permitted due to high priority traffic corridor.');
                setShowReasonModal('reject');
              }}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-rose-50 text-rose-700 border border-rose-300 font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <XCircle className="w-4 h-4 text-rose-600" />
              <span>REJECT REQUEST</span>
            </button>

            {/* Request Changes Button */}
            <button
              type="button"
              onClick={() => {
                setActionReason('Maintenance window overlaps with scheduled express movement. Please align with AI recommended window 15:20–16:30.');
                setShowReasonModal('change');
              }}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-amber-50 text-amber-900 border border-amber-300 font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Edit3 className="w-4 h-4 text-amber-600" />
              <span>REQUEST CHANGES</span>
            </button>

            {/* Approve Block Button */}
            <button
              type="button"
              onClick={handleApproveClick}
              className="px-5 py-2 rounded-xl bg-[#0f4833] hover:bg-[#0c3928] text-white font-extrabold text-xs shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-300" />
              <span>APPROVE BLOCK & PROCEED TO NOTIFY</span>
              <ArrowRight className="w-3.5 h-3.5 text-emerald-300" />
            </button>

          </div>

        </div>

      </div>

      {/* Nested Reason Modal for Rejection / Request Changes */}
      {showReasonModal && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full border border-slate-300 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h4 className="text-sm font-black text-slate-900 uppercase">
                {showReasonModal === 'change' ? 'Request Schedule Changes' : 'Reject Block Request'}
              </h4>
              <button
                onClick={() => setShowReasonModal(null)}
                className="p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <label className="block font-bold text-slate-700">
                Official Operational Reason (Sent to Planner <strong className="font-mono">{request.planner}</strong>):
              </label>
              <textarea
                rows="3"
                value={actionReason}
                onChange={(e) => setActionReason(e.target.value)}
                placeholder="Enter detailed reason..."
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 text-xs focus:ring-2 focus:ring-[#0f4833] focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200">
              <button
                onClick={() => setShowReasonModal(null)}
                className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmActionWithReason}
                className={`px-4 py-2 rounded-lg text-white font-extrabold text-xs shadow-sm ${
                  showReasonModal === 'change' ? 'bg-amber-600 hover:bg-amber-700' : 'bg-rose-600 hover:bg-rose-700'
                }`}
              >
                Confirm {showReasonModal === 'change' ? 'Change Request' : 'Rejection'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
