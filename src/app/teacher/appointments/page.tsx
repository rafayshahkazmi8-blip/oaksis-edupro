"use client";

import React, { useState, useEffect } from "react";
import { 
  Calendar, Clock, Video, CheckCircle, XCircle, 
  Plus, Loader2, Sparkles, User, AlertCircle, X, MessageSquare
} from "lucide-react";
import SlideOverlay from "@/components/ui/SlideOverlay";
import VirtualClassroom from "@/components/ui/VirtualClassroom";
import { motion, AnimatePresence } from "framer-motion";
import api from "@/lib/api";
import toast from "react-hot-toast";

export default function TeacherAppointments() {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showSlots, setShowSlots] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [activeSession, setActiveSession] = useState<any>(null);

  // Decline reason modal state
  const [declineModalOpen, setDeclineModalOpen] = useState(false);
  const [declineTarget, setDeclineTarget] = useState<any>(null);
  const [declineReason, setDeclineReason] = useState("");
  const [declineLoading, setDeclineLoading] = useState(false);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const res = await api.get("/appointments/teacher");
      setAppointments(res.data);
    } catch (err) {
      console.error("Error fetching appointments:", err);
      toast.error("Failed to load appointments.");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id: string, status: "confirmed" | "cancelled", rejectionReason?: string) => {
    const toastId = toast.loading(`${status === "confirmed" ? "Accepting" : "Declining"} appointment...`);
    try {
      setActionLoading(id);
      const res = await api.patch(`/appointments/${id}/status`, { 
        status,
        ...(rejectionReason ? { rejectionReason } : {})
      });
      setAppointments(prev => prev.map(a => a._id === id ? res.data : a));
      toast.success(`Appointment ${status === "confirmed" ? "accepted" : "declined"}.`, { id: toastId });
    } catch (err) {
      toast.error("Failed to update appointment.", { id: toastId });
    } finally {
      setActionLoading(null);
    }
  };

  // Open decline modal
  const openDeclineModal = (req: any) => {
    setDeclineTarget(req);
    setDeclineReason("");
    setDeclineModalOpen(true);
  };

  // Submit decline with reason
  const submitDecline = async () => {
    if (!declineReason.trim()) {
      toast.error("Please provide a reason for declining.");
      return;
    }
    setDeclineLoading(true);
    await handleStatusUpdate(declineTarget._id, "cancelled", declineReason.trim());
    setDeclineLoading(false);
    setDeclineModalOpen(false);
    setDeclineTarget(null);
    setDeclineReason("");
  };

  const pending = appointments.filter(a => a.status === "pending");
  const confirmed = appointments.filter(a => a.status === "confirmed");
  const past = appointments.filter(a => a.status === "completed" || a.status === "cancelled");

  const formatDate = (date: string) => new Date(date).toLocaleDateString("en-US", {
    month: "short", day: "numeric", hour: "2-digit", minute: "2-digit"
  });

  // Allow launching 30 minutes before start and up to 2 hours after start
  const isJoinable = (dateStr: string, durationMin: number = 60) => {
    const now = new Date();
    const start = new Date(dateStr);
    const end = new Date(start.getTime() + durationMin * 60 * 1000);
    const openWindow = new Date(start.getTime() - 30 * 60 * 1000);
    return now >= openWindow && now <= end;
  };

  const getTimeUntil = (dateStr: string) => {
    const diff = new Date(dateStr).getTime() - Date.now();
    if (diff <= 0) return null;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    if (days > 0) return `${days}d ${hours}h remaining`;
    if (hours > 0) return `${hours}h ${mins}m remaining`;
    return `${mins}m remaining`;
  };

  if (loading) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
      <Loader2 className="w-10 h-10 text-primary animate-spin" />
      <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Loading Sessions...</p>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* ── Header ── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight uppercase tracking-widest">Appointments</h1>
          <div className="flex items-center gap-2 mt-1">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">
              {pending.length} pending · {confirmed.length} upcoming sessions
            </p>
          </div>
        </div>
        <button 
          onClick={() => setShowSlots(true)} 
          className="inline-flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-primary-600 transition-all shadow-xl shadow-primary/20 active:scale-95"
        >
          <Plus className="w-4 h-4" /> Set Availability
        </button>
      </div>

      {appointments.length === 0 ? (
        <div className="text-center py-24 bg-white rounded-3xl border border-gray-100">
          <Calendar className="w-12 h-12 text-gray-200 mx-auto mb-4" />
          <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest">No appointments yet</p>
          <p className="text-xs text-gray-300 font-medium mt-2">Students will request sessions once enrolled in your courses.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ── Main Content ── */}
          <div className="lg:col-span-2 space-y-10">
            
            {/* Pending Requests */}
            {pending.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" /> New Session Requests
                </h2>
                <div className="grid grid-cols-1 gap-4">
                  {pending.map((req) => (
                    <motion.div 
                      key={req._id} 
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-white rounded-xl border border-primary/20 p-6 flex flex-col md:flex-row gap-6 items-start md:items-center shadow-lg shadow-primary/5"
                    >
                      <div className="w-12 h-12 rounded-lg bg-primary text-white flex items-center justify-center font-black text-sm shrink-0 shadow-lg overflow-hidden">
                        {req.student?.profilePicture 
                          ? <img src={req.student.profilePicture} className="w-full h-full object-cover" alt="" />
                          : (req.student?.name?.charAt(0) || "S")
                        }
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-black text-gray-900 text-sm mb-0.5">{req.student?.name || "Student"}</p>
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-2">
                          {req.topic || "General Session"}{req.course ? ` · ${req.course.title}` : ""}
                        </p>
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1.5 text-[10px] font-black text-primary uppercase tracking-widest bg-primary-50 px-2 py-1 rounded-md border border-primary-100">
                            <Calendar className="w-3 h-3" /> {formatDate(req.date)}
                          </span>
                          <span className="flex items-center gap-1.5 text-[10px] font-black text-gray-400 uppercase tracking-widest bg-gray-50 px-2 py-1 rounded-md">
                            <Clock className="w-3 h-3" /> {req.duration} min
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2 w-full md:w-auto">
                        <button 
                          onClick={() => handleStatusUpdate(req._id, "confirmed")}
                          disabled={actionLoading === req._id}
                          className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-emerald-600 hover:text-white transition-all disabled:opacity-50"
                        >
                          {actionLoading === req._id ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />} Accept
                        </button>
                        <button 
                          onClick={() => openDeclineModal(req)}
                          disabled={actionLoading === req._id}
                          className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-4 py-2 bg-rose-50 text-rose-600 text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-rose-600 hover:text-white transition-all disabled:opacity-50"
                        >
                          <XCircle className="w-4 h-4" /> Decline
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Confirmed Sessions */}
            {confirmed.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  <Video className="w-4 h-4 text-primary" /> Confirmed Sessions
                </h2>
                <div className="grid grid-cols-1 gap-4">
                  {confirmed.map((apt) => (
                    <div key={apt._id} className="bg-white rounded-xl border border-gray-100 p-6 flex flex-col md:flex-row gap-6 items-start md:items-center hover:border-primary/20 transition-all">
                      <div className="w-12 h-12 rounded-lg bg-gray-50 border border-gray-100 text-gray-900 flex items-center justify-center font-black text-sm shrink-0 overflow-hidden">
                        {apt.student?.profilePicture 
                          ? <img src={apt.student.profilePicture} className="w-full h-full object-cover" alt="" />
                          : (apt.student?.name?.charAt(0) || "S")
                        }
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-black text-gray-900 text-sm mb-0.5">{apt.student?.name || "Student"}</p>
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-2">
                          {apt.topic || "General Session"}{apt.course ? ` · ${apt.course.title}` : ""}
                        </p>
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1.5 text-[10px] font-black text-primary uppercase tracking-widest bg-primary-50 px-2 py-1 rounded-md">
                            <Calendar className="w-3 h-3" /> {formatDate(apt.date)}
                          </span>
                          <span className="flex items-center gap-1.5 text-[10px] font-black text-gray-400 uppercase tracking-widest bg-gray-50 px-2 py-1 rounded-md">
                            <Clock className="w-3 h-3" /> {apt.duration} min
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col sm:flex-row items-center gap-2">
                        {apt.meetingLink ? (
                          isJoinable(apt.date, apt.duration) ? (
                            <button 
                              onClick={() => setActiveSession(apt)}
                              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-primary-600 shadow-lg shadow-primary/20 transition-all"
                            >
                              <Video className="w-4 h-4" /> Launch Classroom
                            </button>
                          ) : (
                            <div className="flex flex-col items-center gap-1 px-4 py-2.5 bg-gray-50 rounded-xl border border-gray-100 text-center min-w-[130px]">
                              <Clock className="w-4 h-4 text-gray-300" />
                              <p className="text-[8px] font-black uppercase tracking-widest text-gray-400">Opens 30 min before</p>
                              {getTimeUntil(apt.date) && (
                                <p className="text-[8px] font-bold text-primary uppercase tracking-widest">{getTimeUntil(apt.date)}</p>
                              )}
                            </div>
                          )
                        ) : (
                          <span className="text-[9px] font-black text-gray-300 uppercase tracking-widest">No link yet</span>
                        )}
                        {/* Cancel confirmed appointment */}
                        <button
                          onClick={() => openDeclineModal(apt)}
                          disabled={actionLoading === apt._id}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-rose-50 text-rose-500 text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-rose-500 hover:text-white transition-all border border-rose-100 disabled:opacity-50"
                        >
                          <XCircle className="w-4 h-4" /> Cancel
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ── Sidebar ── */}
          <div className="space-y-8">
            {past.length > 0 && (
              <div className="bg-white rounded-xl border border-gray-100 p-6">
                <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">Recent History</h3>
                <div className="space-y-4">
                  {past.slice(0, 5).map((apt) => (
                    <div key={apt._id} className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-gray-50 text-gray-400 rounded-lg flex items-center justify-center font-black text-xs">
                        {apt.student?.name?.charAt(0) || "S"}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-gray-900 truncate">{apt.student?.name || "Student"}</p>
                        <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">{formatDate(apt.date).split(",")[0]}</p>
                      </div>
                      <div className={`px-2 py-1 text-[8px] font-black uppercase tracking-widest rounded ${
                        apt.status === "completed" ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-500"
                      }`}>
                        {apt.status}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-primary rounded-xl p-6 text-white relative overflow-hidden">
              <Sparkles className="absolute -top-4 -right-4 w-24 h-24 text-white/5" />
              <h4 className="text-sm font-black mb-2 uppercase tracking-widest">Expert Tip</h4>
              <p className="text-[11px] text-white/70 leading-relaxed font-bold">
                Keeping your availability updated leads to <span className="text-white">40% higher</span> booking rates.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ── Decline Reason Modal ── */}
      <AnimatePresence>
        {declineModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 relative"
            >
              {/* Close button */}
              <button
                onClick={() => { setDeclineModalOpen(false); setDeclineReason(""); }}
                className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <X className="w-4 h-4 text-gray-500" />
              </button>

              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-rose-50 flex items-center justify-center mb-5">
                <XCircle className="w-7 h-7 text-rose-500" />
              </div>

              <h2 className="text-lg font-black text-gray-900 uppercase tracking-widest mb-1">Decline Session</h2>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-6">
                Request from <span className="text-gray-700">{declineTarget?.student?.name || "Student"}</span>
                {declineTarget?.topic ? ` · ${declineTarget.topic}` : ""}
              </p>

              {/* Reason input */}
              <div className="space-y-2 mb-6">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  <MessageSquare className="w-3.5 h-3.5" /> Reason for Declining
                </label>
                <textarea
                  value={declineReason}
                  onChange={(e) => setDeclineReason(e.target.value)}
                  placeholder="e.g. I am unavailable on this date. Please reschedule for next week..."
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-medium text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-rose-300 resize-none transition-all"
                />
                <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">
                  This reason will be shown to the student.
                </p>
              </div>

              {/* Quick reason chips */}
              <div className="flex flex-wrap gap-2 mb-6">
                {[
                  "Schedule conflict",
                  "Please reschedule",
                  "Unavailable this day",
                  "Class already full",
                ].map((chip) => (
                  <button
                    key={chip}
                    onClick={() => setDeclineReason(chip)}
                    className="px-3 py-1.5 text-[9px] font-black uppercase tracking-widest rounded-lg border border-gray-200 text-gray-500 hover:border-rose-300 hover:text-rose-600 hover:bg-rose-50 transition-all"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              {/* Action buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => { setDeclineModalOpen(false); setDeclineReason(""); }}
                  className="flex-1 py-3 border border-gray-100 text-gray-400 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-gray-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={submitDecline}
                  disabled={declineLoading || !declineReason.trim()}
                  className="flex-1 py-3 bg-rose-500 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-rose-600 transition-all shadow-lg shadow-rose-500/20 active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {declineLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><XCircle className="w-4 h-4" /> Confirm Decline</>}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Availability Management Drawer */}
      <SlideOverlay
        isOpen={showSlots}
        onClose={() => setShowSlots(false)}
        title="Schedule Manager"
        subtitle="Manage your global availability"
      >
        <div className="space-y-8">
          <div className="p-8 bg-primary/5 border border-primary/10 rounded-[2.5rem]">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-primary shadow-sm">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[11px] font-black text-gray-900 uppercase tracking-widest">Architectural Note</p>
                <p className="text-[10px] text-gray-500 font-bold mt-1.5 leading-relaxed">
                  Your primary operational hours and hourly rate are synchronized through the <strong className="text-primary">Profile → Availability</strong> module. Please update your master schedule there to reflect accurately across the student interface.
                </p>
              </div>
            </div>
          </div>
          <button 
            onClick={() => setShowSlots(false)} 
            className="w-full py-5 text-[10px] font-black text-white bg-gray-900 uppercase tracking-[0.2em] rounded-2xl hover:bg-black transition-all shadow-2xl active:scale-95"
          >
            Acknowledge Session
          </button>
        </div>
      </SlideOverlay>
      <VirtualClassroom 
        isOpen={!!activeSession}
        onClose={() => setActiveSession(null)}
        meetingLink={activeSession?.meetingLink}
        sessionTitle={activeSession?.topic || "Live Class"}
        isTeacher={true}
        onEndSession={async () => {
          if (!activeSession) return;
          const res = await api.patch(`/appointments/${activeSession._id}/status`, { status: "completed" });
          setAppointments(prev => prev.map(a => a._id === activeSession._id ? res.data : a));
        }}
      />
    </div>
  );
}
