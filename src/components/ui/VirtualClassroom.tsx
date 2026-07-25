"use client";

import React, { useState } from "react";
import { X, Video, Square, AlertTriangle, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface VirtualClassroomProps {
  isOpen: boolean;
  onClose: () => void;
  meetingLink: string;
  sessionTitle: string;
  isTeacher?: boolean;
  onEndSession?: () => Promise<void>;
}

export default function VirtualClassroom({
  isOpen,
  onClose,
  meetingLink,
  sessionTitle,
  isTeacher = false,
  onEndSession,
}: VirtualClassroomProps) {
  const [showConfirm, setShowConfirm] = useState(false);
  const [ending, setEnding] = useState(false);

  if (!isOpen) return null;

  const handleEndClick = () => {
    if (isTeacher && onEndSession) {
      setShowConfirm(true);
    } else {
      onClose();
    }
  };

  const confirmEnd = async () => {
    if (!onEndSession) return;
    setEnding(true);
    try {
      await onEndSession();
    } finally {
      setEnding(false);
      setShowConfirm(false);
      onClose();
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] bg-slate-950 flex flex-col">
        {/* Header Bar */}
        <div className="h-16 px-6 bg-slate-900 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/20">
              <Video className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Live Masterclass</p>
              <h2 className="text-sm font-black text-white uppercase tracking-tight">{sessionTitle}</h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Leave without ending (for students / teacher leaving temporarily) */}
            {isTeacher && (
              <button
                onClick={onClose}
                className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white rounded-xl transition-all font-black text-[10px] uppercase tracking-widest border border-white/10"
              >
                <X className="w-4 h-4" /> Leave
              </button>
            )}

            {/* End Session button */}
            <button
              onClick={handleEndClick}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all font-black text-[10px] uppercase tracking-widest border ${
                isTeacher
                  ? "bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white border-red-500/20"
                  : "bg-white/5 hover:bg-red-500/10 text-white hover:text-red-500 border-white/10"
              }`}
            >
              <Square className="w-4 h-4 fill-current" />
              {isTeacher ? "End Session" : "Leave"}
            </button>
          </div>
        </div>

        {/* Meeting Iframe */}
        <div className="flex-1 relative bg-slate-900">
          <iframe
            src={meetingLink}
            allow="camera; microphone; display-capture; autoplay; clipboard-write"
            className="w-full h-full border-none"
            title="EduPro Virtual Classroom"
          />

          {/* Subtle Branding Overlay */}
          <div className="absolute bottom-6 left-6 pointer-events-none opacity-20">
            <h3 className="font-display text-lg font-black text-white uppercase tracking-tighter italic">EduPro Academy</h3>
          </div>
        </div>

        {/* ── End Session Confirm Dialog ── */}
        <AnimatePresence>
          {showConfirm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-10 flex items-center justify-center"
              style={{ backgroundColor: "rgba(0,0,0,0.7)", backdropFilter: "blur(6px)" }}
            >
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.85, opacity: 0 }}
                transition={{ type: "spring", duration: 0.35 }}
                className="bg-slate-800 border border-white/10 rounded-3xl p-8 w-full max-w-sm shadow-2xl text-center"
              >
                <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto mb-5 border border-red-500/20">
                  <AlertTriangle className="w-8 h-8 text-red-400" />
                </div>
                <h3 className="text-white font-black text-lg uppercase tracking-widest mb-2">End Session?</h3>
                <p className="text-white/50 text-xs font-bold uppercase tracking-widest mb-8">
                  This will mark the session as <span className="text-red-400">Completed</span> for you and the student.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowConfirm(false)}
                    disabled={ending}
                    className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white/60 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-white/10 transition-all disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmEnd}
                    disabled={ending}
                    className="flex-1 py-3 bg-red-500 hover:bg-red-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all shadow-lg shadow-red-500/30 disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {ending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Square className="w-4 h-4 fill-current" />}
                    {ending ? "Ending..." : "End Now"}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AnimatePresence>
  );
}
