import React from 'react';
import {
  Activity,
  CheckCircle2,
  Server,
  Database,
  Radio,
  Cpu,
  Zap,
  ShieldCheck
} from 'lucide-react';

export default function SystemHealthWidget() {
  const services = [
    { name: 'AI Priority Engine', status: 'Online', latency: '12ms', icon: Cpu },
    { name: 'Conflict Detection', status: 'Online', latency: '8ms', icon: ShieldCheck },
    { name: 'Optimization Engine', status: 'Online', latency: '19ms', icon: Zap },
    { name: 'Database (Postgres HA)', status: 'Online', latency: '2ms', icon: Database },
    { name: 'Railway Data Feed (FOIS)', status: 'Online', latency: '24ms', icon: Radio }
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col h-full">
      {/* Header */}
      <div className="px-4 py-3 bg-[#0b2545] text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-white/10 flex items-center justify-center text-emerald-300">
            <Activity className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-extrabold tracking-tight uppercase">
              System Health & Infrastructure
            </h3>
            <span className="text-[10px] text-slate-300 font-medium">
              Real-Time Node Telemetry
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[10px] font-bold">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>99.98% SLA</span>
        </div>
      </div>

      {/* Main Status List */}
      <div className="p-4 flex-1 space-y-2.5">
        {/* Big Overall Banner */}
        <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="text-xs font-black text-emerald-950">
              All systems operational
            </span>
          </div>
          <span className="text-[10px] font-bold text-emerald-800 bg-white px-2 py-0.5 rounded shadow-2xs">
            Synced with CRIS
          </span>
        </div>

        <div className="divide-y divide-slate-100 text-xs">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={idx}
                className="py-2 flex items-center justify-between hover:bg-slate-50/60 px-1 rounded transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Icon className="w-3.5 h-3.5 text-slate-500" />
                  <span className="font-bold text-slate-800">{service.name}</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-slate-400 font-medium">
                    {service.latency}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black border border-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                    <span>{service.status}</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="p-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
        <span>Region: Indian Railways Central Cloud (Secunderabad)</span>
        <span className="font-mono text-[10px] text-slate-400">TLS 1.3 Valid</span>
      </div>
    </div>
  );
}
