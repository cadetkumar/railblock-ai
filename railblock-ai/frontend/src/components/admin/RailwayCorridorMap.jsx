import React, { useState, useEffect } from 'react';
import {
  Train,
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  Wrench,
  Zap,
  Radio,
  Sliders,
  Maximize2,
  Info,
  Layers,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  Clock,
  MapPin,
  Cpu
} from 'lucide-react';

export default function RailwayCorridorMap({
  onSelectSection,
  onSelectTrain,
  onSelectAlert,
  highlightConflict = false
}) {
  const [filterMode, setFilterMode] = useState('all'); // all, conflicts, maintenance, trains
  const [selectedEntity, setSelectedEntity] = useState(null);
  const [liveSimulation, setLiveSimulation] = useState(true);
  const [trainProgress, setTrainProgress] = useState({
    'EXP-12723': 38,
    'PAS-17011': 22,
    'VB-20833': 74,
    'FRT-BOXN': 88
  });

  // Smooth train movement simulation along corridor
  useEffect(() => {
    if (!liveSimulation) return;
    const interval = setInterval(() => {
      setTrainProgress((prev) => ({
        'EXP-12723': (prev['EXP-12723'] + 0.4) % 100,
        'PAS-17011': (prev['PAS-17011'] + 0.25) % 100,
        'VB-20833': (prev['VB-20833'] + 0.6) % 100,
        'FRT-BOXN': (prev['FRT-BOXN'] + 0.15) % 100
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, [liveSimulation]);

  // Section Data
  const sections = [
    {
      id: 'SEC-AB',
      code: 'SECTION A-B',
      name: 'Secunderabad Jn ⇄ Moula Ali',
      kmRange: 'KM 0.0 - 18.4',
      tracks: 2,
      maxSpeed: '130 km/h',
      status: 'conflict', // 'normal', 'warning', 'conflict', 'maintenance'
      statusLabel: 'CRITICAL CONFLICT',
      statusColor: 'text-rose-600 bg-rose-50 border-rose-200',
      activeBlock: {
        type: 'Track Maintenance',
        code: 'REQ-TRK-892',
        window: '14:00 - 15:30',
        urgency: 'Critical',
        reason: 'Ultrasonic Track Defect detected at KM 12.4'
      },
      trainsPresent: ['EXP-12723'],
      signals: [
        { id: 'SIG-A1', aspect: 'green', label: 'Home S1' },
        { id: 'SIG-A2', aspect: 'red', label: 'Starter S3 (Restricted)' }
      ]
    },
    {
      id: 'SEC-BC',
      code: 'SECTION B-C',
      name: 'Moula Ali ⇄ Cherlapalli',
      kmRange: 'KM 18.4 - 42.1',
      tracks: 2,
      maxSpeed: '110 km/h',
      status: 'maintenance',
      statusLabel: 'AI OPTIMIZED BLOCK PENDING',
      statusColor: 'text-blue-700 bg-blue-50 border-blue-200',
      activeBlock: {
        type: 'Coordinated Block (3-in-1)',
        code: 'REC-AI-409',
        window: '14:00 - 16:00',
        urgency: 'High',
        reason: 'Track + OHE + Signal Multi-Dept Window'
      },
      trainsPresent: ['PAS-17011'],
      signals: [
        { id: 'SIG-B1', aspect: 'yellow', label: 'Caution S7' },
        { id: 'SIG-B2', aspect: 'yellow', label: 'Advance S9' }
      ]
    },
    {
      id: 'SEC-CD',
      code: 'SECTION C-D',
      name: 'Cherlapalli ⇄ Kazipet Jn',
      kmRange: 'KM 42.1 - 132.8',
      tracks: 3,
      maxSpeed: '140 km/h',
      status: 'normal',
      statusLabel: 'CLEAR / OPTIMIZED',
      statusColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      activeBlock: null,
      trainsPresent: ['VB-20833', 'FRT-BOXN'],
      signals: [
        { id: 'SIG-C1', aspect: 'green', label: 'Clear S14' },
        { id: 'SIG-C2', aspect: 'green', label: 'Clear S18' }
      ]
    }
  ];

  // Train Data
  const trains = [
    {
      id: 'EXP-12723',
      name: 'Telangana Express (12723)',
      type: 'Superfast Express',
      speed: '112 km/h',
      section: 'Section A-B',
      originDest: 'Hyderabad → New Delhi',
      punctuality: 'On Time (0 min delay)',
      conflictStatus: 'Overlaps with Track Defect Block @ 14:30',
      hasConflict: true
    },
    {
      id: 'PAS-17011',
      name: 'Kazipet Passenger (17011)',
      type: 'Passenger',
      speed: '58 km/h',
      section: 'Section B-C',
      originDest: 'Secunderabad → Sirpur Town',
      punctuality: 'Delayed +8 min (Headway Regulation)',
      conflictStatus: 'Approaching OHE inspection zone',
      hasConflict: false,
      hasWarning: true
    },
    {
      id: 'VB-20833',
      name: 'Vande Bharat Express (20833)',
      type: 'Semi-High Speed Express',
      speed: '130 km/h',
      section: 'Section C-D',
      originDest: 'Secunderabad → Visakhapatnam',
      punctuality: 'Priority Green (0 min delay)',
      conflictStatus: 'Corridor Clear',
      hasConflict: false
    },
    {
      id: 'FRT-BOXN',
      name: 'Goods Freight BOXN-92',
      type: 'Heavy Freight',
      speed: '65 km/h',
      section: 'Section C-D',
      originDest: 'Ramagundam Coal Loop → Sanatnagar',
      punctuality: 'Loop Siding Regulated',
      conflictStatus: 'Scheduled to loop siding during block',
      hasConflict: false
    }
  ];

  const handleEntityClick = (entity, type) => {
    setSelectedEntity({ ...entity, entityType: type });
    if (type === 'section' && onSelectSection) onSelectSection(entity);
    if (type === 'train' && onSelectTrain) onSelectTrain(entity);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col">
      {/* Header Bar */}
      <div className="px-5 py-3.5 bg-gradient-to-r from-slate-900 via-[#0a2318] to-slate-900 text-white flex flex-wrap items-center justify-between gap-3 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
            <Radio className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base font-extrabold tracking-tight text-white uppercase">
                Railway Operations Corridor Map
              </h2>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                CTC MIMIC PANEL
              </span>
            </div>
            <p className="text-[11px] text-slate-300">
              Secunderabad Division • Main Trunk Corridor (KM 0.0 - KM 132.8)
            </p>
          </div>
        </div>

        {/* Controls & Filter Pills */}
        <div className="flex items-center gap-2">
          {/* Quick Filters */}
          <div className="inline-flex bg-slate-800/80 p-0.5 rounded-lg border border-slate-700 text-xs">
            <button
              onClick={() => setFilterMode('all')}
              className={`px-2.5 py-1 rounded font-semibold transition-all cursor-pointer ${
                filterMode === 'all'
                  ? 'bg-[#0f4833] text-emerald-100 shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All Corridor
            </button>
            <button
              onClick={() => setFilterMode('conflicts')}
              className={`px-2.5 py-1 rounded font-semibold transition-all cursor-pointer flex items-center gap-1 ${
                filterMode === 'conflicts'
                  ? 'bg-rose-900 text-rose-100 shadow-xs'
                  : 'text-slate-400 hover:text-rose-300'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
              Conflicts (1)
            </button>
            <button
              onClick={() => setFilterMode('maintenance')}
              className={`px-2.5 py-1 rounded font-semibold transition-all cursor-pointer flex items-center gap-1 ${
                filterMode === 'maintenance'
                  ? 'bg-blue-900 text-blue-100 shadow-xs'
                  : 'text-slate-400 hover:text-blue-300'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
              Blocks (2)
            </button>
          </div>

          {/* Live Animation Toggle */}
          <button
            onClick={() => setLiveSimulation(!liveSimulation)}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors flex items-center gap-1.5 cursor-pointer ${
              liveSimulation
                ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300'
                : 'bg-slate-800 border-slate-700 text-slate-400'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                liveSimulation ? 'bg-emerald-400 animate-ping' : 'bg-slate-500'
              }`}
            />
            <span>{liveSimulation ? 'Live Telemetry' : 'Paused'}</span>
          </button>
        </div>
      </div>

      {/* Corridor Diagram Visualizer (Technical Indian Railway Control Display) */}
      <div className="p-4 sm:p-6 bg-[#f4f7f5] border-b border-slate-200 relative overflow-x-auto select-none">
        
        {/* Track Network Schema */}
        <div className="min-w-[760px] max-w-5xl mx-auto py-3 space-y-6">

          {/* STATION 1: SECUNDERABAD JN */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#0b2545] text-white flex items-center justify-center font-black text-xs shadow-md border-2 border-emerald-400">
                SC
              </div>
              <div>
                <div className="text-xs sm:text-sm font-black text-[#0b2545] tracking-tight flex items-center gap-2">
                  <span>SECUNDERABAD JN (SC)</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 bg-slate-200 text-slate-700 rounded font-semibold">
                    KM 0.0 • 10 Platforms
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 font-medium">
                  Interlocking: Electronic (Westrace) • Route Capacity: 96%
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-100/80 text-emerald-900 border border-emerald-300 font-bold text-[11px]">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Line 1 Up & Down Clear</span>
              </div>
            </div>
          </div>

          {/* SECTION A-B CONNECTOR & INTERMEDIATE INFRA */}
          <div
            onClick={() => handleEntityClick(sections[0], 'section')}
            className={`p-3.5 rounded-xl border-2 transition-all cursor-pointer ${
              selectedEntity?.id === 'SEC-AB'
                ? 'bg-rose-50/90 border-rose-500 shadow-md ring-2 ring-rose-300/50'
                : 'bg-white border-rose-300/80 hover:border-rose-400 hover:shadow-xs'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[11px] font-extrabold bg-[#0b2545] text-white">
                  SECTION A-B
                </span>
                <span className="text-xs font-bold text-slate-800">
                  Secunderabad ⇄ Moula Ali (KM 0.0 - 18.4)
                </span>
                <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                  Double Line • 25kV AC OHE
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-rose-100 text-rose-800 border border-rose-300 flex items-center gap-1">
                  <AlertOctagon className="w-3 h-3 text-rose-600 animate-bounce" />
                  🔴 ACTIVE CONFLICT
                </span>
              </div>
            </div>

            {/* Visual Rails & Train Overlay */}
            <div className="relative my-3">
              {/* Twin Rail Lines */}
              <div className="h-4 bg-slate-900 rounded flex flex-col justify-between p-0.5 relative overflow-hidden shadow-inner">
                {/* Railway Sleepers pattern */}
                <div
                  className="absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(90deg, #ffffff, #ffffff 3px, transparent 3px, transparent 14px)'
                  }}
                />
                <div className="h-[2px] bg-amber-400/80 w-full" />
                <div className="h-[2px] bg-slate-400/60 w-full" />
              </div>

              {/* Maintenance Block Zone Banner Overlay */}
              <div className="absolute top-0 left-[30%] w-[35%] h-full bg-rose-500/30 border-x-2 border-rose-600 flex items-center justify-center backdrop-blur-[1px] pointer-events-none">
                <span className="text-[10px] font-extrabold bg-rose-700 text-white px-2 py-0.5 rounded shadow-sm flex items-center gap-1">
                  <Wrench className="w-2.5 h-2.5" />
                  Track Defect Block (14:00 - 15:30)
                </span>
              </div>

              {/* Live Positioned Train: Express 12723 */}
              <div
                style={{ left: `${Math.min(92, Math.max(8, trainProgress['EXP-12723']))}%` }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleEntityClick(trains[0], 'train');
                }}
                className="absolute -top-3.5 -translate-x-1/2 flex flex-col items-center group cursor-pointer transition-all z-20"
              >
                <div className="px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-extrabold shadow-md flex items-center gap-1 border border-rose-300 group-hover:scale-110 transition-transform">
                  <Train className="w-3 h-3 text-rose-200" />
                  <span>Exp 12723</span>
                  <span className="text-[9px] bg-rose-800 px-1 rounded">112 km/h</span>
                </div>
                <div className="w-0.5 h-3 bg-rose-600" />
              </div>

              {/* Signal Aspects */}
              <div className="absolute -bottom-3 left-4 flex items-center gap-1 bg-slate-900 text-white px-1.5 py-0.5 rounded text-[9px] font-mono border border-slate-700">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>SIG-A1 (Home)</span>
              </div>

              <div className="absolute -bottom-3 right-4 flex items-center gap-1 bg-slate-900 text-white px-1.5 py-0.5 rounded text-[9px] font-mono border border-slate-700">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                <span>SIG-A2 (Starter: Halted)</span>
              </div>
            </div>

            {/* Quick Context Strip */}
            <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-600">
              <div className="flex items-center gap-2">
                <span className="font-bold text-rose-700">Conflict Hazard:</span>
                <span>Express 12723 headway overlaps with emergency track weld inspection.</span>
              </div>
              <span className="font-bold text-[#0f4833] hover:underline flex items-center gap-0.5">
                Inspect Conflict Details <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>

          {/* STATION 2: MOULA ALI */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#0b2545] text-white flex items-center justify-center font-black text-xs shadow border border-slate-300">
                MLY
              </div>
              <div>
                <div className="text-xs sm:text-sm font-black text-[#0b2545] tracking-tight">
                  MOULA ALI (MLY)
                </div>
                <div className="text-[10px] text-slate-500 font-medium">
                  KM 18.4 • Electric Loco Shed & Sorting Yard
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px]">
              <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold border border-blue-200">
                OHE Depot Active
              </span>
            </div>
          </div>

          {/* SECTION B-C CONNECTOR (AI Recommended 3-in-1 Block) */}
          <div
            onClick={() => handleEntityClick(sections[1], 'section')}
            className={`p-3.5 rounded-xl border-2 transition-all cursor-pointer ${
              selectedEntity?.id === 'SEC-BC'
                ? 'bg-blue-50/90 border-blue-500 shadow-md ring-2 ring-blue-300/50'
                : 'bg-white border-blue-300/80 hover:border-blue-400 hover:shadow-xs'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[11px] font-extrabold bg-[#0b2545] text-white">
                  SECTION B-C
                </span>
                <span className="text-xs font-bold text-slate-800">
                  Moula Ali ⇄ Cherlapalli (KM 18.4 - 42.1)
                </span>
                <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-1.5 py-0.5 rounded">
                  AI Coordination Zone
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-blue-100 text-blue-800 border border-blue-300 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-blue-600" />
                  🔵 3-IN-1 OPTIMIZED BLOCK CANDIDATE
                </span>
              </div>
            </div>

            {/* Visual Rails & Train Overlay */}
            <div className="relative my-3">
              <div className="h-4 bg-slate-900 rounded flex flex-col justify-between p-0.5 relative overflow-hidden shadow-inner">
                <div
                  className="absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(90deg, #ffffff, #ffffff 3px, transparent 3px, transparent 14px)'
                  }}
                />
                <div className="h-[2px] bg-blue-400/80 w-full" />
                <div className="h-[2px] bg-slate-400/60 w-full" />
              </div>

              {/* Coordinated Block Zone Overlay */}
              <div className="absolute top-0 left-[20%] w-[55%] h-full bg-blue-500/25 border-x-2 border-blue-600 flex items-center justify-center backdrop-blur-[1px] pointer-events-none">
                <span className="text-[10px] font-extrabold bg-blue-800 text-white px-2.5 py-0.5 rounded shadow-sm flex items-center gap-1.5">
                  <Sparkles className="w-2.5 h-2.5 text-amber-300" />
                  Track + OHE + Signal Bundled Window (14:00 - 16:00)
                </span>
              </div>

              {/* Train: Passenger 17011 */}
              <div
                style={{ left: `${Math.min(90, Math.max(10, trainProgress['PAS-17011']))}%` }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleEntityClick(trains[1], 'train');
                }}
                className="absolute -top-3.5 -translate-x-1/2 flex flex-col items-center group cursor-pointer transition-all z-20"
              >
                <div className="px-2 py-0.5 rounded-full bg-amber-600 text-white text-[10px] font-extrabold shadow-md flex items-center gap-1 border border-amber-300 group-hover:scale-110 transition-transform">
                  <Train className="w-3 h-3 text-amber-200" />
                  <span>Pas 17011</span>
                  <span className="text-[9px] bg-amber-800 px-1 rounded">58 km/h</span>
                </div>
                <div className="w-0.5 h-3 bg-amber-600" />
              </div>

              {/* Signal Aspects */}
              <div className="absolute -bottom-3 left-4 flex items-center gap-1 bg-slate-900 text-white px-1.5 py-0.5 rounded text-[9px] font-mono border border-slate-700">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                <span>SIG-B1 (Caution)</span>
              </div>
              <div className="absolute -bottom-3 right-4 flex items-center gap-1 bg-slate-900 text-white px-1.5 py-0.5 rounded text-[9px] font-mono border border-slate-700">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                <span>SIG-B2 (Advance)</span>
              </div>
            </div>

            <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-600">
              <div className="flex items-center gap-2">
                <span className="font-bold text-blue-700">AI Bundling:</span>
                <span>Combines 3 departmental maintenance jobs into 1 single 2-hour window.</span>
              </div>
              <span className="font-bold text-[#0f4833] hover:underline flex items-center gap-0.5">
                Review Block Proposal <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>

          {/* STATION 3: CHERLAPALLI & SECTION C-D */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#0b2545] text-white flex items-center justify-center font-black text-xs shadow border border-slate-300">
                CHZ
              </div>
              <div>
                <div className="text-xs sm:text-sm font-black text-[#0b2545] tracking-tight">
                  CHERLAPALLI (CHZ) ⇄ KAZIPET JN (KZJ)
                </div>
                <div className="text-[10px] text-slate-500 font-medium">
                  KM 42.1 - 132.8 • Triple Line High-Speed Corridor
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-extrabold text-[10px] border border-emerald-300 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                🟢 OPTIMAL THROUGHPUT (100% GREEN)
              </span>
            </div>
          </div>

          {/* SECTION C-D TRACKS */}
          <div
            onClick={() => handleEntityClick(sections[2], 'section')}
            className={`p-3.5 rounded-xl border-2 transition-all cursor-pointer ${
              selectedEntity?.id === 'SEC-CD'
                ? 'bg-emerald-50/90 border-emerald-500 shadow-md ring-2 ring-emerald-300/50'
                : 'bg-white border-emerald-200/80 hover:border-emerald-400 hover:shadow-xs'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[11px] font-extrabold bg-[#0f4833] text-white">
                  SECTION C-D
                </span>
                <span className="text-xs font-bold text-slate-800">
                  Cherlapalli ⇄ Kazipet (KM 42.1 - 132.8)
                </span>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">
                  Triple Line • 140 km/h Rated
                </span>
              </div>
              <span className="text-[10px] font-bold text-slate-500">
                2 Trains Operating Normally
              </span>
            </div>

            {/* Visual 3-Rail Lines */}
            <div className="relative my-3">
              <div className="h-5 bg-slate-900 rounded flex flex-col justify-between p-0.5 relative overflow-hidden shadow-inner">
                <div
                  className="absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(90deg, #ffffff, #ffffff 3px, transparent 3px, transparent 14px)'
                  }}
                />
                <div className="h-[1.5px] bg-emerald-400/80 w-full" />
                <div className="h-[1.5px] bg-emerald-400/60 w-full" />
                <div className="h-[1.5px] bg-slate-400/60 w-full" />
              </div>

              {/* Vande Bharat Train */}
              <div
                style={{ left: `${Math.min(94, Math.max(12, trainProgress['VB-20833']))}%` }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleEntityClick(trains[2], 'train');
                }}
                className="absolute -top-3.5 -translate-x-1/2 flex flex-col items-center group cursor-pointer transition-all z-20"
              >
                <div className="px-2 py-0.5 rounded-full bg-[#0f4833] text-white text-[10px] font-extrabold shadow-md flex items-center gap-1 border border-emerald-300 group-hover:scale-110 transition-transform">
                  <Train className="w-3 h-3 text-emerald-300" />
                  <span>Vande Bharat 20833</span>
                  <span className="text-[9px] bg-emerald-900 px-1 rounded">130 km/h</span>
                </div>
                <div className="w-0.5 h-3 bg-emerald-600" />
              </div>

              {/* Freight BOXN */}
              <div
                style={{ left: `${Math.min(90, Math.max(5, trainProgress['FRT-BOXN']))}%` }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleEntityClick(trains[3], 'train');
                }}
                className="absolute -bottom-3.5 -translate-x-1/2 flex flex-col items-center group cursor-pointer transition-all z-20"
              >
                <div className="w-0.5 h-3 bg-slate-600" />
                <div className="px-2 py-0.5 rounded bg-slate-800 text-slate-200 text-[9px] font-bold shadow flex items-center gap-1 border border-slate-600">
                  <Train className="w-2.5 h-2.5 text-slate-400" />
                  <span>BOXN Freight (65 km/h)</span>
                </div>
              </div>
            </div>

            <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-600">
              <div className="flex items-center gap-2">
                <span className="font-bold text-emerald-700">Status:</span>
                <span>Automatic Block Signalling normal. Headways synchronized.</span>
              </div>
              <span className="font-semibold text-slate-400">All Blocks Cleared</span>
            </div>
          </div>

        </div>

        {/* Technical Mimic Legend */}
        <div className="mt-4 pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-1 font-bold text-slate-700">
            <Info className="w-3.5 h-3.5 text-slate-400" />
            <span>Operational Legend:</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[11px] font-semibold text-slate-600">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-emerald-200" />
              <span>🟢 Normal / Clear</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 ring-2 ring-amber-200" />
              <span>🟡 Warning / Pending</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-rose-200 animate-pulse" />
              <span>🔴 Conflict / Critical</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 ring-2 ring-blue-200" />
              <span>🔵 Coordinated Maintenance</span>
            </div>
          </div>

          <div className="text-[11px] text-slate-500 font-mono">
            Scale: 1px = 180m • Auto-Refreshed: 1s
          </div>
        </div>

      </div>

      {/* Selected Entity Quick Inspector Drawer (Inline when an element is clicked) */}
      {selectedEntity && (
        <div className="p-4 bg-slate-900 text-white border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-in fade-in duration-200">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              {selectedEntity.entityType === 'train' ? (
                <Train className="w-5 h-5" />
              ) : (
                <Layers className="w-5 h-5" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sm text-white">
                  {selectedEntity.name || selectedEntity.code}
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-800 text-emerald-300 border border-slate-700">
                  {selectedEntity.entityType}
                </span>
              </div>
              <p className="text-xs text-slate-300">
                {selectedEntity.conflictStatus || selectedEntity.statusLabel || selectedEntity.kmRange}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setSelectedEntity(null)}
              className="px-3 py-1.5 text-xs text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 cursor-pointer"
            >
              Dismiss
            </button>
            <button
              onClick={() => {
                alert(`Opening full telemetry & interlocking diagnostic for ${selectedEntity.name || selectedEntity.code}`);
              }}
              className="px-3 py-1.5 text-xs font-bold text-white bg-[#0f4833] hover:bg-[#165c42] rounded-lg shadow-sm cursor-pointer flex items-center gap-1"
            >
              <span>Detailed Interlocking View</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
