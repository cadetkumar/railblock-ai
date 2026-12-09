import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Bell,
  ChevronDown,
  Menu,
  Shield,
  Clock,
  Radio,
  ExternalLink,
  UserCheck,
  LogOut,
  RefreshCw,
  MapPin,
  Train,
  CheckCircle2,
  Flame,
  User
} from 'lucide-react';

export default function PlannerTopBar({
  activeTab,
  sidebarOpen,
  setSidebarOpen,
  activeSection,
  onOpenNotifications,
  unreadCount = 2,
  onNavigate
}) {
  const [currentTime, setCurrentTime] = useState('10 Sep 2026, 07:40:00 IST');
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const profileRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const datePart = '10 Sep 2026';
      const timePart = now.toTimeString().split(' ')[0];
      setCurrentTime(`${datePart}, ${timePart} IST`);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleManualRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 600);
  };

  const getBreadcrumb = () => {
    switch (activeTab) {
      case 'trains': return 'Train Movement';
      case 'section': return 'Railway Section';
      case 'tracks': return 'Tracks Condition';
      case 'maintenance': return 'Maintenance Issues';
      case 'conflicts': return 'Operational Conflicts';
      case 'ai-schedule': return 'AI Scheduling Engine';
      case 'simulation': return 'What-If Simulation';
      case 'reports': return 'Maintenance Reports';
      case 'block-requests': return 'Block Proposals';
      case 'request-status': return 'Admin Approval Status';
      case 'history': return 'Maintenance History';
      case 'analytics': return 'Analytics & Trends';
      case 'profile': return 'Planner Profile';
      default: return 'Section Operations Console';
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200/90 shadow-2xs">
      <div className="px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4">
        
        {/* Left: Hamburger & Brand Title */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 -ml-1 text-slate-700 hover:text-[#0f4833] hover:bg-slate-100 rounded-lg lg:hidden cursor-pointer"
            aria-label="Toggle Sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
              <span className="font-extrabold text-[#0f4833] tracking-tight">RAILBLOCK AI</span>
              <span>/</span>
              <span className="text-slate-800 font-bold truncate">Dashboard / {activeSection?.id || 'SC-KZP-01'}</span>
              <span>/</span>
              <span className="text-slate-600 font-medium hidden sm:inline-block">{getBreadcrumb()}</span>
            </div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm sm:text-base font-black text-[#0b2545] tracking-tight leading-none truncate">
                PLANNER OPERATIONS
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-extrabold bg-emerald-100 text-emerald-900 border border-emerald-300">
                <Radio className="w-2.5 h-2.5 text-emerald-600 animate-pulse" />
                SECTION CONSOLE
              </span>
            </div>
          </div>
        </div>

        {/* Center: Assigned Section Jurisdiction Display (Item 1) */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs">
          <MapPin className="w-3.5 h-3.5 text-[#0f4833]" />
          <span className="text-slate-500 font-semibold">Jurisdiction:</span>
          <strong className="text-[#0b2545] font-black">{activeSection?.name || 'SECUNDERABAD → KAZIPET'}</strong>
          <span className="font-mono text-[10px] font-extrabold bg-[#0f4833] text-white px-1.5 py-0.2 rounded">
            {activeSection?.id || 'SC-KZP-01'}
          </span>
        </div>

        {/* Right Actions: Clock, Refresh, Notifications, Profile */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          
          {/* Live Clock */}
          <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-mono font-semibold">
            <Clock className="w-3 h-3 text-[#0f4833]" />
            <span>{currentTime}</span>
          </div>

          {/* Refresh Button */}
          <button
            onClick={handleManualRefresh}
            title="Refresh Live Operations Feed"
            className="p-2 text-slate-600 hover:text-[#0f4833] hover:bg-slate-100 rounded-lg transition-colors border border-slate-200 cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-[#0f4833]' : ''}`} />
          </button>

          {/* Notification Bell */}
          <button
            onClick={onOpenNotifications}
            className="relative p-2 text-slate-700 hover:text-[#0f4833] hover:bg-slate-100 rounded-lg transition-colors border border-slate-200 cursor-pointer"
            aria-label="Planner Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-600 text-white text-[10px] font-extrabold flex items-center justify-center ring-2 ring-white animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Planner Profile Menu */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 p-1 sm:px-2.5 sm:py-1 rounded-lg border border-slate-200 hover:bg-slate-50 transition-all cursor-pointer"
            >
              <div className="relative">
                <div className="w-8 h-8 rounded-lg bg-[#0f4833] text-white font-black text-xs flex items-center justify-center shadow-2xs">
                  PL
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white" />
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-xs font-black text-slate-900 leading-none">Railway Planner</div>
                <div className="text-[10px] font-semibold text-[#0f4833] flex items-center gap-1 mt-0.5">
                  <span>Assigned Section:</span>
                  <strong className="font-mono">{activeSection?.id || 'SC-KZP-01'}</strong>
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
            </button>

            {/* Dropdown */}
            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden z-50 animate-in fade-in duration-150">
                <div className="p-3 bg-slate-50 border-b border-slate-100">
                  <div className="text-xs font-bold text-slate-900">K. Srinivas, SSE (P-Way)</div>
                  <div className="text-[11px] text-slate-600 font-medium">Divisional Block Planning Officer</div>
                  <div className="text-[10px] font-mono text-emerald-900 mt-1 bg-emerald-100 px-1.5 py-0.5 rounded inline-block font-semibold">
                    Desk: SC-KZP-01
                  </div>
                </div>

                <div className="p-1 text-xs">
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      if (onNavigate) onNavigate('admin');
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-100 flex items-center justify-between cursor-pointer"
                  >
                    <span>Switch to Admin Command Desk</span>
                    <Shield className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      if (onNavigate) onNavigate('home');
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-100 flex items-center justify-between cursor-pointer"
                  >
                    <span>RailBlock Portal</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                </div>

                <div className="p-1 border-t border-slate-100">
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      if (onNavigate) onNavigate('login');
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg text-rose-600 hover:bg-rose-50 font-semibold flex items-center gap-2 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
}
