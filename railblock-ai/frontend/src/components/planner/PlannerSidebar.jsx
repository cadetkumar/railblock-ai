import React from 'react';
import {
  LayoutDashboard,
  Train,
  Network,
  Sliders,
  Wrench,
  AlertTriangle,
  Sparkles,
  GitPullRequest,
  FileSpreadsheet,
  FileCheck2,
  Clock,
  History,
  BarChart3,
  User,
  LogOut,
  ShieldCheck,
  Radio,
  ChevronRight
} from 'lucide-react';

export default function PlannerSidebar({
  activeTab,
  setActiveTab,
  sidebarOpen,
  setSidebarOpen,
  onNavigate,
  activeSectionId = 'SC-KZP-01',
  pendingCount = 2
}) {
  const navSections = [
    {
      title: 'OPERATIONS',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'trains', label: 'Train Movement', icon: Train, count: 24 },
        { id: 'section', label: 'Railway Section', icon: Network },
        { id: 'tracks', label: 'Tracks', icon: Sliders, count: 4 },
        { id: 'maintenance', label: 'Maintenance Issues', icon: Wrench, count: 3, alert: true },
        { id: 'conflicts', label: 'Conflicts', icon: AlertTriangle, count: 1, alert: true }
      ]
    },
    {
      title: 'AI PLANNING',
      items: [
        { id: 'ai-schedule', label: 'AI Scheduling Engine', icon: Sparkles, badge: 'ML Engine' },
        { id: 'simulation', label: 'What-If Simulation', icon: GitPullRequest }
      ]
    },
    {
      title: 'REQUESTS',
      items: [
        { id: 'reports', label: 'Maintenance Reports', icon: FileSpreadsheet },
        { id: 'block-requests', label: 'Block Proposals', icon: FileCheck2 },
        { id: 'request-status', label: 'Admin Approval Status', icon: Clock, count: pendingCount }
      ]
    },
    {
      title: 'HISTORY',
      items: [
        { id: 'history', label: 'Maintenance History', icon: History }
      ]
    },
    {
      title: 'ANALYTICS (SECONDARY)',
      items: [
        { id: 'analytics', label: 'Analytics & Trends', icon: BarChart3 }
      ]
    },
    {
      title: 'ACCOUNT',
      items: [
        { id: 'profile', label: 'Planner Profile', icon: User }
      ]
    }
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-[#0a2318] text-slate-200 border-r border-[#16402e] flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top Brand Area */}
        <div className="p-4 border-b border-[#16402e] bg-[#071a12] flex items-center justify-between">
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => {
              setActiveTab('dashboard');
              if (window.innerWidth < 1024) setSidebarOpen(false);
            }}
          >
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1e7856] to-[#0f4833] border border-[#2ea87a]/40 flex items-center justify-center shadow-md">
                <Train className="w-5 h-5 text-emerald-200" />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#071a12] ring-1 ring-emerald-400/40" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-base font-black tracking-tight text-white font-sans">
                  RailBlock <span className="text-emerald-400">AI</span>
                </span>
              </div>
              <span className="text-[10px] font-bold tracking-widest text-emerald-400 uppercase bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-800/60 block">
                PLANNER CONTROL
              </span>
            </div>
          </div>
        </div>

        {/* Assigned Jurisdiction Box (Item 1) */}
        <div className="p-3 bg-[#0c2e20] border-b border-[#143d2c]">
          <div className="text-[9px] uppercase font-black text-emerald-400/80 tracking-wider">
            Assigned Section Jurisdiction
          </div>
          <div className="text-xs font-black text-white mt-0.5 font-mono flex items-center justify-between">
            <span>{activeSectionId}</span>
            <span className="text-[9px] px-1.5 py-0.2 bg-emerald-900 text-emerald-200 rounded border border-emerald-700">
              ACTIVE DESK
            </span>
          </div>
          <div className="text-[10px] text-slate-300 truncate mt-0.5">
            Secunderabad ⇄ Kazipet
          </div>
        </div>

        {/* Nav Links List */}
        <div className="flex-1 overflow-y-auto py-3 px-2 space-y-4 custom-scrollbar">
          {navSections.map((section, idx) => (
            <div key={idx} className="space-y-1">
              <div className="px-3 text-[10px] font-extrabold uppercase tracking-wider text-emerald-400/70">
                {section.title}
              </div>
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        if (window.innerWidth < 1024) setSidebarOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-150 group cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-r from-emerald-600 to-[#165c42] text-white shadow-md shadow-emerald-950/40 font-bold border-l-3 border-emerald-300'
                          : 'text-slate-300 hover:text-white hover:bg-[#123827]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <Icon
                          className={`w-4 h-4 shrink-0 transition-colors ${
                            isActive
                              ? 'text-white'
                              : 'text-emerald-400/80 group-hover:text-emerald-300'
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0 ml-2">
                        {item.badge && (
                          <span
                            className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider ${
                              isActive
                                ? 'bg-emerald-900/80 text-emerald-100 border border-emerald-400/30'
                                : 'bg-emerald-950 text-emerald-300 border border-emerald-800/40'
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                        {item.count !== undefined && (
                          <span
                            className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                              item.alert
                                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                                : isActive
                                ? 'bg-emerald-900 text-emerald-100'
                                : 'bg-[#153e2d] text-slate-300'
                            }`}
                          >
                            {item.count}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Principle & Logout */}
        <div className="p-3 border-t border-[#16402e] bg-[#071a12] space-y-2">
          <div className="p-2 rounded-lg bg-[#0e2c1e] border border-emerald-800/30 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div className="text-[11px] leading-snug">
              <span className="font-bold text-slate-200 block">Planner Role</span>
              <span className="text-[10px] text-emerald-300 font-medium italic">
                “Observe → Report → Review → Submit”
              </span>
            </div>
          </div>

          <button
            onClick={() => onNavigate && onNavigate('login')}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-rose-300 hover:text-white hover:bg-rose-950/50 border border-rose-900/30 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <LogOut className="w-4 h-4 text-rose-400" />
              <span>Logout</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          </button>
        </div>
      </aside>
    </>
  );
}
