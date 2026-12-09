import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Bell,
  ChevronDown,
  Menu,
  Shield,
  Clock,
  Radio,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Flame,
  UserCheck,
  LogOut,
  RefreshCw,
  MapPin,
  SlidersHorizontal,
  Train
} from 'lucide-react';

export default function AdminTopNav({
  activeTab,
  setActiveTab,
  sidebarOpen,
  setSidebarOpen,
  searchTerm,
  setSearchTerm,
  onNavigate,
  onOpenAlertsDrawer,
  unreadAlertCount = 3,
  onOpenNotificationModal
}) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showSectionSelector, setShowSectionSelector] = useState(false);
  const [selectedCorridor, setSelectedCorridor] = useState('SCR / Secunderabad Division (SC-KZP Corridor)');
  const [currentTime, setCurrentTime] = useState('10 Sep 2026, 07:18:50 IST');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const notifRef = useRef(null);
  const profileRef = useRef(null);
  const corridorRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const datePart = '10 Sep 2026';
      const timePart = now.toTimeString().split(' ')[0];
      setCurrentTime(`${datePart}, ${timePart} IST`);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Close dropdowns on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
      if (corridorRef.current && !corridorRef.current.contains(event.target)) {
        setShowSectionSelector(false);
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

  const getBreadcrumbLabel = () => {
    switch (activeTab) {
      case 'block-requests': return 'Pending Block Requests';
      case 'sections': return 'Railway Sections';
      case 'trains': return 'Train Movement';
      case 'tracks': return 'Track Status';
      case 'maintenance': return 'Maintenance Requests';
      case 'planners': return 'Planners Management';
      case 'departments': return 'Department Coordination';
      case 'conflicts': return 'Critical Conflicts';
      case 'activity': return 'Operations Activity';
      case 'system-status': return 'System Status';
      case 'analytics': return 'Analytics & Reports';
      case 'profile': return 'Admin Profile';
      default: return 'Operations Command Center';
    }
  };

  const corridors = [
    'SCR / Secunderabad Division (SC-KZP Corridor)',
    'SCR / Hyderabad Division (HYD-SC Corridor)',
    'SCR / Vijayawada Division (KZP-BZA Corridor)',
    'SCR / Guntakal Division (GTL-WADI Corridor)'
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#ffffff] border-b border-slate-200/90 shadow-2xs">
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
              <span className="text-slate-800 font-bold truncate">{getBreadcrumbLabel()}</span>
            </div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm sm:text-base font-black text-[#0b2545] tracking-tight leading-none truncate">
                ADMIN CONTROL CENTER
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-extrabold bg-emerald-100/80 text-emerald-900 border border-emerald-300">
                <Radio className="w-2.5 h-2.5 text-emerald-600 animate-pulse" />
                LIVE
              </span>
            </div>
          </div>
        </div>

        {/* Center: Current Railway Network / Section Context */}
        <div className="hidden xl:flex items-center relative" ref={corridorRef}>
          <button
            onClick={() => setShowSectionSelector(!showSectionSelector)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200/70 border border-slate-300/80 text-slate-800 text-xs font-bold transition-all cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5 text-[#0f4833]" />
            <span className="truncate max-w-[280px]">{selectedCorridor}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
          </button>

          {showSectionSelector && (
            <div className="absolute top-full left-0 mt-1 w-96 bg-white rounded-xl shadow-xl border border-slate-200 z-50 p-2 animate-in fade-in duration-150">
              <div className="text-[10px] font-black text-slate-400 uppercase px-2 py-1">
                Select Network Section
              </div>
              {corridors.map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setSelectedCorridor(c);
                    setShowSectionSelector(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between transition-colors ${
                    selectedCorridor === c
                      ? 'bg-emerald-50 text-[#0f4833] font-bold border border-emerald-200'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Train className="w-3.5 h-3.5 text-slate-500" />
                    <span>{c}</span>
                  </div>
                  {selectedCorridor === c && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Search, Notifications, Admin Profile */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          
          {/* Search Box */}
          <div className="relative hidden md:block w-44 lg:w-64">
            <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-slate-400">
              <Search className="w-3.5 h-3.5" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search request #, section, track..."
              className="w-full pl-8 pr-3 py-1.5 bg-slate-50 hover:bg-slate-100/80 focus:bg-white text-xs text-slate-900 placeholder-slate-400 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0f4833] focus:border-transparent transition-all"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-xs text-slate-400 hover:text-slate-600"
              >
                ×
              </button>
            )}
          </div>

          {/* Live Clock Pill */}
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-mono font-semibold">
            <Clock className="w-3 h-3 text-[#0f4833]" />
            <span>{currentTime}</span>
          </div>

          {/* Refresh Button */}
          <button
            onClick={handleManualRefresh}
            title="Refresh Operations Feed"
            className="p-2 text-slate-600 hover:text-[#0f4833] hover:bg-slate-100 rounded-lg transition-colors border border-slate-200 cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-[#0f4833]' : ''}`} />
          </button>

          {/* Notification Bell with Unread Badge */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 text-slate-700 hover:text-[#0f4833] hover:bg-slate-100 rounded-lg transition-colors border border-slate-200 cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadAlertCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-600 text-white text-[10px] font-extrabold flex items-center justify-center ring-2 ring-white animate-pulse">
                  {unreadAlertCount}
                </span>
              )}
            </button>

            {/* Notification Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="p-3.5 bg-[#0b2545] text-white flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4 text-amber-400" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Operations Notifications ({unreadAlertCount} Pending)
                    </span>
                  </div>
                  <span className="text-[10px] text-emerald-300 font-mono">Live</span>
                </div>

                <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 text-xs">
                  <div className="p-3 hover:bg-amber-50/60 transition-colors flex gap-2.5 items-start">
                    <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0 mt-1" />
                    <div className="space-y-0.5 flex-1">
                      <div className="font-bold text-slate-900 flex items-center justify-between">
                        <span>New Block Request #BR-1024</span>
                        <span className="text-[10px] text-slate-400">3 min ago</span>
                      </div>
                      <p className="text-[11px] text-slate-600">
                        Planner SC-KZP-01 submitted block request for Track T3 (Track + OHE).
                      </p>
                    </div>
                  </div>

                  <div className="p-3 hover:bg-rose-50/60 transition-colors flex gap-2.5 items-start">
                    <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0 mt-1" />
                    <div className="space-y-0.5 flex-1">
                      <div className="font-bold text-slate-900 flex items-center justify-between">
                        <span>Critical Electrical Fault</span>
                        <span className="text-[10px] text-slate-400">8 min ago</span>
                      </div>
                      <p className="text-[11px] text-slate-600">
                        Track 4 OHE catenary drop reported near Cherlapalli yard.
                      </p>
                    </div>
                  </div>

                  <div className="p-3 hover:bg-emerald-50/60 transition-colors flex gap-2.5 items-start">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 mt-1" />
                    <div className="space-y-0.5 flex-1">
                      <div className="font-bold text-slate-900 flex items-center justify-between">
                        <span>Department Acknowledgment</span>
                        <span className="text-[10px] text-slate-400">18 min ago</span>
                      </div>
                      <p className="text-[11px] text-slate-600">
                        Signal & Telecom acknowledged work permit for Point 12B.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
                  <button
                    onClick={() => {
                      setShowNotifications(false);
                      if (setActiveTab) setActiveTab('block-requests');
                    }}
                    className="text-xs font-bold text-[#0f4833] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Open Block Requests</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                  <span className="text-[10px] text-slate-400">Auto-synced</span>
                </div>
              </div>
            )}
          </div>

          {/* Admin Profile Dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 p-1 sm:px-2.5 sm:py-1 rounded-lg border border-slate-200 hover:bg-slate-50 transition-all cursor-pointer"
            >
              <div className="relative">
                <div className="w-8 h-8 rounded-lg bg-[#0b2545] text-white font-black text-xs flex items-center justify-center shadow-xs">
                  AD
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white" />
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-xs font-black text-slate-900 leading-none">ADMIN</div>
                <div className="text-[10px] font-semibold text-[#0f4833] flex items-center gap-1 mt-0.5">
                  <Shield className="w-2.5 h-2.5" />
                  <span>Operations Control</span>
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
            </button>

            {/* Profile Menu Dropdown */}
            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden z-50 animate-in fade-in duration-150">
                <div className="p-3 bg-slate-50 border-b border-slate-100">
                  <div className="text-xs font-bold text-slate-900">Chief Controller / Admin</div>
                  <div className="text-[11px] text-slate-600 font-medium">Operations Control Desk</div>
                  <div className="text-[10px] font-mono text-emerald-800 mt-1 bg-emerald-100/70 px-1.5 py-0.5 rounded inline-block font-semibold">
                    admin.ops@railblock.railnet.gov.in
                  </div>
                </div>

                <div className="p-1 text-xs">
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      if (setActiveTab) setActiveTab('profile');
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-100 flex items-center justify-between cursor-pointer"
                  >
                    <span>Admin Profile Details</span>
                    <Shield className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      if (onNavigate) onNavigate('planner');
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-100 flex items-center justify-between cursor-pointer"
                  >
                    <span>Switch to Planner View</span>
                    <UserCheck className="w-3.5 h-3.5 text-slate-400" />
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
