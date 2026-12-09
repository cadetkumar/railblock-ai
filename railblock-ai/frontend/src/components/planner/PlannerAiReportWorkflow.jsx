import React, { useState } from 'react';
import {
  Sparkles,
  Send,
  CheckCircle2,
  Clock,
  Train,
  SlidersHorizontal,
  Wrench,
  Zap,
  Radio,
  Building2,
  AlertTriangle,
  FileCheck2,
  Check,
  RefreshCw,
  HelpCircle,
  ArrowRight,
  ShieldCheck,
  Layers,
  MapPin
} from 'lucide-react';

export default function PlannerAiReportWorkflow({
  activeSection,
  initialIssue,
  onSubmitToAdmin
}) {
  // Report Input Form State (Sections 12 & 13)
  const [sectionCode, setSectionCode] = useState(activeSection?.id || 'SC-KZP-01');
  const [trackLocation, setTrackLocation] = useState('Track T3 / KM 142.6 (Bhongir Loop)');
  const [track, setTrack] = useState('T3');
  const [maintenanceIssue, setMaintenanceIssue] = useState('Rail defect (Micro-fissure at weld joint)');
  const [durationMinutes, setDurationMinutes] = useState(90);
  const [urgency, setUrgency] = useState('HIGH');
  const [requiredDepts, setRequiredDepts] = useState({
    track: true,
    ohe: true,
    signal: false
  });

  // Train Arrival at Maintenance Location Information (Section 12)
  const [trainArrivals, setTrainArrivals] = useState([
    {
      trainNo: '12723',
      name: 'Telangana Express',
      currentLocation: 'Moula Ali (KM 18.4)',
      maintLocation: 'Track T3 (KM 142.6)',
      estArrivalAtLocation: '14:35',
      speed: '110 km/h',
      status: 'In Transit'
    },
    {
      trainNo: '17015',
      name: 'Visakha Express',
      currentLocation: 'Secunderabad Yard (KM 0.0)',
      maintLocation: 'Track T3 (KM 142.6)',
      estArrivalAtLocation: '16:05',
      speed: '95 km/h',
      status: 'Departing'
    }
  ]);

  // AI Workflow Engine State (Sections 14, 15, 16)
  const [aiState, setAiState] = useState('idle'); // 'idle' | 'generating' | 'generated' | 'submitted'
  const [aiSchedule, setAiSchedule] = useState(null);
  const [proposalSubmitted, setProposalSubmitted] = useState(false);

  // Trigger AI Scheduling Calculation (Section 14)
  const handleSendToAi = () => {
    setAiState('generating');
    setTimeout(() => {
      setAiSchedule({
        id: `PROP-${Date.now().toString().slice(-4)}`,
        section: sectionCode,
        track: track,
        maintenanceType: `${maintenanceIssue} (Coordinated P-Way & OHE)`,
        recommendedWindow: '14:20 → 15:50',
        windowStart: '14:20',
        windowEnd: '15:50',
        durationMinutes: durationMinutes,
        affectedTrainsCount: 0,
        conflictsCount: 0,
        operationalImpact: 'LOW',
        coordinatedDepts: Object.keys(requiredDepts).filter(k => requiredDepts[k]).map(k => k === 'track' ? 'Track / Engineering' : k === 'ohe' ? 'OHE / Traction' : 'Signal & Telecom'),
        reasoning: 'Track T3 is available between scheduled train movements. The recommended window cleanly avoids the arrival of Train 12723 (passes at 14:35 on Main Line) and provides sufficient 90-minute maintenance duration before Train 17015 passes at 16:05.',
        checks: [
          '✓ No train movement on Track T3 during 14:20 – 15:50',
          '✓ Track T3 corridor slot fully available',
          '✓ Required 90 min duration available with 15 min buffer',
          '✓ Maintenance location KM 142.6 accessible for Gang #4 & Tower Wagon',
          '✓ Low operational disruption to Grand Trunk Express schedule',
          '✓ Combined Track & OHE jobs bundled in single shadow block'
        ]
      });
      setAiState('generated');
    }, 1400);
  };

  // Re-calculation Trigger
  const handleRecalculate = () => {
    setAiState('generating');
    setTimeout(() => {
      setAiSchedule(prev => ({
        ...prev,
        recommendedWindow: '15:20 → 16:50',
        windowStart: '15:20',
        windowEnd: '16:50',
        reasoning: 'Recalculated optimal window (15:20 – 16:50). Provides extended buffer after Telangana Express and allows synchronized tower wagon power isolation.'
      }));
      setAiState('generated');
    }, 1100);
  };

  // Submit to Admin (Section 21)
  const handleSendToAdmin = () => {
    if (onSubmitToAdmin) {
      onSubmitToAdmin({
        id: `BR-1024`,
        planner: 'SC-KZP-01',
        plannerName: 'K. Srinivas, SSE (P-Way)',
        section: 'SECUNDERABAD → KAZIPET',
        sectionCode: sectionCode,
        track: track,
        maintenanceType: maintenanceIssue,
        departments: aiSchedule.coordinatedDepts,
        requestedTime: aiSchedule.recommendedWindow,
        durationMinutes: aiSchedule.durationMinutes,
        affectedTrains: 0,
        conflicts: 0,
        aiRecommendedTime: aiSchedule.recommendedWindow,
        priority: urgency,
        status: 'Awaiting Admin Review',
        aiAccepted: true
      });
    }
    setProposalSubmitted(true);
    setAiState('submitted');
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col space-y-0">
      
      {/* Top Banner */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-[#0b2545] via-[#0f4833] to-[#071a12] text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black tracking-tight uppercase">
              PREPARE OPERATIONAL REPORT & SEND TO AI SCHEDULER
            </h3>
          </div>
          <p className="text-xs text-slate-200 font-medium">
            The Planner collects operational parameters and feeds the AI/ML scheduling engine. (Planner does NOT manually create the schedule).
          </p>
        </div>

        <span className="text-[11px] font-mono text-emerald-300 font-bold bg-emerald-950/80 px-2.5 py-1 rounded-lg border border-emerald-800">
          AI ENGINE v2.4 (ACTIVE)
        </span>
      </div>

      {/* Main Workflow Container */}
      <div className="p-5 sm:p-6 space-y-6 text-xs">
        
        {/* Step 1: Operational Report Parameters (Section 12 & 13) */}
        <div className="bg-slate-50 p-4 sm:p-5 rounded-xl border border-slate-200 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="text-xs font-black uppercase text-slate-800 tracking-wider flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-[#0f4833]" />
              1. Operational Maintenance Report Parameters
            </span>
            <span className="text-[11px] text-slate-500 font-mono">
              Input for ML Optimization Engine
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            
            {/* Railway Section */}
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-500 block mb-1">
                Railway Section
              </label>
              <input
                type="text"
                value={sectionCode}
                onChange={(e) => setSectionCode(e.target.value)}
                className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 font-bold text-xs"
              />
            </div>

            {/* Maintenance Location & Track */}
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-500 block mb-1">
                Track & Location (KM)
              </label>
              <input
                type="text"
                value={trackLocation}
                onChange={(e) => setTrackLocation(e.target.value)}
                className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 font-bold text-xs"
              />
            </div>

            {/* Estimated Duration */}
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-500 block mb-1">
                Estimated Duration (Minutes)
              </label>
              <input
                type="number"
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Number(e.target.value))}
                className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 font-bold text-xs font-mono"
              />
            </div>

            {/* Urgency */}
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-500 block mb-1">
                Urgency / Asset Criticality
              </label>
              <select
                value={urgency}
                onChange={(e) => setUrgency(e.target.value)}
                className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 font-bold text-xs"
              >
                <option value="CRITICAL">CRITICAL (Immediate Action)</option>
                <option value="HIGH">HIGH (Within 24 Hours)</option>
                <option value="MEDIUM">MEDIUM (Scheduled Window)</option>
              </select>
            </div>

          </div>

          {/* Maintenance Issue Description */}
          <div>
            <label className="text-[10px] uppercase font-bold text-slate-500 block mb-1">
              Maintenance Issue Description
            </label>
            <input
              type="text"
              value={maintenanceIssue}
              onChange={(e) => setMaintenanceIssue(e.target.value)}
              className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 font-bold text-xs"
            />
          </div>

          {/* Required Departments (Item 19: Planner identifies, does NOT notify) */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between">
              <label className="text-[10px] uppercase font-bold text-slate-600 tracking-wider">
                Required Departments (Planner Identifies Work Scope)
              </label>
              <span className="text-[10px] text-slate-400">
                (Note: Admin sends final notifications)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <label className="flex items-center gap-2 p-2.5 rounded-lg bg-white border border-slate-200 cursor-pointer hover:bg-slate-100">
                <input
                  type="checkbox"
                  checked={requiredDepts.track}
                  onChange={(e) => setRequiredDepts({ ...requiredDepts, track: e.target.checked })}
                  className="w-4 h-4 text-[#0f4833] rounded"
                />
                <Wrench className="w-3.5 h-3.5 text-amber-700" />
                <span className="font-bold text-slate-900">Track / Engineering</span>
              </label>

              <label className="flex items-center gap-2 p-2.5 rounded-lg bg-white border border-slate-200 cursor-pointer hover:bg-slate-100">
                <input
                  type="checkbox"
                  checked={requiredDepts.ohe}
                  onChange={(e) => setRequiredDepts({ ...requiredDepts, ohe: e.target.checked })}
                  className="w-4 h-4 text-[#0f4833] rounded"
                />
                <Zap className="w-3.5 h-3.5 text-blue-700" />
                <span className="font-bold text-slate-900">OHE / Traction (25kV)</span>
              </label>

              <label className="flex items-center gap-2 p-2.5 rounded-lg bg-white border border-slate-200 cursor-pointer hover:bg-slate-100">
                <input
                  type="checkbox"
                  checked={requiredDepts.signal}
                  onChange={(e) => setRequiredDepts({ ...requiredDepts, signal: e.target.checked })}
                  className="w-4 h-4 text-[#0f4833] rounded"
                />
                <Radio className="w-3.5 h-3.5 text-emerald-700" />
                <span className="font-bold text-slate-900">Signal & Telecom</span>
              </label>
            </div>
          </div>

        </div>

        {/* Step 2: Maintenance Location Train Arrival Information (Section 12) */}
        <div className="bg-slate-50 p-4 sm:p-5 rounded-xl border border-slate-200 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="text-xs font-black uppercase text-slate-800 tracking-wider flex items-center gap-1.5">
              <Train className="w-3.5 h-3.5 text-blue-700" />
              2. Train Arrival Calculation at Maintenance Location (KM 142.6)
            </span>
            <span className="text-[10px] font-bold text-blue-800">
              Live Headway & Arrival Telemetry
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {trainArrivals.map((trn, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-white border border-slate-200 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-black text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                    {trn.trainNo} • {trn.name}
                  </span>
                  <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    {trn.status}
                  </span>
                </div>
                <div className="text-[11px] text-slate-600">
                  Current Location: <strong className="text-slate-800">{trn.currentLocation}</strong>
                </div>
                <div className="p-2 rounded-lg bg-blue-50 border border-blue-200 text-blue-950 font-bold flex items-center justify-between text-xs">
                  <span>Est. Arrival at Track T3 (KM 142.6):</span>
                  <span className="font-mono font-black text-sm">{trn.estArrivalAtLocation}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Trigger Button to Send to AI */}
          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={handleSendToAi}
              disabled={aiState === 'generating'}
              className="px-6 py-2.5 rounded-xl bg-[#0f4833] hover:bg-[#0c3928] text-white font-black text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4 text-emerald-300" />
              <span>{aiState === 'generating' ? 'AI ANALYZING CORRIDOR...' : 'SEND TO AI SCHEDULER'}</span>
              <ArrowRight className="w-3.5 h-3.5 text-emerald-300" />
            </button>
          </div>
        </div>

        {/* AI Generating Animation State (Section 14) */}
        {aiState === 'generating' && (
          <div className="p-8 rounded-2xl bg-[#0b2545] text-white text-center space-y-3 animate-in fade-in">
            <RefreshCw className="w-8 h-8 text-emerald-400 mx-auto animate-spin" />
            <h4 className="text-base font-black uppercase tracking-tight">
              GENERATING OPTIMAL MAINTENANCE SCHEDULE...
            </h4>
            <p className="text-xs text-slate-300 max-w-xl mx-auto">
              AI is analyzing train timetable, train routes, track availability, track condition, maintenance duration, arrival/departure timing, location accessibility, required departments, operational conflicts, and asset urgency.
            </p>
          </div>
        )}

        {/* Step 3: AI Generated Schedule & Explanation (Section 15 & 16) */}
        {aiSchedule && aiState !== 'generating' && (
          <div className="bg-emerald-50/50 p-5 rounded-2xl border-2 border-emerald-500 space-y-5 animate-in fade-in">
            
            {/* Top Recommended Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-emerald-200 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black shadow-sm">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-black text-[#0b2545] uppercase tracking-tight">
                    AI RECOMMENDED MAINTENANCE SCHEDULE
                  </h4>
                  <span className="text-xs text-emerald-900 font-semibold">
                    Section: {aiSchedule.section} • Track: {aiSchedule.track}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-200 text-emerald-950 border border-emerald-400">
                  OPTIMAL SLOT GENERATED
                </span>
              </div>
            </div>

            {/* Metrics Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-3 rounded-xl bg-white border border-emerald-200 shadow-2xs">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Recommended Window</span>
                <span className="text-base font-black text-[#0b2545] font-mono mt-0.5 block">{aiSchedule.recommendedWindow}</span>
                <span className="text-[10px] text-emerald-700 font-semibold">{aiSchedule.durationMinutes} Minutes</span>
              </div>

              <div className="p-3 rounded-xl bg-white border border-emerald-200 shadow-2xs">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Affected Trains</span>
                <span className="text-base font-black text-emerald-800 font-mono mt-0.5 block">{aiSchedule.affectedTrainsCount} Trains</span>
                <span className="text-[10px] text-slate-500 font-semibold">Zero Disruption</span>
              </div>

              <div className="p-3 rounded-xl bg-white border border-emerald-200 shadow-2xs">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Operational Conflicts</span>
                <span className="text-base font-black text-emerald-800 font-mono mt-0.5 block">{aiSchedule.conflictsCount} Conflicts</span>
                <span className="text-[10px] text-emerald-700 font-semibold">Safe Passage</span>
              </div>

              <div className="p-3 rounded-xl bg-white border border-emerald-200 shadow-2xs">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Coordinated Departments</span>
                <span className="text-xs font-black text-slate-900 mt-1 block truncate">{aiSchedule.coordinatedDepts.join(' + ')}</span>
                <span className="text-[10px] text-blue-700 font-semibold">Bundled Block</span>
              </div>
            </div>

            {/* AI Explanation: WHY THIS WINDOW? (Section 16) */}
            <div className="p-4 rounded-xl bg-white border border-emerald-300 space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-black uppercase text-[#0f4833]">
                <HelpCircle className="w-4 h-4 text-emerald-600" />
                <span>WHY THIS WINDOW? (AI Operational Reasoning)</span>
              </div>

              <p className="text-xs text-slate-700 font-medium leading-relaxed italic bg-emerald-50/50 p-2.5 rounded-lg border border-emerald-200">
                “{aiSchedule.reasoning}”
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-emerald-900 font-medium pt-1">
                {aiSchedule.checks.map((chk, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <span>{chk}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 4: Actions (Section 21 - Send to Admin) */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-emerald-200">
              <button
                type="button"
                onClick={handleRecalculate}
                className="w-full sm:w-auto px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs border border-slate-300 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5 text-slate-600" />
                <span>REQUEST AI RE-CALCULATION</span>
              </button>

              <button
                type="button"
                onClick={handleSendToAdmin}
                disabled={proposalSubmitted}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#0f4833] hover:bg-[#0c3928] text-white font-black text-xs shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Send className="w-4 h-4 text-emerald-300" />
                <span>{proposalSubmitted ? 'PROPOSAL SENT TO ADMIN ✓' : 'ACCEPT SCHEDULE & SEND TO ADMIN FOR APPROVAL'}</span>
              </button>
            </div>

            {proposalSubmitted && (
              <div className="p-3.5 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-950 font-bold text-xs flex items-center gap-2 animate-in fade-in">
                <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                <span>
                  Block proposal dispatched to Admin (Chief Controller Desk). Status updated to: <strong>Awaiting Admin Review</strong>.
                </span>
              </div>
            )}

          </div>
        )}

      </div>

    </div>
  );
}
