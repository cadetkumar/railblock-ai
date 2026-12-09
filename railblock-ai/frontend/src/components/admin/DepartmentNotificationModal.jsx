import React, { useState } from 'react';
import {
  X,
  Send,
  CheckCircle2,
  Building2,
  Clock,
  SlidersHorizontal,
  MapPin,
  ShieldCheck,
  Zap,
  Wrench,
  Radio,
  FileCheck,
  Check,
  Train,
  AlertCircle
} from 'lucide-react';

export default function DepartmentNotificationModal({
  isOpen,
  onClose,
  blockData,
  onNotificationSent
}) {
  if (!isOpen || !blockData) return null;

  const [recipients, setRecipients] = useState({
    track: true,
    ohe: true,
    signal: true,
    operating: true
  });

  const [message, setMessage] = useState(
    `Maintenance block approved for Track ${blockData.track || 'T3'} (${blockData.approvedWindow || blockData.requestedTime || '15:20 – 16:30'}). Please coordinate gangs, plant machinery, and traction power isolation for the scheduled maintenance window.`
  );

  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSend = () => {
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      if (onNotificationSent) {
        onNotificationSent({
          blockId: blockData.id,
          recipients,
          message,
          window: blockData.approvedWindow || blockData.requestedTime,
          track: blockData.track,
          section: blockData.section,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
      }
      setTimeout(() => {
        setIsSent(false);
        onClose();
      }, 2200);
    }, 900);
  };

  const recipientCount = Object.values(recipients).filter(Boolean).length;

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full border border-slate-200 overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-[#071a12] via-[#0f4833] to-[#0b2545] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
              <Send className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black tracking-tight uppercase">
                SEND MAINTENANCE NOTIFICATION
              </h3>
              <span className="text-xs text-emerald-200 font-medium">
                Admin Dispatches Official Work Permits to Railway Departments
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5 text-xs">
          
          {/* Approved Block Summary Badge */}
          <div className="p-4 rounded-xl bg-emerald-50/80 border border-emerald-300 text-emerald-950 space-y-2">
            <div className="flex items-center justify-between border-b border-emerald-200/80 pb-2">
              <div className="flex items-center gap-1.5 font-black text-xs uppercase text-[#0f4833]">
                <FileCheck className="w-4 h-4 text-emerald-600" />
                <span>APPROVED BLOCK: {blockData.id}</span>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-200 text-emerald-900 font-black text-[10px]">
                PRIORITY: {blockData.priority}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs pt-1">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Section</span>
                <strong className="text-slate-900 font-bold block truncate">{blockData.section}</strong>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Track</span>
                <strong className="text-[#0f4833] font-black font-mono block">{blockData.track}</strong>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Maintenance Window</span>
                <strong className="text-[#0b2545] font-black font-mono block">{blockData.approvedWindow || blockData.requestedTime}</strong>
              </div>
            </div>
          </div>

          {/* Department Selection Checkboxes */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase text-slate-800 tracking-wider">
                Recipients (Select Departments)
              </label>
              <span className="text-[11px] font-bold text-[#0f4833]">
                {recipientCount} Departments Selected
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              
              {/* Track / Engineering */}
              <label className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${
                recipients.track ? 'bg-amber-50/60 border-amber-300' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={recipients.track}
                    onChange={(e) => setRecipients({ ...recipients, track: e.target.checked })}
                    className="w-4 h-4 text-[#0f4833] rounded"
                  />
                  <div className="p-1 rounded bg-amber-200/70 text-amber-900">
                    <Wrench className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 block">Track / Engineering</span>
                    <span className="text-[10px] text-slate-500">P-Way Division Gangs</span>
                  </div>
                </div>
                {recipients.track && <Check className="w-4 h-4 text-emerald-700 font-bold" />}
              </label>

              {/* OHE / Traction */}
              <label className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${
                recipients.ohe ? 'bg-blue-50/60 border-blue-300' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={recipients.ohe}
                    onChange={(e) => setRecipients({ ...recipients, ohe: e.target.checked })}
                    className="w-4 h-4 text-[#0f4833] rounded"
                  />
                  <div className="p-1 rounded bg-blue-200/70 text-blue-900">
                    <Zap className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 block">OHE / Traction</span>
                    <span className="text-[10px] text-slate-500">25kV Power Controller</span>
                  </div>
                </div>
                {recipients.ohe && <Check className="w-4 h-4 text-emerald-700 font-bold" />}
              </label>

              {/* Signal & Telecom */}
              <label className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${
                recipients.signal ? 'bg-emerald-50/60 border-emerald-300' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={recipients.signal}
                    onChange={(e) => setRecipients({ ...recipients, signal: e.target.checked })}
                    className="w-4 h-4 text-[#0f4833] rounded"
                  />
                  <div className="p-1 rounded bg-emerald-200/70 text-emerald-900">
                    <Radio className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 block">Signal & Telecom</span>
                    <span className="text-[10px] text-slate-500">S&T Section Officer</span>
                  </div>
                </div>
                {recipients.signal && <Check className="w-4 h-4 text-emerald-700 font-bold" />}
              </label>

              {/* Operating / Section Control */}
              <label className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${
                recipients.operating ? 'bg-purple-50/60 border-purple-300' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={recipients.operating}
                    onChange={(e) => setRecipients({ ...recipients, operating: e.target.checked })}
                    className="w-4 h-4 text-[#0f4833] rounded"
                  />
                  <div className="p-1 rounded bg-purple-200/70 text-purple-900">
                    <Train className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 block">Section Controller</span>
                    <span className="text-[10px] text-slate-500">Divisional Control Room</span>
                  </div>
                </div>
                {recipients.operating && <Check className="w-4 h-4 text-emerald-700 font-bold" />}
              </label>

            </div>
          </div>

          {/* Editable Dispatch Message */}
          <div className="space-y-1.5">
            <label className="text-xs font-black uppercase text-slate-800 tracking-wider block">
              Official Notification Message
            </label>
            <textarea
              rows="3"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-xs focus:ring-2 focus:ring-[#0f4833] focus:outline-none leading-relaxed"
            />
          </div>

          {/* Success Banner */}
          {isSent && (
            <div className="p-4 rounded-xl bg-emerald-100 border border-emerald-400 text-emerald-950 font-bold text-center flex items-center justify-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-5 h-5 text-emerald-700" />
              <span>✓ Notifications sent successfully to {recipientCount} departments!</span>
            </div>
          )}

          {/* Governance Notice */}
          <div className="p-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 text-[11px] flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-[#0f4833] shrink-0 mt-0.5" />
            <span>
              <strong>Indian Railways Operating Code:</strong> The Admin issues line permits and departmental notices. Planners plan, Admins coordinate, and Departments execute.
            </span>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            disabled={isSending}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSend}
            disabled={isSending || isSent || recipientCount === 0}
            className="px-6 py-2.5 rounded-xl bg-[#0f4833] hover:bg-[#0c3928] text-white font-extrabold text-xs shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Send className="w-4 h-4 text-emerald-300" />
            <span>{isSending ? 'Sending Notifications...' : isSent ? 'Sent!' : 'SEND NOTIFICATIONS'}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
