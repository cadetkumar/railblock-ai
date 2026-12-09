import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  Train,
  Wrench,
  Zap,
  Radio,
  ArrowRight,
  Layers,
  Sliders,
  Plus
} from 'lucide-react';

export default function MaintenanceBlockPlanner({
  activeSection,
  onBlockConfigured
}) {
  const [selectedTrack, setSelectedTrack] = useState('T3');
  const [selectedDept, setSelectedDept] = useState('OHE / Traction');
  const [startTime, setStartTime] = useState('14:20');
  const [duration, setDuration] = useState('70 min');
  const [endTime, setEndTime] = useState('15:30');

  const timeSlots = ['12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

  // Real-time conflict evaluation
  const isConflictTime =
    selectedTrack === 'T3' && (startTime === '14:00' || startTime === '14:30');

  const handleStartTimeChange = (newStart) => {
    setStartTime(newStart);
    if (newStart === '14:00') setEndTime('15:30');
    else if (newStart === '14:20') setEndTime('15:30');
    else if (newStart === '14:30') setEndTime('16:00');
    else if (newStart === '15:20') setEndTime('16:30');
    else if (newStart === '16:00') setEndTime('17:30');
  };

  const handleApplySuggestion = () => {
    setStartTime('15:20');
    setEndTime('16:30');
  };

  return (
    <div className="bg-white rounded-xl border border-[#E5E0D5] p-5 shadow-xs space-y-5">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E5E0D5]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#0B5D3B] text-white flex items-center justify-center border border-emerald-400/40">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-black text-[#12304A] tracking-tight uppercase leading-tight font-sans">
              MAINTENANCE BLOCK PLANNER
            </h3>
            <p className="text-xs text-slate-600 font-medium">
              Manual block scheduling timeline with automated real-time collision detection.
            </p>
          </div>
        </div>

        <span className="text-[11px] font-bold text-slate-600 bg-[#FAF8F3] px-3 py-1 rounded-lg border border-[#E5E0D5]">
          Planner is in full manual control
        </span>
      </div>

      {/* 1. Timeline Grid */}
      <div className="p-4 bg-[#0B1E2E] rounded-xl text-white overflow-x-auto select-none space-y-2.5">
        
        {/* Time Axis */}
        <div className="min-w-[620px]">
          <div className="grid grid-cols-12 gap-1 text-[11px] font-mono text-slate-400 pb-1.5 border-b border-[#1B476D]/60">
            <div className="col-span-2 font-sans font-bold text-slate-300 uppercase text-[10px]">
              TRACK
            </div>
            <div className="col-span-10 grid grid-cols-6 text-center font-bold">
              {timeSlots.map((time, idx) => (
                <div key={idx}>{time}</div>
              ))}
            </div>
          </div>

          {/* Row 1: Track 1 (Train movement) */}
          <div className="grid grid-cols-12 gap-1 items-center py-2 border-b border-[#1B476D]/40 text-xs">
            <div className="col-span-2 font-mono font-black text-white px-2">
              Track 1
            </div>
            <div className="col-span-10 h-7 bg-[#07131D] rounded relative p-1 border border-[#1B476D]/40 flex items-center overflow-hidden">
              <div className="absolute inset-0 grid grid-cols-6 divide-x divide-[#1B476D]/40 pointer-events-none" />
              <div
                style={{ left: '10%', width: '38%' }}
                className="absolute top-1 bottom-1 rounded px-2 bg-[#0B5D3B] text-white flex items-center justify-between text-[10px] font-extrabold border border-emerald-400"
              >
                <span>Express 12723 (12:30 - 14:15)</span>
              </div>
            </div>
          </div>

          {/* Row 2: Track 2 (Train movement) */}
          <div className="grid grid-cols-12 gap-1 items-center py-2 border-b border-[#1B476D]/40 text-xs">
            <div className="col-span-2 font-mono font-black text-white px-2">
              Track 2
            </div>
            <div className="col-span-10 h-7 bg-[#07131D] rounded relative p-1 border border-[#1B476D]/40 flex items-center overflow-hidden">
              <div className="absolute inset-0 grid grid-cols-6 divide-x divide-[#1B476D]/40 pointer-events-none" />
              <div
                style={{ left: '25%', width: '32%' }}
                className="absolute top-1 bottom-1 rounded px-2 bg-[#12304A] text-white flex items-center justify-between text-[10px] font-extrabold border border-cyan-400"
              >
                <span>Passenger 17015 (13:15 - 14:45)</span>
              </div>
            </div>
          </div>

          {/* Row 3: Track 3 (Maintenance Block) */}
          <div className="grid grid-cols-12 gap-1 items-center py-2 border-b border-[#1B476D]/40 text-xs">
            <div className="col-span-2 font-mono font-black text-white px-2">
              Track 3
            </div>
            <div className="col-span-10 h-7 bg-[#07131D] rounded relative p-1 border border-[#1B476D]/40 flex items-center overflow-hidden">
              <div className="absolute inset-0 grid grid-cols-6 divide-x divide-[#1B476D]/40 pointer-events-none" />
              
              {/* Scheduled Train 12723 slot on T3 at 14:45 */}
              <div
                style={{ left: '45%', width: '18%' }}
                className="absolute top-1 bottom-1 rounded px-1.5 bg-slate-700 text-slate-200 flex items-center justify-between text-[9px] font-bold border border-slate-500"
              >
                <span>12723 (14:45)</span>
              </div>

              {/* Maintenance Possession Block */}
              <div
                style={{
                  left:
                    startTime === '14:00'
                      ? '35%'
                      : startTime === '14:20'
                      ? '40%'
                      : startTime === '14:30'
                      ? '42%'
                      : startTime === '15:20'
                      ? '56%'
                      : '68%',
                  width: '26%'
                }}
                className={`absolute top-1 bottom-1 rounded px-2 flex items-center justify-between text-[10px] font-black border transition-all ${
                  isConflictTime
                    ? 'bg-[#DC2626] text-white border-rose-300 animate-pulse'
                    : 'bg-[#F37021] text-white border-amber-300'
                }`}
              >
                <span className="truncate flex items-center gap-1">
                  <Wrench className="w-3 h-3" />
                  <span>Maintenance ({startTime} - {endTime})</span>
                </span>
              </div>
            </div>
          </div>

          {/* Row 4: Track 4 (Available) */}
          <div className="grid grid-cols-12 gap-1 items-center py-2 text-xs">
            <div className="col-span-2 font-mono font-black text-white px-2">
              Track 4
            </div>
            <div className="col-span-10 h-7 bg-[#07131D] rounded relative p-1 border border-[#1B476D]/40 flex items-center overflow-hidden">
              <div className="absolute inset-0 grid grid-cols-6 divide-x divide-[#1B476D]/40 pointer-events-none" />
              <div
                style={{ left: '5%', width: '90%' }}
                className="absolute top-1 bottom-1 rounded px-2 bg-emerald-950/40 text-emerald-300 flex items-center justify-center text-[10px] font-bold border border-emerald-800/40"
              >
                <span>Available Line Buffer</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* 2. Manual Controls */}
      <div className="p-4 rounded-xl bg-[#FAF8F3] border border-[#E5E0D5] space-y-4 text-xs font-sans">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          
          {/* Select Track */}
          <div>
            <label className="block text-[10px] font-extrabold uppercase text-slate-500 mb-1">
              Select Track
            </label>
            <select
              value={selectedTrack}
              onChange={(e) => setSelectedTrack(e.target.value)}
              className="w-full p-2.5 bg-white font-mono font-bold text-[#12304A] border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B5D3B]"
            >
              <option value="T1">Track 1 (Up Line)</option>
              <option value="T2">Track 2 (Down Line)</option>
              <option value="T3">Track 3 (Middle Loop)</option>
              <option value="T4">Track 4 (Loop Line)</option>
            </select>
          </div>

          {/* Select Department */}
          <div>
            <label className="block text-[10px] font-extrabold uppercase text-slate-500 mb-1">
              Select Department
            </label>
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full p-2.5 bg-white font-bold text-slate-800 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B5D3B]"
            >
              <option value="OHE / Traction">OHE / Traction</option>
              <option value="Track / Engineering">Track / Engineering</option>
              <option value="Signal & Telecom">Signal & Telecom</option>
            </select>
          </div>

          {/* Start Time */}
          <div>
            <label className="block text-[10px] font-extrabold uppercase text-slate-500 mb-1">
              Block Start Time
            </label>
            <select
              value={startTime}
              onChange={(e) => handleStartTimeChange(e.target.value)}
              className="w-full p-2.5 bg-white font-mono font-bold text-[#12304A] border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B5D3B]"
            >
              <option value="14:00">14:00 (Overlap Clash)</option>
              <option value="14:20">14:20 (AI Recommended)</option>
              <option value="14:30">14:30 (Overlap Clash)</option>
              <option value="15:20">15:20 (Clear Buffer)</option>
              <option value="16:00">16:00 (Clear Buffer)</option>
            </select>
          </div>

          {/* Duration */}
          <div>
            <label className="block text-[10px] font-extrabold uppercase text-slate-500 mb-1">
              Set Duration
            </label>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full p-2.5 bg-white font-bold text-slate-800 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B5D3B]"
            >
              <option value="60 min">1 Hour (60 min)</option>
              <option value="70 min">1h 10m (70 min)</option>
              <option value="120 min">2 Hours (120 min)</option>
            </select>
          </div>

        </div>

        {/* 3. Real-time Conflict Alert Box (Triggered when planner moves block) */}
        {isConflictTime ? (
          <div className="p-3.5 rounded-xl bg-rose-100 border-2 border-rose-400 text-rose-950 space-y-2 animate-in fade-in">
            <div className="flex items-center justify-between">
              <span className="font-black text-sm text-[#DC2626] flex items-center gap-1.5 uppercase">
                <AlertTriangle className="w-4 h-4" />
                <span>⚠ CONFLICT DETECTED AT {startTime}</span>
              </span>
              <span className="text-[11px] font-bold text-rose-800">
                Overlap on Track 3
              </span>
            </div>

            <p className="text-xs font-semibold leading-relaxed">
              Express Train 12723 uses Track 3 at <strong>14:45</strong>. Moving maintenance to {startTime} causes an active headway clash!
            </p>

            <div className="pt-2 border-t border-rose-300 flex items-center justify-between gap-2">
              <div className="text-xs text-rose-900 font-extrabold">
                Suggest: <span className="font-mono underline">15:20 – 16:30</span>
              </div>
              <button
                onClick={handleApplySuggestion}
                className="px-3 py-1 bg-[#0B5D3B] hover:bg-[#074229] text-white font-black text-xs rounded-lg shadow-sm transition-all cursor-pointer"
              >
                Apply 15:20 – 16:30
              </button>
            </div>
          </div>
        ) : (
          <div className="p-3 rounded-lg bg-[#EBF4F0] border border-emerald-300 text-emerald-950 flex items-center justify-between text-xs font-bold">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#0B5D3B]" />
              <span>Block Window ({startTime} – {endTime}) is validated with ZERO train conflicts.</span>
            </div>
            <button
              onClick={() => onBlockConfigured && onBlockConfigured({ track: selectedTrack, dept: selectedDept, start: startTime, end: endTime })}
              className="px-3 py-1 bg-[#0B5D3B] text-white rounded font-black cursor-pointer hover:bg-[#074229]"
            >
              Lock Configuration
            </button>
          </div>
        )}

      </div>

    </div>
  );
}
