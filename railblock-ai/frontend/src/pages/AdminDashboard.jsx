import React, { useState } from 'react';
import AdminSidebar from '../components/admin/AdminSidebar';
import AdminTopNav from '../components/admin/AdminTopNav';
import PendingBlockRequests from '../components/admin/PendingBlockRequests';
import CriticalOperationalIssues from '../components/admin/CriticalOperationalIssues';
import RailwaySectionsModule from '../components/admin/RailwaySectionsModule';
import TrainMovementModule from '../components/admin/TrainMovementModule';
import TrackStatusModule from '../components/admin/TrackStatusModule';
import PlannerManagementModule from '../components/admin/PlannerManagementModule';
import DepartmentManagementModule from '../components/admin/DepartmentManagementModule';
import AdminActivityTimeline from '../components/admin/AdminActivityTimeline';
import SecondaryAnalyticsTab from '../components/admin/SecondaryAnalyticsTab';

import BlockRequestReviewModal from '../components/admin/BlockRequestReviewModal';
import DepartmentNotificationModal from '../components/admin/DepartmentNotificationModal';
import SectionDetailModal from '../components/admin/SectionDetailModal';
import TrackDetailModal from '../components/admin/TrackDetailModal';

import {
  Radio,
  Clock,
  Sparkles,
  ShieldCheck,
  Building2,
  Users,
  CheckCircle2,
  Train,
  AlertTriangle,
  FileText,
  SlidersHorizontal,
  ArrowRight,
  Layers,
  Send,
  Wrench,
  Zap,
  Activity,
  User,
  LogOut,
  MapPin
} from 'lucide-react';

export default function AdminDashboard({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Primary Block Requests State
  const [blockRequests, setBlockRequests] = useState([
    {
      id: 'BR-1024',
      planner: 'SC-KZP-01',
      plannerName: 'K. Srinivas, SSE (P-Way)',
      section: 'SECUNDERABAD → KAZIPET',
      sectionCode: 'SC-KZP-01',
      track: 'T3',
      maintenanceType: 'Track Inspection + OHE Maintenance',
      departments: ['Track / Engineering', 'OHE / Traction'],
      requestedTime: '14:20 – 15:30',
      durationMinutes: 70,
      affectedTrains: 2,
      conflicts: 1, // Has conflict with Telangana Exp @ 14:45
      aiRecommendedTime: '15:20 – 16:30',
      priority: 'HIGH',
      status: 'Awaiting Admin Review',
      affectedTrainsList: [
        {
          trainNo: '12723',
          trainName: 'Telangana Express',
          route: 'Hyderabad → New Delhi',
          track: 'T3',
          time: '14:45',
          status: 'Potential conflict',
          isConflict: true
        },
        {
          trainNo: '17015',
          trainName: 'Visakha Express',
          route: 'Secunderabad → Vijayawada',
          track: 'T3',
          time: '15:05',
          status: 'No conflict',
          isConflict: false
        }
      ]
    },
    {
      id: 'BR-1025',
      planner: 'HYD-SC-01',
      plannerName: 'M. Anitha, AXEN',
      section: 'HYDERABAD → SECUNDERABAD',
      sectionCode: 'HYD-SC-01',
      track: 'T2',
      maintenanceType: 'Point Machine 12B Overhaul + S&T Testing',
      departments: ['Signal & Telecom'],
      requestedTime: '11:00 – 12:45',
      durationMinutes: 105,
      affectedTrains: 3,
      conflicts: 1,
      aiRecommendedTime: '12:15 – 14:00',
      priority: 'CRITICAL',
      status: 'Awaiting Admin Review',
      affectedTrainsList: [
        {
          trainNo: '12760',
          trainName: 'Charminar Express',
          route: 'Hyderabad → Chennai Central',
          track: 'T2',
          time: '11:30',
          status: 'Potential conflict',
          isConflict: true
        },
        {
          trainNo: '17032',
          trainName: 'Mumbai Express',
          route: 'Hyderabad → Mumbai CSMT',
          track: 'T2',
          time: '12:10',
          status: 'No conflict',
          isConflict: false
        }
      ]
    },
    {
      id: 'BR-1026',
      planner: 'KZP-BZA-01',
      plannerName: 'V. Suresh, ADEE/TRD',
      section: 'KAZIPET → VIJAYAWADA',
      sectionCode: 'KZP-BZA-01',
      track: 'T1',
      maintenanceType: 'Deep Ballast Cleaning (BCM Machine #91)',
      departments: ['Track / Engineering'],
      requestedTime: '01:30 – 04:30',
      durationMinutes: 180,
      affectedTrains: 1,
      conflicts: 0,
      aiRecommendedTime: '01:30 – 04:30',
      priority: 'MEDIUM',
      status: 'Awaiting Admin Review',
      affectedTrainsList: [
        {
          trainNo: '12806',
          trainName: 'Janmabhoomi Express',
          route: 'Secunderabad → Visakhapatnam',
          track: 'T1',
          time: '05:15',
          status: 'Clear (Post-window pass)',
          isConflict: false
        }
      ]
    },
    {
      id: 'BR-1027',
      planner: 'SC-KZP-02',
      plannerName: 'S. Venkat Rao, SSE',
      section: 'SECUNDERABAD → KAZIPET',
      sectionCode: 'SC-KZP-01',
      track: 'T4',
      maintenanceType: 'Emergency OHE Catenary Wire Restoration',
      departments: ['OHE / Traction', 'Track / Engineering'],
      requestedTime: '16:00 – 18:30',
      durationMinutes: 150,
      affectedTrains: 4,
      conflicts: 1,
      aiRecommendedTime: '16:30 – 19:00',
      priority: 'CRITICAL',
      status: 'Awaiting Admin Review',
      affectedTrainsList: [
        {
          trainNo: '12728',
          trainName: 'Godavari Express',
          route: 'Hyderabad → Visakhapatnam',
          track: 'T4',
          time: '17:15',
          status: 'Potential conflict',
          isConflict: true
        }
      ]
    },
    {
      id: 'BR-1028',
      planner: 'SC-VJA-02',
      plannerName: 'T. Ramanathan, SSE',
      section: 'VIJAYAWADA → RAJAHMUNDRY',
      sectionCode: 'BZA-RJY-01',
      track: 'T2',
      maintenanceType: 'Bridge Girder Ultrasonic Weld Inspection',
      departments: ['Track / Engineering'],
      requestedTime: '10:00 – 11:30',
      durationMinutes: 90,
      affectedTrains: 2,
      conflicts: 0,
      aiRecommendedTime: '10:00 – 11:30',
      priority: 'HIGH',
      status: 'Awaiting Admin Review',
      affectedTrainsList: []
    },
    {
      id: 'BR-1029',
      planner: 'SC-KZP-01',
      plannerName: 'K. Srinivas, SSE',
      section: 'SECUNDERABAD → KAZIPET',
      sectionCode: 'SC-KZP-01',
      track: 'T1',
      maintenanceType: 'Axle Counter Head Replacement at KM 14.8',
      departments: ['Signal & Telecom'],
      requestedTime: '13:00 – 14:00',
      durationMinutes: 60,
      affectedTrains: 1,
      conflicts: 0,
      aiRecommendedTime: '13:00 – 14:00',
      priority: 'MEDIUM',
      status: 'Awaiting Admin Review',
      affectedTrainsList: []
    },
    {
      id: 'BR-1030',
      planner: 'HYD-SC-01',
      plannerName: 'M. Anitha, AXEN',
      section: 'HYDERABAD → SECUNDERABAD',
      sectionCode: 'HYD-SC-01',
      track: 'T3',
      maintenanceType: 'Station Yard Turnout Point Lubrication',
      departments: ['Track / Engineering'],
      requestedTime: '09:00 – 10:15',
      durationMinutes: 75,
      affectedTrains: 0,
      conflicts: 0,
      aiRecommendedTime: '09:00 – 10:15',
      priority: 'LOW',
      status: 'Awaiting Admin Review',
      affectedTrainsList: []
    }
  ]);

  // Activity Log State
  const [activities, setActivities] = useState([
    {
      id: 'ACT-01',
      time: '08:54',
      title: 'Notifications sent to Track / OHE / Signal departments',
      desc: 'Official maintenance work permits and traction isolation orders dispatched by Admin for Block #BR-1024.',
      type: 'notification',
      badge: 'Admin Action'
    },
    {
      id: 'ACT-02',
      time: '08:53',
      title: 'Block Request #BR-1024 approved',
      desc: 'Admin approved modified schedule (15:20 – 16:30) for Track T3 in Section SC-KZP-01.',
      type: 'approval',
      badge: 'Approved'
    },
    {
      id: 'ACT-03',
      time: '08:51',
      title: 'Admin modified maintenance window',
      desc: 'Shifted requested time from 14:20–15:30 to 15:20–16:30 to eliminate express train overlap.',
      type: 'modification',
      badge: 'Schedule Shift'
    },
    {
      id: 'ACT-04',
      time: '08:47',
      title: 'Conflict detected with Train 12723 (Telangana Exp)',
      desc: 'Headway collision detected on Track T3 between 14:45 express path and requested maintenance.',
      type: 'conflict',
      badge: 'Automated Check'
    },
    {
      id: 'ACT-05',
      time: '08:42',
      title: 'Planner SC-KZP-01 submitted Block Request BR-1024',
      desc: 'New block proposal for Track T3 track inspection and OHE catenary maintenance.',
      type: 'submission',
      badge: 'Planner Proposal'
    }
  ]);

  // Modal States
  const [reviewModalRequest, setReviewModalRequest] = useState(null);
  const [notificationModalData, setNotificationModalData] = useState(null);

  const pendingRequestsCount = blockRequests.filter(r => r.status === 'Awaiting Admin Review').length;

  // Handlers for Request Review & Approvals
  const handleOpenReview = (request) => {
    setReviewModalRequest(request);
  };

  const handleApproveFromReview = (modifiedRequest) => {
    // 1. Update Block Request status
    setBlockRequests(prev =>
      prev.map(r =>
        r.id === modifiedRequest.id
          ? {
              ...r,
              status: 'Approved & Pending Notification',
              approvedWindow: modifiedRequest.approvedWindow,
              conflicts: 0
            }
          : r
      )
    );

    // 2. Add to Activity Log
    const newLogTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const approvalLog = {
      id: `ACT-${Date.now()}`,
      time: newLogTime,
      title: `Block Request #${modifiedRequest.id} approved by Admin`,
      desc: `Admin approved maintenance window (${modifiedRequest.approvedWindow}) on Track ${modifiedRequest.track} in Section ${modifiedRequest.section}.`,
      type: 'approval',
      badge: 'Admin Approved'
    };
    setActivities(prev => [approvalLog, ...prev]);

    // 3. Close Review Modal & Open Department Notification Modal immediately
    setReviewModalRequest(null);
    setNotificationModalData(modifiedRequest);
  };

  const handleRequestChanges = (req, reason) => {
    setBlockRequests(prev =>
      prev.map(r =>
        r.id === req.id
          ? { ...r, status: 'In Revision (Changes Requested)', revisionReason: reason }
          : r
      )
    );

    const newLogTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const changeLog = {
      id: `ACT-${Date.now()}`,
      time: newLogTime,
      title: `Admin requested changes on Request #${req.id}`,
      desc: `Sent back to Planner ${req.planner}. Reason: "${reason}"`,
      type: 'modification',
      badge: 'Change Requested'
    };
    setActivities(prev => [changeLog, ...prev]);

    setReviewModalRequest(null);
    alert(`Change request sent to Planner ${req.planner}.`);
  };

  const handleRejectRequest = (req, reason) => {
    setBlockRequests(prev =>
      prev.map(r =>
        r.id === req.id
          ? { ...r, status: 'Rejected', rejectionReason: reason }
          : r
      )
    );

    const newLogTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const rejectLog = {
      id: `ACT-${Date.now()}`,
      time: newLogTime,
      title: `Admin rejected Request #${req.id}`,
      desc: `Rejection notice logged. Reason: "${reason}"`,
      type: 'conflict',
      badge: 'Rejected'
    };
    setActivities(prev => [rejectLog, ...prev]);

    setReviewModalRequest(null);
    alert(`Block request #${req.id} rejected.`);
  };

  const handleNotificationSent = (notifInfo) => {
    setBlockRequests(prev =>
      prev.map(r =>
        r.id === notifInfo.blockId
          ? { ...r, status: 'Approved & Departments Notified' }
          : r
      )
    );

    const depts = [];
    if (notifInfo.recipients.track) depts.push('Track');
    if (notifInfo.recipients.ohe) depts.push('OHE');
    if (notifInfo.recipients.signal) depts.push('Signal');
    if (notifInfo.recipients.operating) depts.push('Operating');

    const newLog = {
      id: `ACT-${Date.now()}`,
      time: notifInfo.timestamp,
      title: `Notifications sent to ${depts.join(' / ')} departments`,
      desc: `Work permits dispatched for Block #${notifInfo.blockId} (Track ${notifInfo.track}, ${notifInfo.window}).`,
      type: 'notification',
      badge: 'Dispatched'
    };
    setActivities(prev => [newLog, ...prev]);
  };

  const handleCreateBlockForIssue = (issue) => {
    const newReq = {
      id: `BR-${Date.now().toString().slice(-4)}`,
      planner: 'ADMIN-EMERGENCY',
      plannerName: 'Chief Controller (Admin)',
      section: issue.sectionName || 'SECUNDERABAD → KAZIPET',
      sectionCode: issue.section,
      track: issue.track,
      maintenanceType: issue.title,
      departments: [issue.responsible],
      requestedTime: '16:00 – 17:30',
      durationMinutes: 90,
      affectedTrains: 1,
      conflicts: 0,
      aiRecommendedTime: '16:00 – 17:30',
      priority: 'CRITICAL',
      status: 'Awaiting Admin Review',
      affectedTrainsList: []
    };
    setBlockRequests(prev => [newReq, ...prev]);
    setReviewModalRequest(newReq);
  };

  return (
    <div className="min-h-screen bg-[#f8faf9] text-slate-900 font-sans flex antialiased selection:bg-[#0f4833] selection:text-white">
      
      {/* 1. Sidebar Navigation */}
      <AdminSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        onNavigate={onNavigate}
        pendingCount={pendingRequestsCount}
        criticalCount={3}
      />

      {/* 2. Main Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        
        {/* Top Navigation */}
        <AdminTopNav
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onNavigate={onNavigate}
          unreadAlertCount={pendingRequestsCount}
          onOpenNotificationModal={setNotificationModalData}
        />

        {/* Dashboard Content Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1720px] w-full mx-auto space-y-6">
          
          {/* 3. HERO / CONTROL AREA */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
            
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <h2 className="text-xl sm:text-2xl font-black text-[#0b2545] tracking-tight uppercase">
                    RAILWAY OPERATIONS CONTROL CENTER
                  </h2>
                  <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-black bg-[#0f4833] text-white shadow-2xs">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
                    ZONAL ADMIN
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-3xl">
                  Monitor maintenance requests, railway sections, train movement and operational activity.
                </p>
              </div>

              {/* Operational Status Strip (Item 4: indicators, NOT analytics cards) */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 shrink-0">
                
                {/* Network Status */}
                <div className="px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-950 text-xs font-black flex items-center gap-2 shadow-2xs">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>NETWORK STATUS: Operational</span>
                </div>

                {/* Active Sections */}
                <div className="px-3 py-2 rounded-xl bg-slate-100 border border-slate-300 text-slate-800 text-xs font-black flex items-center gap-1.5 shadow-2xs">
                  <span className="text-[10px] uppercase font-bold text-slate-500">ACTIVE SECTIONS:</span>
                  <span className="font-mono text-sm text-[#0b2545]">12</span>
                </div>

                {/* Pending Requests */}
                <div className="px-3 py-2 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-xs font-black flex items-center gap-1.5 shadow-2xs">
                  <span className="text-[10px] uppercase font-bold text-amber-700">PENDING REQUESTS:</span>
                  <span className="font-mono text-sm text-amber-900">{String(pendingRequestsCount).padStart(2, '0')}</span>
                </div>

                {/* Critical Issues */}
                <div className="px-3 py-2 rounded-xl bg-rose-50 border border-rose-300 text-rose-950 text-xs font-black flex items-center gap-1.5 shadow-2xs">
                  <span className="text-[10px] uppercase font-bold text-rose-700">CRITICAL ISSUES:</span>
                  <span className="font-mono text-sm text-rose-900">03</span>
                </div>

              </div>
            </div>

            {/* Workflow Breadcrumb Strip (Item 22) */}
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1 font-bold text-slate-400 uppercase text-[10px]">
                <span>Admin Operations Workflow:</span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold text-slate-700">
                <span className="px-2 py-0.5 rounded bg-slate-200 text-slate-800">PLANNER REQUEST</span>
                <span className="text-slate-400">→</span>
                <span className="px-2 py-0.5 rounded bg-slate-200 text-slate-800">ADMIN REVIEW</span>
                <span className="text-slate-400">→</span>
                <span className="px-2 py-0.5 rounded bg-slate-200 text-slate-800">CHECK TRAIN IMPACT</span>
                <span className="text-slate-400">→</span>
                <span className="px-2 py-0.5 rounded bg-slate-200 text-slate-800">CHECK TRACK</span>
                <span className="text-slate-400">→</span>
                <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-900 font-extrabold border border-blue-300">MODIFY SCHEDULE</span>
                <span className="text-slate-400">→</span>
                <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 font-extrabold border border-emerald-300">APPROVE</span>
                <span className="text-slate-400">→</span>
                <span className="px-2 py-0.5 rounded bg-[#0f4833] text-white font-black shadow-2xs">NOTIFY DEPARTMENTS</span>
                <span className="text-slate-400">→</span>
                <span className="px-2 py-0.5 rounded bg-slate-200 text-slate-800">MAINTENANCE</span>
              </div>

              <div className="text-[10px] text-[#0f4833] font-mono font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                “AI Assists. Railway Personnel Decide.”
              </div>
            </div>

          </div>

          {/* TAB-BASED CONDITIONAL VIEW RENDERING */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              
              {/* PRIMARY SCREEN: Dominant Pending Block Requests + Critical Issues */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Left Dominant Column (Pending Block Requests) -> 7 Cols */}
                <div className="lg:col-span-7 space-y-6">
                  <PendingBlockRequests
                    blockRequests={blockRequests}
                    onReviewRequest={handleOpenReview}
                    onOpenNotificationModal={setNotificationModalData}
                  />
                </div>

                {/* Right Column (Critical Operational Issues + Planner Activity) -> 5 Cols */}
                <div className="lg:col-span-5 space-y-6">
                  
                  {/* Critical Operational Issues */}
                  <CriticalOperationalIssues
                    onCreateBlockForIssue={handleCreateBlockForIssue}
                  />

                  {/* Operational Activity Timeline */}
                  <AdminActivityTimeline
                    activities={activities}
                  />

                </div>

              </div>

              {/* SECONDARY ROW: Railway Sections + Tracks + Train Movement */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Railway Sections (6 Cols) */}
                <div className="lg:col-span-6">
                  <RailwaySectionsModule />
                </div>

                {/* Track Status & Train Movement (6 Cols) */}
                <div className="lg:col-span-6 space-y-6">
                  <TrackStatusModule />
                  <TrainMovementModule />
                </div>

              </div>

              {/* TERTIARY ROW: Department Coordination & Planner Management */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Department Management (6 Cols) */}
                <div className="lg:col-span-6">
                  <DepartmentManagementModule
                    onOpenNotificationModal={setNotificationModalData}
                  />
                </div>

                {/* Planner Management (6 Cols) */}
                <div className="lg:col-span-6">
                  <PlannerManagementModule />
                </div>

              </div>

            </div>
          )}

          {activeTab === 'block-requests' && (
            <div className="space-y-6">
              <PendingBlockRequests
                blockRequests={blockRequests}
                onReviewRequest={handleOpenReview}
                onOpenNotificationModal={setNotificationModalData}
              />
            </div>
          )}

          {activeTab === 'sections' && (
            <div className="space-y-6">
              <RailwaySectionsModule />
            </div>
          )}

          {activeTab === 'trains' && (
            <div className="space-y-6">
              <TrainMovementModule />
            </div>
          )}

          {activeTab === 'tracks' && (
            <div className="space-y-6">
              <TrackStatusModule />
            </div>
          )}

          {activeTab === 'maintenance' && (
            <div className="space-y-6">
              <PendingBlockRequests
                blockRequests={blockRequests}
                onReviewRequest={handleOpenReview}
                onOpenNotificationModal={setNotificationModalData}
              />
            </div>
          )}

          {activeTab === 'planners' && (
            <div className="space-y-6">
              <PlannerManagementModule />
            </div>
          )}

          {activeTab === 'departments' && (
            <div className="space-y-6">
              <DepartmentManagementModule
                onOpenNotificationModal={setNotificationModalData}
              />
            </div>
          )}

          {activeTab === 'conflicts' && (
            <div className="space-y-6">
              <CriticalOperationalIssues
                onCreateBlockForIssue={handleCreateBlockForIssue}
              />
            </div>
          )}

          {activeTab === 'activity' && (
            <div className="space-y-6">
              <AdminActivityTimeline activities={activities} />
            </div>
          )}

          {activeTab === 'system-status' && (
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-emerald-600" />
                    <h3 className="text-base font-black text-slate-900 uppercase">
                      SYSTEM STATUS & TELEMETRY FEEDS
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-900 border border-emerald-300">
                    🟢 All Zonal Gateways Healthy
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-slate-500 uppercase font-bold text-[10px]">FOIS / NTES Gateway</span>
                    <strong className="text-slate-900 text-sm block font-mono">100% Online (12ms latency)</strong>
                    <p className="text-[11px] text-slate-500">Live Indian Railways timetable sync</p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-slate-500 uppercase font-bold text-[10px]">Electronic Interlocking (EI) Feed</span>
                    <strong className="text-emerald-700 text-sm block font-mono">Dual Axle Counters Active</strong>
                    <p className="text-[11px] text-slate-500">Section SC-KZP-01 & HYD-SC-01 online</p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-slate-500 uppercase font-bold text-[10px]">AI Optimization & Conflict Engine</span>
                    <strong className="text-blue-700 text-sm block font-mono">ML v2.4 (Active)</strong>
                    <p className="text-[11px] text-slate-500">Real-time timetable buffer evaluator</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <SecondaryAnalyticsTab />
          )}

          {activeTab === 'profile' && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm max-w-2xl space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
                <div className="w-12 h-12 rounded-xl bg-[#0b2545] text-white font-black text-base flex items-center justify-center shadow-sm">
                  AD
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900">Admin Control Officer</h3>
                  <div className="text-xs text-slate-500 font-medium">South Central Railway • Secunderabad Zonal Headquarters</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Official Email</span>
                  <strong className="text-slate-900 font-mono">admin.ops@railblock.railnet.gov.in</strong>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Role & Authority</span>
                  <strong className="text-[#0f4833] font-bold">Chief Controller / Admin Approval Desk</strong>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Station Control Desk</span>
                  <strong className="text-slate-900">SC-KZP-01 to KZP-BZA-01 Corridor</strong>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Regulatory Rulebook</span>
                  <strong className="text-slate-900">IR Block Working Manual 2026</strong>
                </div>
              </div>
            </div>
          )}

          {/* 7. Authority & Philosophy Banner */}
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
                  <span className="font-bold text-amber-300 italic">“AI Assists. Planners Plan. Admins Coordinate. Departments Execute.”</span> — Human control over all railway movements.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => onNavigate && onNavigate('planner')}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold border border-white/20 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <span>Switch to Planner View</span>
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

      {/* 8. Interactive Review & Notification Modals */}
      <BlockRequestReviewModal
        isOpen={!!reviewModalRequest}
        onClose={() => setReviewModalRequest(null)}
        request={reviewModalRequest}
        onApprove={handleApproveFromReview}
        onRequestChanges={handleRequestChanges}
        onReject={handleRejectRequest}
      />

      <DepartmentNotificationModal
        isOpen={!!notificationModalData}
        onClose={() => setNotificationModalData(null)}
        blockData={notificationModalData}
        onNotificationSent={handleNotificationSent}
      />

    </div>
  );
}
