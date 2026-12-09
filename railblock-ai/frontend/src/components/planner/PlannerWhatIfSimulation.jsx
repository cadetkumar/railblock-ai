import React, { useState } from 'react';
import {
  GitPullRequest,
  Sparkles,
  Play,
  CheckCircle2,
  AlertTriangle,
  Clock,
  SlidersHorizontal,
  Train,
  ArrowRight,
  RefreshCw
} from 'lucide-react';

export default function PlannerWhatIfSimulation({ onApplyScenario }) {
  const [selectedScenario, setSelectedScenario] = useState('delay');
  const [delayMins, setDelayMins] = useState(20);
  const [addedTrainTime, setAddedTrainTime] = useState('14:30');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationResult, setSimulationResult] = useState({
    scenarioName: 'Train 12723 Delayed by 20 Minutes',
    originalWindow: '14:20 – 15:50',
    newWindow: '16:00 – 17:30',
    conflictsDetected: 0,
    impact: 'LOW (Slot shifted past delayed express train pass)',
    reasoning: 'Delaying Train 12723 pushes its section transit to 15:05. AI rescheduled Track T3 maintenance to 16:00–17:30 providing clean 90-minute window.'
  });

  const handleRunSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
      if (selectedScenario === 'delay') {
        setSimulationResult({
          scenarioName: `Train 12723 Delayed by ${delayMins} Minutes`,
          originalWindow: '14:20 – 15:50',
          newWindow: delayMins > 15 ? '16:00 – 17:30' : '14:50 – 16:20',
          conflictsDetected: 0,
          impact: 'LOW (Corridor Buffer Preserved)',
          reasoning: `With a ${delayMins}-minute delay, Train 12723 clears at ${delayMins > 15 ? '15:10' : '14:45'}. The AI shifts the maintenance block to ${delayMins > 15 ? '16:00–17:30' : '14:50–16:20'} to guarantee zero conflict.`
        });
      } else if (selectedScenario === 'extra_train') {
        setSimulationResult({
          scenarioName: `Special Express Train Added at ${addedTrainTime}`,
          originalWindow: '14:20 – 15:50',
          newWindow: '15:30 – 17:00',
          conflictsDetected: 0,
          impact: 'MEDIUM (Window shifted by 70 mins)',
          reasoning: `Added train occupies Track T1 at ${addedTrainTime}. AI shifts Track T3 block to 15:30–17:00 to prevent interlocking signal holding.`
        });
      } else {
        setSimulationResult({
          scenarioName: 'Extended Maintenance Duration (120 min)',
          originalWindow: '14:20 – 15:50',
          newWindow: '01:30 – 03:30 (Night Shadow Slot)',
          conflictsDetected: 0,
          impact: 'MINIMAL (Night non-peak shadow block)',
          reasoning: '120-minute daytime block would require express train regulation. AI recommends shifting to nocturnal 01:30–03:30 shadow slot.'
        });
      }
    }, 800);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      
      {/* Header */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-[#0b2545] via-[#0f4833] to-[#071a12] text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
              <GitPullRequest className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black tracking-tight uppercase">
              WHAT-IF CORRIDOR SCENARIO SIMULATION
            </h3>
          </div>
          <p className="text-xs text-slate-200 font-medium">
            Test operational variances (train delays, emergency rake inserts, duration extensions) before submitting proposals.
          </p>
        </div>

        <span className="text-[11px] font-mono text-emerald-300 font-bold bg-emerald-950 px-2.5 py-1 rounded-lg border border-emerald-800">
          AI SIMULATOR
        </span>
      </div>

      {/* Scenario Builder */}
      <div className="p-5 sm:p-6 space-y-5 text-xs">
        
        <div className="space-y-2">
          <label className="text-xs font-black uppercase text-slate-800 tracking-wider block">
            Select Operational Scenario:
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            
            <button
              type="button"
              onClick={() => setSelectedScenario('delay')}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                selectedScenario === 'delay'
                  ? 'bg-emerald-50 border-[#0f4833] ring-2 ring-[#0f4833]/30 font-bold'
                  : 'bg-slate-50 border-slate-300 hover:bg-slate-100'
              }`}
            >
              <div className="font-black text-slate-900 text-xs">Scenario A: Train Delay</div>
              <div className="text-[11px] text-slate-600 mt-1">“What if Train 12723 is delayed by 20m?”</div>
            </button>

            <button
              type="button"
              onClick={() => setSelectedScenario('extra_train')}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                selectedScenario === 'extra_train'
                  ? 'bg-emerald-50 border-[#0f4833] ring-2 ring-[#0f4833]/30 font-bold'
                  : 'bg-slate-50 border-slate-300 hover:bg-slate-100'
              }`}
            >
              <div className="font-black text-slate-900 text-xs">Scenario B: Added Special Train</div>
              <div className="text-[11px] text-slate-600 mt-1">“What if extra rake added at 14:30?”</div>
            </button>

            <button
              type="button"
              onClick={() => setSelectedScenario('duration')}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                selectedScenario === 'duration'
                  ? 'bg-emerald-50 border-[#0f4833] ring-2 ring-[#0f4833]/30 font-bold'
                  : 'bg-slate-50 border-slate-300 hover:bg-slate-100'
              }`}
            >
              <div className="font-black text-slate-900 text-xs">Scenario C: Extended Work Duration</div>
              <div className="text-[11px] text-slate-600 mt-1">“What if maintenance needs 120 mins?”</div>
            </button>

          </div>
        </div>

        {/* Dynamic Inputs */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-3">
          {selectedScenario === 'delay' && (
            <div className="flex items-center gap-3">
              <span className="font-bold text-slate-800">Set Delay Duration:</span>
              <select
                value={delayMins}
                onChange={(e) => setDelayMins(Number(e.target.value))}
                className="p-1.5 bg-white border border-slate-300 rounded font-mono font-bold text-xs"
              >
                <option value={10}>+10 Minutes</option>
                <option value={20}>+20 Minutes</option>
                <option value={45}>+45 Minutes</option>
                <option value={60}>+60 Minutes</option>
              </select>
            </div>
          )}

          {selectedScenario === 'extra_train' && (
            <div className="flex items-center gap-3">
              <span className="font-bold text-slate-800">Insert Train Pass Time:</span>
              <input
                type="time"
                value={addedTrainTime}
                onChange={(e) => setAddedTrainTime(e.target.value)}
                className="p-1.5 bg-white border border-slate-300 rounded font-mono font-bold text-xs"
              />
            </div>
          )}

          {selectedScenario === 'duration' && (
            <div className="text-slate-700 font-medium">
              Extends work window from standard 90 mins to 120 mins deep screening.
            </div>
          )}

          <button
            type="button"
            onClick={handleRunSimulation}
            disabled={isSimulating}
            className="px-5 py-2 rounded-xl bg-[#0f4833] hover:bg-[#0c3928] text-white font-black text-xs shadow-sm transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <Play className={`w-3.5 h-3.5 fill-current ${isSimulating ? 'animate-spin' : ''}`} />
            <span>{isSimulating ? 'SIMULATING...' : 'RUN SCENARIO SIMULATION'}</span>
          </button>
        </div>

        {/* Simulation Output */}
        {simulationResult && (
          <div className="p-5 rounded-xl bg-slate-900 text-white space-y-4 shadow-inner animate-in fade-in">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="font-bold text-xs uppercase tracking-wider text-emerald-300">
                Simulation Outcome: {simulationResult.scenarioName}
              </span>
              <span className="font-mono text-[10px] text-slate-400">
                AI Recalculation Complete
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3 rounded-lg bg-slate-800/80 border border-slate-700">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">CURRENT SCHEDULE</span>
                <span className="text-base font-black font-mono text-slate-200 mt-1 block">{simulationResult.originalWindow}</span>
                <span className="text-[10px] text-amber-400 font-semibold mt-0.5 block">Pre-Scenario Baseline</span>
              </div>

              <div className="p-3 rounded-lg bg-emerald-950/60 border border-emerald-600">
                <span className="text-[10px] uppercase font-bold text-emerald-400 block">AFTER SCENARIO (AI RECALCULATED)</span>
                <span className="text-base font-black font-mono text-emerald-300 mt-1 block">{simulationResult.newWindow}</span>
                <span className="text-[10px] text-emerald-400 font-semibold mt-0.5 block">✓ 0 Conflicts • Safe Headway</span>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed italic bg-slate-800/40 p-2.5 rounded-lg border border-slate-700">
              "{simulationResult.reasoning}"
            </p>
          </div>
        )}

      </div>

    </div>
  );
}
