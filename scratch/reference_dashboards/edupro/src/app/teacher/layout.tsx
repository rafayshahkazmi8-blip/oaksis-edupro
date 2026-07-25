"use client";

import React, { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { NotificationCenter } from "@/components/ui/NotificationCenter";
import { useAuth } from "@/context/AuthContext";
import PageTransition from "@/components/ui/PageTransition";
import Slider from "@/components/ui/Slider";
import ProfileDropdown from "@/components/ui/ProfileDropdown";
import LocationTime from "@/components/ui/LocationTime";
import { Menu, GraduationCap, ShieldCheck, Camera, Video, Sparkles, Zap, PlayCircle, BookOpen, Users } from "lucide-react";
import OnboardingTour from "@/components/ui/OnboardingTour";

const teacherSteps = [
  {
    title: "Welcome to EduPro",
    description: "Your elite teaching journey begins here. This dashboard gives you a bird's eye view of your academic impact.",
    icon: <Zap className="w-10 h-10" />,
    color: "from-primary to-primary-600",
    href: "/teacher/dashboard"
  },
  {
    title: "Establish Your Brand",
    description: "Your faculty profile is your professional calling card. A high-quality bio and intro video are mandatory to unlock all features.",
    icon: <PlayCircle className="w-10 h-10" />,
    color: "from-violet-500 to-purple-600",
    href: "/teacher/profile"
  },
  {
    title: "Publish Curricula",
    description: "Launch your courses here. Once verified by our Super Admins, your content will be accessible to global learners.",
    icon: <BookOpen className="w-10 h-10" />,
    color: "from-emerald-500 to-teal-600",
    href: "/teacher/courses"
  },
  {
    title: "Manage Students",
    description: "Track enrollments, manage your student directory, and schedule 1-on-1 sessions through your student hub.",
    icon: <Users className="w-10 h-10" />,
    color: "from-amber-500 to-orange-600",
    href: "/teacher/students"
  }
];

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, dbUser, loading: authLoading, logout } = useAuth();
  const [sliderOpen, setSliderOpen] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/auth/login");
    } else if (!authLoading && user && !dbUser) {
      // User is logged into Firebase but dbUser is null
      // This might be a temporary API issue, don't redirect immediately
      // Let AuthContext handle the retry
      console.log("User logged in but dbUser null, waiting for profile...");
    } else if (!authLoading && dbUser && dbUser.role !== 'teacher') {
      // Role enforcement
      if (dbUser.role === 'student') {
        router.replace("/student/dashboard");
      } else if (['admin', 'superadmin', 'employee_admin'].includes(dbUser.role)) {
        router.replace("/admin/dashboard");
      } else {
        router.replace("/auth/login");
      }
    }
  }, [user, dbUser, authLoading, router]);

  const handleLogout = async () => {
    try {
      await logout();
      window.location.href = "/auth/login";
    } catch (e) {
      console.error("Signout failed:", e);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-6">
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 border-4 border-primary/20 rounded-full" />
            <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary animate-pulse" />
            </div>
          </div>
          <div className="text-center">
            <p className="text-[10px] font-black text-gray-900 uppercase tracking-[0.3em] mb-1">Authenticating Faculty</p>
            <p className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">Verifying Academic Standing...</p>
          </div>
        </div>
      </div>
    );
  }

  // Final authorization guard
  if (!dbUser || dbUser.role !== 'teacher') return null;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-white via-white to-primary-50/20">
      {/* Hamburger Button with Logo and Profile */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-xl border-b border-primary-100/80 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSliderOpen(true)}
              className="p-2 rounded-lg hover:bg-primary-50 transition-colors"
            >
              <Menu className="w-6 h-6 text-gray-700" />
            </button>
            <Link href="/teacher/dashboard" className="flex items-center">
              <div className="w-32 h-8 rounded-lg flex items-center justify-center overflow-hidden">
                <img src="/logo_dashboard.png" alt="EduPro" className="w-full h-full object-contain" />
              </div>
            </Link>
          </div>
          
          <div className="flex items-center gap-3">
            <LocationTime />
            <NotificationCenter portal="teacher" />
            <ProfileDropdown role="teacher" />
          </div>
        </div>
      </div>

      <Slider role="teacher" isOpen={sliderOpen} onClose={() => setSliderOpen(false)} />

      {/* ── Page Content ───────────────────────────────── */}
      <main className="flex-1 overflow-y-auto relative">
        <OnboardingTour 
          steps={teacherSteps} 
          tourKey="teacher_v2" 
          onComplete={() => console.log("Teacher Tour Finished")} 
        />
        <PageTransition>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            {children}
          </div>
        </PageTransition>

        {/* Profile Completion Overlay */}
        <AnimatePresence>
          {dbUser?.role === 'teacher' && !dbUser?.isProfileComplete && pathname !== "/teacher/profile" && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-white/80 backdrop-blur-md flex items-center justify-center p-6"
            >
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="max-w-lg w-full bg-white rounded-[2.5rem] border border-gray-100 shadow-2xl p-12 text-center"
              >
                <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-8">
                    <ShieldCheck className="w-10 h-10 text-primary" />
                </div>
                <h2 className="text-3xl font-black text-gray-900 mb-4 tracking-tight uppercase">Verification Checklist</h2>
                <p className="text-gray-500 font-medium mb-6 leading-relaxed">
                    To activate your faculty credentials, please complete the mandatory academic profile requirements.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-10">
                   <div className={`p-6 rounded-2xl border ${dbUser?.profilePicture ? 'bg-emerald-50 border-emerald-100' : 'bg-gray-50 border-gray-100 opacity-50'}`}>
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 overflow-hidden ${dbUser?.profilePicture ? 'bg-emerald-500 text-white' : 'bg-gray-200 text-gray-400'}`}>
                         {dbUser?.profilePicture ? (
                            <img src={dbUser.profilePicture} className="w-full h-full object-cover" alt="Verified" />
                         ) : (
                            <Camera className="w-5 h-5" />
                         )}
                      </div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-900 mb-1">Identity Image</p>
                      <p className={`text-[9px] font-bold uppercase ${dbUser?.profilePicture ? 'text-emerald-600' : 'text-gray-400'}`}>
                         {dbUser?.profilePicture ? 'Verified' : 'Pending'}
                      </p>
                   </div>
                   <div className={`p-6 rounded-2xl border ${dbUser?.introVideo ? 'bg-emerald-50 border-emerald-100' : 'bg-gray-50 border-gray-100 opacity-50'}`}>
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${dbUser?.introVideo ? 'bg-emerald-500 text-white' : 'bg-gray-200 text-gray-400'}`}>
                         <Video className="w-5 h-5" />
                      </div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-900 mb-1">Intro Video</p>
                      <p className={`text-[9px] font-bold uppercase ${dbUser?.introVideo ? 'text-emerald-600' : 'text-gray-400'}`}>
                         {dbUser?.introVideo ? 'Verified' : 'Pending'}
                      </p>
                   </div>
                </div>

                <button 
                    onClick={() => router.push("/teacher/profile")}
                    className="flex items-center justify-center gap-3 w-full py-4 bg-primary text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-primary/20 hover:bg-primary-600 transition-all active:scale-95"
                >
                    {dbUser?.profilePicture ? 'Complete Missing Steps' : 'Start Verification'} <Sparkles className="w-4 h-4" />
                </button>
                <button 
                  onClick={handleLogout}
                  className="mt-6 text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-primary transition-colors"
                >
                    Sign Out
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
