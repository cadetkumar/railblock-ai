import React, { useState } from 'react';
import {
  Cpu,
  TrendingUp,
  AlertCircle,
  ArrowRight,
  ShieldAlert,
  ChevronRight,
  Info,
  Layers,
  Wrench,
  Radio,
  Zap
} from 'lucide-react';

export default function MaintenancePriority({ onOpenAnalysis }) {
  const [selectedItem, setSelectedItem] = useState('track');

  const items = [
    {
      id: 'track',
      name: 'Track Defect',
      location: 'Section A-B (KM 142/6)',
      dept: 'Track Engineering',
      score: 95,
      scoreColor: 'bg-rose-600',
      badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
      status: 'CRITICAL',
      factors: [
        { label: 'Severity', value: '98%', score: 98, weight: 'High' },
        { label: 'Asset Criticality', value: '94%', score: 94, weight: 'High' },
        { label: 'Urgency', value: '96%', score: 96, weight: 'Immediate' },
        { label: 'Failure Risk', value: '92%', score: 92, weight: 'Elevated' },
        { label: 'Historical Failures', value: '88%', score: 88, weight: '3 in 6 mo' },
        { label: 'Operational Impact', value: '95%', score: 95, weight: 'Trunk Route' }
      ]
    },
    {
      id: 'signal',
      name: 'Signal Inspection',
      location: 'Cherlapalli Yard (Point 104)',
      dept: 'Signal & Telecom',
      score: 82,
      scoreColor: 'bg-amber-500',
      badgeColor: 'bg-amber-100 text-amber-900 border-amber-200',
      status: 'HIGH',
      factors: [
        { label: 'Severity', value: '78%', score: 78, weight: 'Medium' },
        { label: 'Asset Criticality', value: '86%', score: 86, weight: 'High' },
        { label: 'Urgency', value: '84%', score: 84, weight: 'Next 12h' },
        { label: 'Failure Risk', value: '80%', score: 80, weight: 'Intermittent' },
        { label: 'Historical Failures', value: '75%', score: 75, weight: '1 in 6 mo' },
        { label: 'Operational Impact', value: '85%', score: 85, weight: 'Yard Throat' }
      ]
    },
    {
      id: 'ohe',
      name: 'OHE Maintenance',
      location: 'Section B-C (KM 28.2)',
      dept: 'Traction / Electrical',
      score: 55,
      scoreColor: 'bg-blue-600',
      badgeColor: 'bg-blue-100 text-blue-900 border-blue-200',
      status: 'MODERATE',
      factors: [
        { label: 'Severity', value: '52%', score: 52, weight: 'Routine' },
        { label: 'Asset Criticality', value: '60%', score: 60, weight: 'Standard' },
        { label: 'Urgency', value: '50%', score: 50, weight: 'Routine' },
        { label: 'Failure Risk', value: '48%', score: 48, weight: 'Low' },
        { label: 'Historical Failures', value: '55%', score: 55, weight: '0 in 6 mo' },
        { label: 'Operational Impact', value: '58%', score: 58, weight: 'Catenary' }
      ]
    }
  ];

  const currentItem = items.find((i) => i.id === selectedItem) || items[0];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col h-full">
      {/* Header */}
      <div className="px-4 py-3 bg-[#0b2545] text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-white/10 flex items-center justify-center text-emerald-300">
            <Cpu className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-extrabold tracking-tight uppercase">
              What Needs Attention First?
            </h3>
            <span className="text-[10px] text-slate-300 font-medium">
              Multi-Factor AI Prioritization Ranking
            </span>
          </div>
        </div>

        <button
          onClick={onOpenAnalysis}
          className="text-[11px] font-bold text-emerald-300 hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
        >
          <span>AI Analysis</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Main Ranking Bars */}
      <div className="p-4 space-y-3.5 border-b border-slate-100">
        {items.map((item) => {
          const isSelected = item.id === selectedItem;
          return (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item.id)}
              className={`p-3 rounded-xl border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-slate-50 border-[#0b2545] shadow-xs ring-1 ring-[#0b2545]/20'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black text-slate-900">
                    {item.name}
                  </span>
                  <span className={`text-[10px] font-extrabold px-1.5 py-0.2 rounded border ${item.badgeColor}`}>
                    {item.status}
                  </span>
                </div>
                <div className="text-xs font-mono font-black text-slate-900">
                  {item.score}/100
                </div>
              </div>

              {/* Progress score bar */}
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${item.scoreColor}`}
                  style={{ width: `${item.score}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[10px] text-slate-500 mt-1.5">
                <span>{item.location}</span>
                <span className="font-semibold text-slate-700">{item.dept}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Contributing Factors Breakdown (Selected Item) */}
      <div className="p-4 bg-slate-50/70 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-700">
              Contributing Risk Factors: {currentItem.name}
            </span>
            <span className="text-[10px] font-bold text-[#0f4833]">
              Weighted Composite
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {currentItem.factors.map((factor, idx) => (
              <div
                key={idx}
                className="p-2 rounded-lg bg-white border border-slate-200 shadow-2xs"
              >
                <div className="text-[10px] font-semibold text-slate-500 truncate">
                  {factor.label}
                </div>
                <div className="flex items-baseline justify-between mt-0.5">
                  <span className="text-xs font-black text-slate-900">
                    {factor.value}
                  </span>
                  <span className="text-[9px] font-bold px-1 rounded bg-slate-100 text-slate-600">
                    {factor.weight}
                  </span>
                </div>
                <div className="w-full h-1 bg-slate-100 rounded-full mt-1 overflow-hidden">
                  <div
                    className={`h-full ${
                      factor.score >= 90
                        ? 'bg-rose-500'
                        : factor.score >= 75
                        ? 'bg-amber-500'
                        : 'bg-blue-500'
                    }`}
                    style={{ width: `${factor.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 pt-2.5 border-t border-slate-200 flex items-center justify-between">
          <span className="text-[10px] text-slate-500">
            Model: Random Forest + Graph Neural Network
          </span>
          <button
            onClick={onOpenAnalysis}
            className="text-[11px] font-bold text-[#0f4833] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>View AI Priority Analysis</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
