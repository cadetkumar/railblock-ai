import React, { useState } from 'react';
import {
  Train,
  Clock,
  MapPin,
  Calendar,
  ChevronRight,
  Filter,
  CheckCircle2,
  AlertTriangle,
  Radio,
  X,
  Search
} from 'lucide-react';

export default function PlannerTrainMovement({ onSelectTrain }) {
  const [isFullScheduleOpen, setIsFullScheduleOpen] = useState(false);
  const [trackFilter, setTrackFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  // 6 Primary Upcoming Trains (Section 6 Example)
  const upcomingTrains = [
    {
      trainNo: '12723',
      name: 'Telangana Express',
      from: 'Hyderabad (HYB)',
      destination: 'New Delhi (NDLS)',
      arrival: '10:15',
      departure: '10:20',
      track: 'T1',
      status: 'On Time',
      platform: 'P2',
      speed: '110 km/h',
      statusType: 'on-time'
    },
    {
      trainNo: '17015',
      name: 'Visakha Express',
      from: 'Secunderabad (SC)',
      destination: 'Bhubaneswar (BBS)',
      arrival: '10:28',
      departure: '10:35',
      track: 'T2',
      status: 'On Time',
      platform: 'P1',
      speed: '95 km/h',
      statusType: 'on-time'
    },
    {
      trainNo: '12760',
      name: 'Charminar Express',
      from: 'Hyderabad (HYB)',
      destination: 'Chennai (MAS)',
      arrival: '10:42',
      departure: '10:47',
      track: 'T1',
      status: 'Running',
      platform: 'P3',
      speed: '100 km/h',
      statusType: 'running'
    },
    {
      trainNo: '17645',
      name: 'Tirupati Express',
      from: 'Secunderabad (SC)',
      destination: 'Tirupati (TPTY)',
      arrival: '11:05',
      departure: '11:10',
      track: 'T3',
      status: 'Delayed (+15m)',
      platform: 'P2',
      speed: '80 km/h',
      statusType: 'delayed'
    },
    {
      trainNo: '20833',
      name: 'Vande Bharat Express',
      from: 'Secunderabad (SC)',
      destination: 'Visakhapatnam (VSKP)',
      arrival: '13:00',
      departure: '13:05',
      track: 'T2',
      status: 'On Time',
      platform: 'P1',
      speed: '130 km/h (PSR)',
      statusType: 'on-time'
    },
    {
      trainNo: '12728',
      name: 'Godavari Express',
      from: 'Hyderabad (HYB)',
      destination: 'Visakhapatnam (VSKP)',
      arrival: '17:15',
      departure: '17:25',
      track: 'T4',
      status: 'Delayed (+10m)',
      platform: 'P3',
      speed: '30 km/h Caution',
      statusType: 'delayed'
    }
  ];

  // Complete 24 Trains Timetable
  const fullDaySchedule = [
    ...upcomingTrains,
    { trainNo: '12704', name: 'Falaknuma Express', from: 'Secunderabad', destination: 'Howrah', arrival: '14:15', departure: '14:20', track: 'T2', status: 'On Time', platform: 'P1' },
    { trainNo: '12724', name: 'Telangana Return', from: 'New Delhi', destination: 'Hyderabad', arrival: '14:35', departure: '14:40', track: 'T1', status: 'On Time', platform: 'P2' },
    { trainNo: '12711', name: 'Pinakini SF Exp', from: 'Warangal', destination: 'Vijayawada', arrival: '14:50', departure: '14:55', track: 'T1', status: 'Running', platform: 'P3' },
    { trainNo: 'BOXN-88', name: 'Coal Freight Rake', from: 'Kazipet Yard', destination: 'Cherlapalli', arrival: '15:20', departure: '15:35', track: 'T3', status: 'Standby Loop', platform: 'Yard 4' },
    { trainNo: '12707', name: 'AP Sampark Kranti', from: 'Tirupati', destination: 'Hazrat Nizamuddin', arrival: '16:00', departure: '16:10', track: 'T1', status: 'On Time', platform: 'P1' },
    { trainNo: '12791', name: 'SC Danapur Express', from: 'Secunderabad', destination: 'Danapur', arrival: '16:30', departure: '16:35', track: 'T2', status: 'On Time', platform: 'P2' },
    { trainNo: '17202', name: 'Golconda Express', from: 'Secunderabad', destination: 'Guntur', arrival: '17:45', departure: '17:50', track: 'T3', status: 'Running', platform: 'P1' },
    { trainNo: '12604', name: 'Chennai SF Express', from: 'Hyderabad', destination: 'Chennai Central', arrival: '18:10', departure: '18:15', track: 'T1', status: 'On Time', platform: 'P2' },
    { trainNo: '12701', name: 'Hussainsagar Exp', from: 'Mumbai CSMT', destination: 'Hyderabad', arrival: '19:00', departure: '19:05', track: 'T2', status: 'On Time', platform: 'P3' },
    { trainNo: '12738', name: 'Gowthami Express', from: 'Secunderabad', destination: 'Kakinada Port', arrival: '20:15', departure: '20:20', track: 'T1', status: 'On Time', platform: 'P1' },
    { trainNo: '12786', name: 'Kacheguda SF Exp', from: 'KSR Bengaluru', destination: 'Kacheguda', arrival: '21:00', departure: '21:05', track: 'T3', status: 'On Time', platform: 'P2' },
    { trainNo: '17007', name: 'Secunderabad Exp', from: 'Secunderabad', destination: 'Darbhanga', arrival: '22:10', departure: '22:15', track: 'T2', status: 'Running', platform: 'P1' },
    { trainNo: 'BCNHL-04', name: 'Grain Freight Goods', from: 'Cherlapalli', destination: 'Vijayawada', arrival: '23:30', departure: '23:50', track: 'T4', status: 'Running', platform: 'Loop 2' },
    { trainNo: '12734', name: 'Narayanadri Exp', from: 'Lingampalli', destination: 'Tirupati', arrival: '00:45', departure: '00:50', track: 'T1', status: 'On Time', platform: 'P2' },
    { trainNo: '12806', name: 'Janmabhoomi Exp', from: 'Secunderabad', destination: 'Visakhapatnam', arrival: '05:15', departure: '05:20', track: 'T1', status: 'On Time', platform: 'P1' },
    { trainNo: '12713', name: 'Satavahana Exp', from: 'Vijayawada', destination: 'Secunderabad', arrival: '06:30', departure: '06:35', track: 'T2', status: 'On Time', platform: 'P3' },
    { trainNo: '17406', name: 'Krishna Express', from: 'Adilabad', destination: 'Tirupati', arrival: '07:20', departure: '07:25', track: 'T3', status: 'Running', platform: 'P2' },
    { trainNo: '12706', name: 'Guntur Intercity', from: 'Secunderabad', destination: 'Guntur', arrival: '08:00', departure: '08:05', track: 'T1', status: 'On Time', platform: 'P1' }
  ];

  const filteredUpcoming = upcomingTrains.filter(
    (t) =>
      (trackFilter === 'ALL' || t.track === trackFilter) &&
      (t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.trainNo.includes(searchTerm) ||
        t.destination.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getStatusBadge = (status, type) => {
    if (type === 'delayed' || status.includes('Delayed')) {
      return 'bg-amber-100 text-amber-950 border-amber-300 font-extrabold';
    }
    if (type === 'running' || status.includes('Running')) {
      return 'bg-blue-100 text-blue-900 border-blue-300 font-bold';
    }
    return 'bg-emerald-100 text-emerald-900 border-emerald-300 font-extrabold';
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      
      {/* Header Area */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-[#0b2545] via-[#071a12] to-[#0f4833] text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
              <Train className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black tracking-tight uppercase">
              TRAIN MOVEMENT (RAILWAY TIMETABLE)
            </h3>
          </div>
          <p className="text-xs text-slate-200 font-medium">
            Today's scheduled and upcoming trains through your assigned section (SC-KZP-01).
          </p>
        </div>

        {/* View Full Day Schedule Button (Item 7) */}
        <button
          onClick={() => setIsFullScheduleOpen(true)}
          className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition-all shadow-sm flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <Calendar className="w-4 h-4" />
          <span>VIEW FULL DAY SCHEDULE (24 TRAINS)</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Filter Strip */}
      <div className="p-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
        
        {/* Track Filter */}
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] uppercase font-bold text-slate-400">Filter Track:</span>
          {['ALL', 'T1', 'T2', 'T3', 'T4'].map((t) => (
            <button
              key={t}
              onClick={() => setTrackFilter(t)}
              className={`px-2.5 py-1 rounded-lg font-bold text-xs transition-colors cursor-pointer ${
                trackFilter === t
                  ? 'bg-[#0f4833] text-white'
                  : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-300'
              }`}
            >
              {t === 'ALL' ? 'All Tracks' : `Track ${t}`}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-60">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search train no, destination..."
            className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0f4833]"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Timetable (Item 6: Train Number, Train Name, From, Destination, Arrival, Departure, Track, Status, Platform) */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-100 border-b border-slate-200 text-slate-600 font-bold uppercase text-[10px] tracking-wider">
            <tr>
              <th className="p-3 pl-5">Train No.</th>
              <th className="p-3">Train Name</th>
              <th className="p-3">From (Origin)</th>
              <th className="p-3">Destination</th>
              <th className="p-3 font-mono">Arrival</th>
              <th className="p-3 font-mono">Departure</th>
              <th className="p-3">Track</th>
              <th className="p-3">Platform</th>
              <th className="p-3 pr-5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
            {filteredUpcoming.map((train) => (
              <tr
                key={train.trainNo}
                onClick={() => onSelectTrain && onSelectTrain(train)}
                className="hover:bg-slate-50/90 transition-colors cursor-pointer group"
              >
                {/* Train Number */}
                <td className="p-3 pl-5 font-mono font-black text-slate-900">
                  <span className="bg-slate-100 px-2 py-0.5 rounded border border-slate-300 group-hover:border-[#0f4833]">
                    {train.trainNo}
                  </span>
                </td>

                {/* Train Name */}
                <td className="p-3 font-extrabold text-[#0b2545]">
                  {train.name}
                </td>

                {/* From */}
                <td className="p-3 text-slate-600">
                  {train.from}
                </td>

                {/* Destination */}
                <td className="p-3 font-bold text-slate-900">
                  {train.destination}
                </td>

                {/* Arrival */}
                <td className="p-3 font-mono font-bold text-slate-900">
                  {train.arrival}
                </td>

                {/* Departure */}
                <td className="p-3 font-mono font-bold text-slate-900">
                  {train.departure}
                </td>

                {/* Track */}
                <td className="p-3">
                  <span className="px-2 py-0.5 rounded bg-[#0f4833] text-white font-mono font-black text-xs shadow-2xs">
                    {train.track}
                  </span>
                </td>

                {/* Platform */}
                <td className="p-3 font-mono font-bold text-slate-600">
                  {train.platform}
                </td>

                {/* Status */}
                <td className="p-3 pr-5">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] border ${getStatusBadge(train.status, train.statusType)}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-current" />
                    <span>{train.status}</span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer Guidance (Item 6: Understanding train progression) */}
      <div className="p-3 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-2">
        <div className="flex items-center gap-1.5 font-medium">
          <span className="text-[#0f4833] font-bold">Corridor Progression:</span>
          <span>Where started → Destination → Timing → Track → Status</span>
        </div>
        <div className="text-[10px] text-slate-400">
          Showing next 6 approaching services • NTES Feed Synced
        </div>
      </div>

      {/* Full Day Schedule Modal (Item 7) */}
      {isFullScheduleOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Header */}
            <div className="px-6 py-4 bg-gradient-to-r from-[#0b2545] via-[#071a12] to-[#0f4833] text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black tracking-tight uppercase">
                    TODAY'S COMPLETE SECTION TIMETABLE (24 TRAINS)
                  </h3>
                  <span className="text-xs text-emerald-200 font-medium">
                    Section: SECUNDERABAD → KAZIPET (SC-KZP-01) • 24-Hour Master Train Schedule
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsFullScheduleOpen(false)}
                className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Table */}
            <div className="p-4 overflow-y-auto max-h-[70vh] custom-scrollbar text-xs">
              <table className="w-full text-left">
                <thead className="bg-slate-100 sticky top-0 z-10 border-b border-slate-300 text-slate-700 font-bold uppercase text-[10px] tracking-wider">
                  <tr>
                    <th className="p-3 pl-4">Train No.</th>
                    <th className="p-3">Train Name</th>
                    <th className="p-3">From</th>
                    <th className="p-3">Destination</th>
                    <th className="p-3">Arrival</th>
                    <th className="p-3">Departure</th>
                    <th className="p-3">Track</th>
                    <th className="p-3">Platform</th>
                    <th className="p-3 pr-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                  {fullDaySchedule.map((t, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="p-3 pl-4 font-mono font-black text-slate-900">{t.trainNo}</td>
                      <td className="p-3 font-bold text-slate-900">{t.name}</td>
                      <td className="p-3 text-slate-600">{t.from}</td>
                      <td className="p-3 font-semibold text-slate-800">{t.destination}</td>
                      <td className="p-3 font-mono font-bold text-slate-900">{t.arrival}</td>
                      <td className="p-3 font-mono font-bold text-slate-900">{t.departure}</td>
                      <td className="p-3 font-mono font-black text-[#0f4833]">{t.track}</td>
                      <td className="p-3 font-mono text-slate-500">{t.platform}</td>
                      <td className="p-3 pr-4">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-900 border border-emerald-200">
                          {t.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
              <span className="text-[11px] text-slate-500 font-medium">
                Live Timetable Source: <strong>Centre for Railway Information Systems (CRIS / NTES)</strong>
              </span>
              <button
                onClick={() => setIsFullScheduleOpen(false)}
                className="px-4 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs cursor-pointer"
              >
                Close Timetable
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
