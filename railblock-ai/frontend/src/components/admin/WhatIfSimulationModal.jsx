import React, { useState } from 'react';
import {
  X,
  GitPullRequest,
  Play,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Sparkles,
  Train,
  Wrench,
  Layers
} from 'lucide-react';

export default function WhatIfSimulationModal({ isOpen, onClose }) {
  const [selectedScenario, setSelectedScenario] = useState('shift30');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationResult, setSimulationResult] = useState(null);

  if (!isOpen) return null;

  const handleRunSimulation = () => {
    setIsSimulating(true);
    setSimulationResult(null);
    setTimeout(() => {
      setIsSimulating(false);
      if (selectedScenario === 'shift30') {
        setSimulationResult({
          status: 'Optimal',
          conflictCount: 0,
          punctualityImpact: '+0.0 min (Zero delay to Express 12723)',
          trackDowntime: '120 min (Combined)',
          recommendation: 'Shifting block start from 14:00 to 14:40 completely eliminates Express 12723 conflict.'
        });
      } else if (selectedScenario === 'splitBlock') {
        setSimulationResult({
          status: 'Sub-optimal',
          conflictCount: 2,
          punctualityImpact: '+35 min cumulative delay',
          trackDowntime: '240 min (Sequential closures)',
          recommendation: 'Splitting into 3 separate blocks increases total section closure from 2 hours to 4 hours.'
        });
      } else {
        setSimulationResult({
          status: 'Acceptable',
          conflictCount: 1,
          punctualityImpact: '+12 min to Passenger 17011',
          trackDowntime: '90 min',
          recommendation: 'Priority speed restriction of 45 km/h allows single-line working during track work.'
        });
      }
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full border border-slate-200 overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-[#0b2545] via-[#0f4833] to-[#0b2545] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-400/20 flex items-center justify-center text-emerald-300 border border-emerald-400/30">
              <GitPullRequest className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold uppercase tracking-tight">
                What-If Corridor Simulation Engine
              </h3>
              <span className="text-[11px] text-emerald-200 font-medium">
                Test Block Rescheduling Scenarios Before Dispatch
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

        {/* Body */}
        <div className="p-6 space-y-4 text-xs">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Select Simulation Scenario
            </label>
            <div className="space-y-2">
              <label
                onClick={() => setSelectedScenario('shift30')}
                className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  selectedScenario === 'shift30'
                    ? 'bg-emerald-50 border-emerald-500 shadow-2xs ring-1 ring-emerald-400'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div>
                  <div className="font-bold text-slate-900">
                    Scenario A: Shift Block Window (+40 Min to 14:40)
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Allows Express 12723 to clear Section A-B before track possession.
                  </div>
                </div>
                <input
                  type="radio"
                  name="scenario"
                  checked={selectedScenario === 'shift30'}
                  onChange={() => setSelectedScenario('shift30')}
                  className="w-4 h-4 text-[#0f4833]"
                />
              </label>

              <label
                onClick={() => setSelectedScenario('splitBlock')}
                className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  selectedScenario === 'splitBlock'
                    ? 'bg-emerald-50 border-emerald-500 shadow-2xs ring-1 ring-emerald-400'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div>
                  <div className="font-bold text-slate-900">
                    Scenario B: Execute 3 Separate Unbundled Blocks
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Test traditional non-AI sequential department maintenance.
                  </div>
                </div>
                <input
                  type="radio"
                  name="scenario"
                  checked={selectedScenario === 'splitBlock'}
                  onChange={() => setSelectedScenario('splitBlock')}
                  className="w-4 h-4 text-[#0f4833]"
                />
              </label>

              <label
                onClick={() => setSelectedScenario('singleLine')}
                className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  selectedScenario === 'singleLine'
                    ? 'bg-emerald-50 border-emerald-500 shadow-2xs ring-1 ring-emerald-400'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div>
                  <div className="font-bold text-slate-900">
                    Scenario C: Single Line Working with 45 km/h TSR
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Maintain continuous traffic on Down line with caution orders.
                  </div>
                </div>
                <input
                  type="radio"
                  name="scenario"
                  checked={selectedScenario === 'singleLine'}
                  onChange={() => setSelectedScenario('singleLine')}
                  className="w-4 h-4 text-[#0f4833]"
                />
              </label>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={handleRunSimulation}
              disabled={isSimulating}
              className="w-full py-2.5 px-4 bg-[#0f4833] hover:bg-[#0c3928] text-white font-extrabold text-xs rounded-xl shadow transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSimulating ? (
                <>
                  <RotateCcw className="w-4 h-4 animate-spin text-emerald-300" />
                  <span>Calculating Corridor Headway & Interlocking Model...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 text-emerald-300 fill-emerald-300" />
                  <span>Run Scenario Simulation</span>
                </>
              )}
            </button>
          </div>

          {/* Results Display */}
          {simulationResult && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-300 space-y-3 animate-in fade-in duration-200">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-xs text-slate-900 uppercase">
                  Simulation Outcome
                </span>
                <span
                  className={`px-2 py-0.5 rounded font-black text-[10px] ${
                    simulationResult.status === 'Optimal'
                      ? 'bg-emerald-100 text-emerald-900'
                      : 'bg-amber-100 text-amber-900'
                  }`}
                >
                  {simulationResult.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2 bg-white rounded-lg border border-slate-200">
                  <span className="text-[10px] text-slate-500 block">Corridor Conflicts</span>
                  <span className="font-black text-slate-900">{simulationResult.conflictCount} detected</span>
                </div>
                <div className="p-2 bg-white rounded-lg border border-slate-200">
                  <span className="text-[10px] text-slate-500 block">Punctuality Impact</span>
                  <span className="font-black text-slate-900">{simulationResult.punctualityImpact}</span>
                </div>
              </div>

              <div className="p-2.5 bg-emerald-50/80 rounded-lg border border-emerald-200 text-emerald-950 leading-relaxed text-[11px]">
                <strong>AI Assessment:</strong> {simulationResult.recommendation}
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer"
          >
            Close Simulation
          </button>
        </div>

      </div>
    </div>
  );
}
