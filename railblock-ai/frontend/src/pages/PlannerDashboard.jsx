import Sih99Dashboard from '../components/Sih99Dashboard';
import React, { useState } from 'react';
import PlannerSidebar from '../components/planner/PlannerSidebar';
import PlannerTopBar from '../components/planner/PlannerTopBar';
import PlannerSectionOverview from '../components/planner/PlannerSectionOverview';
import PlannerTrainMovement from '../components/planner/PlannerTrainMovement';
import PlannerTrackStatus from '../components/planner/PlannerTrackStatus';
import PlannerSectionDiagram from '../components/planner/PlannerSectionDiagram';
import PlannerMaintenanceIssues from '../components/planner/PlannerMaintenanceIssues';
import PlannerAiReportWorkflow from '../components/planner/PlannerAiReportWorkflow';
import PlannerConflictMonitor from '../components/planner/PlannerConflictMonitor';
import PlannerWhatIfSimulation from '../components/planner/PlannerWhatIfSimulation';
import PlannerAdminApprovalTracker from '../components/planner/PlannerAdminApprovalTracker';
import PlannerMaintenanceHistory from '../components/planner/PlannerMaintenanceHistory';
import PlannerAnalyticsTab from '../components/planner/PlannerAnalyticsTab';
import PlannerNotificationsDrawer from '../components/planner/PlannerNotificationsDrawer';

import {
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Radio,
  CheckCircle2,
  Calendar,
  Send,
  Wrench,
  AlertTriangle,
  FileCheck2,
  Train,
  SlidersHorizontal,
  Clock,
  Building2,
  MapPin
} from 'lucide-react';

export default function PlannerDashboard({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  // Active Section State (SC-KZP-01 is primary assigned jurisdiction)
  const activeSection = {
    id: 'SC-KZP-01',
    name: 'SECUNDERABAD → KAZIPET',
    kmRange: 'KM 0.0 - 132.8',
    details: 'South Central Railway • Main Grand Trunk Corridor',
    trainsToday: 24,
    stationsCount: 8,
    tracksCount: 4,
    maintenanceIssuesCount: 3
  };

  // Block Proposals Submitted to Admin State
  const [proposals, setProposals] = useState([
    {
      id: 'BR-1024',
      section: 'SECUNDERABAD → KAZIPET (SC-KZP-01)',
      track: 'T3',
      maintenanceType: 'Track Inspection + OHE Maintenance',
      window: '15:20 – 16:30',
      duration: '70 Minutes',
      status: 'Awaiting Admin Review',
      submittedAt: '08:42 Today',
      adminFeedback: null,
      notifiedDepartments: null
    },
    {
      id: 'BR-1019',
      section: 'SECUNDERABAD → KAZIPET (SC-KZP-01)',
      track: 'T1',
      maintenanceType: 'Axle Counter Head Replacement',
      window: '13:00 – 14:00',
      duration: '60 Minutes',
      status: 'Approved & Departments Notified',
      submittedAt: '07:15 Today',
      adminFeedback: 'Block approved and finalized for 13:00 window.',
      notifiedDepartments: ['Track / Engineering', 'Signal & Telecom', 'Operating']
    },
    {
      id: 'BR-1015',
      section: 'SECUNDERABAD → KAZIPET (SC-KZP-01)',
      track: 'T4',
      maintenanceType: 'OHE Catenary Wire Dropper Check',
      window: '11:00 – 12:30',
      duration: '90 Minutes',
      status: 'Changes Requested by Admin',
      submittedAt: 'Yesterday 17:30',
      adminFeedback: 'Maintenance window overlaps with scheduled express movement. Please generate alternative schedule via AI.',
      notifiedDepartments: null
    }
  ]);

  const [selectedIssueForAi, setSelectedIssueForAi] = useState(null);

  // Tab Navigation Handling
  const handleTabSelect = (tabId) => {
    setActiveTab(tabId);
    if (tabId === 'trains') {
      const el = document.getElementById('section-trains');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tabId === 'section') {
      const el = document.getElementById('section-diagram');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tabId === 'tracks') {
      const el = document.getElementById('section-tracks');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tabId === 'maintenance' || tabId === 'reports') {
      const el = document.getElementById('section-maintenance');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tabId === 'conflicts') {
      const el = document.getElementById('section-conflicts');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tabId === 'ai-schedule') {
      const el = document.getElementById('section-ai-workflow');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tabId === 'simulation') {
      const el = document.getElementById('section-simulation');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tabId === 'block-requests' || tabId === 'request-status') {
      const el = document.getElementById('section-admin-status');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tabId === 'history') {
      const el = document.getElementById('section-history');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePrepareAiReportFromIssue = (issue) => {
    setSelectedIssueForAi(issue);
    setActiveTab('ai-schedule');
    const el = document.getElementById('section-ai-workflow');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmitProposalToAdmin = (newProposal) => {
    setProposals(prev => [newProposal, ...prev]);
  };

  const handleSendBackToAi = (item) => {
    setActiveTab('ai-schedule');
    const el = document.getElementById('section-ai-workflow');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#f8faf9] text-slate-900 font-sans flex antialiased selection:bg-[#0f4833] selection:text-white">
      
      {/* 1. Planner Left Sidebar */}
      <PlannerSidebar
        activeTab={activeTab}
        setActiveTab={handleTabSelect}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        onNavigate={onNavigate}
        activeSectionId={activeSection.id}
        pendingCount={proposals.filter(p => p.status.includes('Awaiting')).length}
      />

      {/* 2. Main Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        
        {/* Top Navigation */}
        <PlannerTopBar
          activeTab={activeTab}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          activeSection={activeSection}
          onOpenNotifications={() => setIsNotificationsOpen(true)}
          unreadCount={2}
          onNavigate={onNavigate}
        />

        {/* Dashboard Content Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1720px] w-full mx-auto space-y-6">
          <Sih99Dashboard />
          
          {/* HIERARCHY 1: SECTION OVERVIEW — FIRST PRIORITY (Section 5) */}
          <PlannerSectionOverview activeSection={activeSection} />

          {/* TAB: DASHBOARD (MAIN OPERATIONAL COMMAND VIEW) */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              
              {/* HIERARCHY 2: TRAIN MOVEMENT (Section 6 & 7) */}
              <div id="section-trains">
                <PlannerTrainMovement />
              </div>

              {/* HIERARCHY 3 & 4: TRACK STATUS + SECTION OPERATIONAL DIAGRAM (Section 8 & 9) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Track Status Cards (7 Cols) */}
                <div id="section-tracks" className="lg:col-span-7">
                  <PlannerTrackStatus />
                </div>

                {/* Railway Section Operational Diagram (5 Cols) */}
                <div id="section-diagram" className="lg:col-span-5">
                  <PlannerSectionDiagram activeSection={activeSection} />
                </div>

              </div>

              {/* HIERARCHY 5: MAINTENANCE ISSUES (Section 10) */}
              <div id="section-maintenance">
                <PlannerMaintenanceIssues
                  onPrepareAiReport={handlePrepareAiReportFromIssue}
                />
              </div>

              {/* HIERARCHY 6: AI SCHEDULING WORKFLOW (Sections 11 - 16 & 21) */}
              <div id="section-ai-workflow">
                <PlannerAiReportWorkflow
                  activeSection={activeSection}
                  initialIssue={selectedIssueForAi}
                  onSubmitToAdmin={handleSubmitProposalToAdmin}
                />
              </div>

              {/* HIERARCHY 7: OPERATIONAL CONFLICTS MONITOR (Section 17 & 25) */}
              <div id="section-conflicts">
                <PlannerConflictMonitor
                  onResolveWithAi={() => {
                    const el = document.getElementById('section-ai-workflow');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                />
              </div>

              {/* HIERARCHY 8: WHAT-IF SIMULATION (Section 18) */}
              <div id="section-simulation">
                <PlannerWhatIfSimulation />
              </div>

              {/* HIERARCHY 9: ADMIN APPROVAL STATUS TRACKER (Sections 21, 22, 23, 24) */}
              <div id="section-admin-status">
                <PlannerAdminApprovalTracker
                  proposals={proposals}
                  onSendBackToAi={handleSendBackToAi}
                />
              </div>

              {/* HIERARCHY 10: MAINTENANCE HISTORY (Section 26) */}
              <div id="section-history">
                <PlannerMaintenanceHistory />
              </div>

            </div>
          )}

          {/* TAB: TRAIN MOVEMENT */}
          {activeTab === 'trains' && (
            <div className="space-y-6">
              <PlannerTrainMovement />
            </div>
          )}

          {/* TAB: RAILWAY SECTION */}
          {activeTab === 'section' && (
            <div className="space-y-6">
              <PlannerSectionDiagram activeSection={activeSection} />
            </div>
          )}

          {/* TAB: TRACKS */}
          {activeTab === 'tracks' && (
            <div className="space-y-6">
              <PlannerTrackStatus />
            </div>
          )}

          {/* TAB: MAINTENANCE ISSUES & REPORTS */}
          {(activeTab === 'maintenance' || activeTab === 'reports') && (
            <div className="space-y-6">
              <PlannerMaintenanceIssues
                onPrepareAiReport={handlePrepareAiReportFromIssue}
              />
            </div>
          )}

          {/* TAB: AI SCHEDULING ENGINE */}
          {activeTab === 'ai-schedule' && (
            <div className="space-y-6">
              <PlannerAiReportWorkflow
                activeSection={activeSection}
                initialIssue={selectedIssueForAi}
                onSubmitToAdmin={handleSubmitProposalToAdmin}
              />
            </div>
          )}

          {/* TAB: CONFLICTS */}
          {activeTab === 'conflicts' && (
            <div className="space-y-6">
              <PlannerConflictMonitor
                onResolveWithAi={() => {
                  setActiveTab('ai-schedule');
                }}
              />
            </div>
          )}

          {/* TAB: WHAT-IF SIMULATION */}
          {activeTab === 'simulation' && (
            <div className="space-y-6">
              <PlannerWhatIfSimulation />
            </div>
          )}

          {/* TAB: BLOCK PROPOSALS & APPROVAL STATUS */}
          {(activeTab === 'block-requests' || activeTab === 'request-status') && (
            <div className="space-y-6">
              <PlannerAdminApprovalTracker
                proposals={proposals}
                onSendBackToAi={handleSendBackToAi}
              />
            </div>
          )}

          {/* TAB: MAINTENANCE HISTORY */}
          {activeTab === 'history' && (
            <div className="space-y-6">
              <PlannerMaintenanceHistory />
            </div>
          )}

          {/* TAB: ANALYTICS (SECONDARY) */}
          {activeTab === 'analytics' && (
            <PlannerAnalyticsTab />
          )}

          {/* TAB: PROFILE */}
          {activeTab === 'profile' && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm max-w-2xl space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
                <div className="w-12 h-12 rounded-xl bg-[#0f4833] text-white font-black text-base flex items-center justify-center shadow-sm">
                  PL
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900">K. Srinivas, SSE (P-Way)</h3>
                  <div className="text-xs text-slate-500 font-medium">Divisional Block Planning Officer • South Central Railway</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Assigned Section Jurisdiction</span>
                  <strong className="text-[#0f4833] font-mono text-sm">SC-KZP-01 (Secunderabad – Kazipet)</strong>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Operating Role</span>
                  <strong className="text-slate-900 font-bold">Observe → Report → Review → Submit to Admin</strong>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Divisional Desk</span>
                  <strong className="text-slate-900">Secunderabad Division HQ</strong>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">System Mandate</span>
                  <strong className="text-slate-900">AI Schedules. Planners Review. Admins Approve.</strong>
                </div>
              </div>
            </div>
          )}

          {/* Footer Philosophy & Governance Banner (Section 33) */}
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#071a12] via-[#0f4833] to-[#0b2545] text-white border border-[#1e5841] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-300 border border-amber-400/40 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <div className="text-sm sm:text-base font-extrabold tracking-tight text-white flex items-center gap-2">
                  <span>RailBlock AI Operating Principle</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-700 font-bold">
                    SIH 26027
                  </span>
                </div>
                <p className="text-xs text-emerald-100/90 mt-0.5">
                  <span className="font-bold text-amber-300 italic">“AI Schedules. Planners Review. Admins Approve. Departments Execute.”</span> — Human supervision across all Indian Railways movements.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => onNavigate && onNavigate('admin')}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold border border-white/20 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <span>Switch to Admin Command Desk</span>
              </button>

              <button
                onClick={() => onNavigate && onNavigate('home')}
                className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl text-xs font-black transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
              >
                <span>Back to Home</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </main>
      </div>

      {/* Notifications Drawer */}
      <PlannerNotificationsDrawer
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        onNotificationAction={(n) => {
          setIsNotificationsOpen(false);
          if (n.type === 'critical' || n.type === 'warning') {
            const el = document.getElementById('section-conflicts');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          } else if (n.type === 'ai') {
            const el = document.getElementById('section-ai-workflow');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }
        }}
      />

    </div>
  );
}
