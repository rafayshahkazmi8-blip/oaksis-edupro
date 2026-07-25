"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  X, 
  LayoutDashboard, 
  BookOpen, 
  Brain, 
  Users, 
  Calendar, 
  BarChart3,
  Target,
  GraduationCap as Cert,
  LogOut,
  Settings,
  User,
  Home
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface SliderProps {
  role: 'student' | 'teacher';
  isOpen: boolean;
  onClose: () => void;
}

const studentNavItems = [
  { label: "Dashboard", href: "/student/dashboard", icon: LayoutDashboard },
  { label: "Browse Courses", href: "/student/browse", icon: BookOpen },
  { label: "Quizzes", href: "/student/quizzes", icon: Brain },
  { label: "Certificates", href: "/student/certificates", icon: Cert },
  { label: "Appointments", href: "/student/appointments", icon: Calendar },
  { label: "Profile", href: "/student/profile", icon: User },
];

const teacherNavItems = [
  { label: "Overview", href: "/teacher/dashboard", icon: LayoutDashboard },
  { label: "Courses", href: "/teacher/courses", icon: BookOpen },
  { label: "Examinations", href: "/teacher/quizzes", icon: Brain },
  { label: "Academics", href: "/teacher/students", icon: Users },
  { label: "Schedule", href: "/teacher/appointments", icon: Calendar },
  { label: "Insights", href: "/teacher/analytics", icon: BarChart3 },
  { label: "Profile", href: "/teacher/profile", icon: User },
];

export default function Slider({ role, isOpen, onClose }: SliderProps) {
  const pathname = usePathname();
  const { dbUser, logout } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const navItems = role === 'student' ? studentNavItems : teacherNavItems;

  const isActive = (href: string) => {
    return pathname === href || (href !== `/${role}/dashboard` && pathname.startsWith(href));
  };

  const handleLogout = async () => {
    try {
      await logout();
      window.location.href = "/auth/login";
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  if (!mounted) return null;

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[150]"
          />
        )}
      </AnimatePresence>

      {/* Slider */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 left-0 z-[200] w-80 bg-white shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 bg-white p-6 border-b border-primary-100">
              <div className="flex items-center justify-between mb-6">
                <div className="text-primary font-black text-2xl tracking-tight">
                  OAKSIS
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  <X className="w-6 h-6 text-gray-500" />
                </motion.button>
              </div>
              <div className="flex items-center gap-3">
                {dbUser?.profileImage || dbUser?.profilePicture ? (
                  <img 
                    src={dbUser?.profileImage || dbUser?.profilePicture} 
                    alt="Profile" 
                    className="w-12 h-12 rounded-full object-cover border border-primary-100"
                  />
                ) : (
                  <div className="w-12 h-12 bg-primary-50 text-primary rounded-full flex items-center justify-center font-black text-sm border border-primary-100">
                    {dbUser?.name?.split(" ").map((n: string) => n[0]).join("").slice(0, 2).toUpperCase() || "U"}
                  </div>
                )}
                <div>
                  <p className="text-gray-900 font-black text-sm">{dbUser?.name || "User"}</p>
                  <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">{role === 'student' ? 'Student Portal' : 'Faculty Portal'}</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="p-4 space-y-2 overflow-y-auto h-[calc(100vh-200px)] scrollbar-hide">
              {navItems.map((item, index) => {
                const active = isActive(item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                        active
                          ? 'bg-gradient-to-r from-primary to-primary-600 text-white shadow-lg shadow-primary/20'
                          : 'text-gray-600 hover:bg-primary-50 hover:text-primary'
                      }`}
                    >
                      <item.icon className={`w-5 h-5 flex-shrink-0 ${active ? 'text-white' : 'text-gray-400'}`} />
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}

              <div className="h-px bg-gray-100 my-4" />

              {/* Bottom Actions */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navItems.length * 0.05 }}
                className="space-y-2"
              >
                <Link
                  href="/"
                  onClick={onClose}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm text-gray-600 hover:bg-primary-50 hover:text-primary transition-all"
                >
                  <Home className="w-5 h-5 text-gray-400" />
                  Back to Website
                </Link>
                
                <Link
                  href={`/${role}/settings`}
                  onClick={onClose}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm text-gray-600 hover:bg-primary-50 hover:text-primary transition-all"
                >
                  <Settings className="w-5 h-5 text-gray-400" />
                  Settings
                </Link>

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm text-rose-500 hover:bg-rose-50 transition-all"
                >
                  <LogOut className="w-5 h-5" />
                  Logout
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
