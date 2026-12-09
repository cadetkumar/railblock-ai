import React, { useState } from 'react';
import { X, Send, CheckCircle2, Building2, BellRing, Clock, AlertTriangle } from 'lucide-react';

export default function DepartmentNotificationModal({
  isOpen,
  onClose,
  initialTrack = 'T3',
  initialIssue = 'OHE abnormality',
  initialDept = 'OHE / Traction',
  sectionId = 'SC-KZP-01',
  onNotificationSent
}) {
  const [track, setTrack] = useState(initialTrack);
  const [issue, setIssue] = useState(initialIssue);
  const [dept, setDept] = useState(initialDept);
  const [priority, setPriority] = useState('HIGH');
  const [recommendedTime, setRecommendedTime] = useState('14:20');
  const [message, setMessage] = useState('Inspection required before scheduled maintenance block.');
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  if (!isOpen) return null;

  const handleSend = () => {
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      if (onNotificationSent) {
        onNotificationSent({
          sectionId,
          track,
          dept,
          issue,
          priority,
          recommendedTime,
          message
        });
      }
      setTimeout(() => {
        setIsSent(false);
        onClose();
      }, 1500);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1E2E]/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full border border-[#E5E0D5] overflow-hidden flex flex-col animate-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="px-5 py-4 bg-[#12304A] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#F37021] text-white flex items-center justify-center">
              <BellRing className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-black tracking-tight uppercase">
                SEND MAINTENANCE NOTIFICATION
              </h3>
              <div className="text-[11px] text-slate-300 font-mono">
                Direct Department Dispatch
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 space-y-4 text-xs font-sans">
          
          {isSent ? (
            <div className="p-6 text-center space-y-3 bg-[#EBF4F0] rounded-xl border border-emerald-300 animate-in fade-in">
              <div className="w-12 h-12 bg-[#0B5D3B] text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <div className="text-base font-black text-[#0B5D3B]">
                  ✓ {dept} Department notified
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  Official dispatch token sent to Section Engineering Crew.
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Grid Fields */}
              <div className="grid grid-cols-2 gap-3">
                
                {/* Section */}
                <div>
                  <label className="block text-[10px] font-extrabold uppercase text-slate-500 mb-1">
                    Section
                  </label>
                  <input
                    type="text"
                    disabled
                    value={sectionId}
                    className="w-full p-2 bg-slate-100 font-mono font-bold text-slate-700 border border-slate-200 rounded-lg"
                  />
                </div>

                {/* Track */}
                <div>
                  <label className="block text-[10px] font-extrabold uppercase text-slate-500 mb-1">
                    Track
                  </label>
                  <select
                    value={track}
                    onChange={(e) => setTrack(e.target.value)}
                    className="w-full p-2 bg-white font-mono font-bold text-[#12304A] border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B5D3B]"
                  >
                    <option value="T1">T1 (Up Line)</option>
                    <option value="T2">T2 (Down Line)</option>
                    <option value="T3">T3 (Middle Loop)</option>
                    <option value="T4">T4 (Loop Line)</option>
                  </select>
                </div>

                {/* Department */}
                <div>
                  <label className="block text-[10px] font-extrabold uppercase text-slate-500 mb-1">
                    Department
                  </label>
                  <select
                    value={dept}
                    onChange={(e) => setDept(e.target.value)}
                    className="w-full p-2 bg-white font-bold text-slate-800 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B5D3B]"
                  >
                    <option value="OHE / Traction">OHE / Traction</option>
                    <option value="Signal & Telecom">Signal & Telecom</option>
                    <option value="Track / Engineering">Track / Engineering</option>
                  </select>
                </div>

                {/* Priority */}
                <div>
                  <label className="block text-[10px] font-extrabold uppercase text-slate-500 mb-1">
                    Priority
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-full p-2 bg-white font-bold text-rose-700 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B5D3B]"
                  >
                    <option value="HIGH">HIGH Priority</option>
                    <option value="MEDIUM">MEDIUM Priority</option>
                    <option value="NORMAL">NORMAL Priority</option>
                  </select>
                </div>

              </div>

              {/* Issue */}
              <div>
                <label className="block text-[10px] font-extrabold uppercase text-slate-500 mb-1">
                  Issue Description
                </label>
                <input
                  type="text"
                  value={issue}
                  onChange={(e) => setIssue(e.target.value)}
                  className="w-full p-2.5 bg-white font-bold text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B5D3B]"
                />
              </div>

              {/* Recommended Inspection */}
              <div>
                <label className="block text-[10px] font-extrabold uppercase text-slate-500 mb-1">
                  Recommended Inspection Time
                </label>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={recommendedTime}
                    onChange={(e) => setRecommendedTime(e.target.value)}
                    className="w-full p-2 bg-white font-mono font-bold text-[#12304A] border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B5D3B]"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-[10px] font-extrabold uppercase text-slate-500 mb-1">
                  Message Memo
                </label>
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-2.5 bg-white font-medium text-slate-800 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B5D3B]"
                />
              </div>
            </>
          )}

        </div>

        {/* Footer */}
        {!isSent && (
          <div className="px-5 py-3.5 bg-[#FAF8F3] border-t border-[#E5E0D5] flex items-center justify-between">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-700 font-bold rounded-lg border border-[#E5E0D5] transition-colors cursor-pointer"
            >
              Cancel
            </button>

            <button
              onClick={handleSend}
              disabled={isSending}
              className="px-5 py-2 bg-[#F37021] hover:bg-[#D95E12] text-white font-black rounded-lg shadow-sm transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isSending ? 'Sending Notification...' : 'SEND NOTIFICATION'}</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
