"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  GraduationCap, Menu, X, ArrowRight, 
  Search, Sparkles, User, LogOut, LayoutDashboard,
  BookOpen, Zap, Award, Users, ChevronDown
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";

const Navbar = () => {
  const { user, dbUser, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [activeMenu, setActiveMenu] = useState<'courses' | null>(null);

  const courseCategories = [
    {
      icon: <BookOpen className="w-5 h-5" />,
      title: 'Languages',
      desc: 'Learn new languages',
      courses: ['German', 'Spanish', 'French', 'Arabic'],
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: 'Technology',
      desc: 'Master coding & development',
      courses: ['Python', 'JavaScript', 'Web Dev', 'Data Science'],
    },
    {
      icon: <Award className="w-5 h-5" />,
      title: 'Professional',
      desc: 'Career advancement courses',
      courses: ['Marketing', 'Business', 'Finance', 'Project Mgmt'],
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: 'OA-LEVEL',
      desc: 'School & exam preparation',
      courses: ['Math', 'Science', 'English', 'O-Levels'],
    },
  ];

  const handleLogout = async () => {
    await logout();
    toast.success("Successfully decommissioned session.");
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 border-b ${
          scrolled
            ? "bg-primary-900/95 backdrop-blur-2xl border-primary-700 py-2 shadow-[0_8px_40px_rgba(0,61,31,0.2)]"
            : "bg-gradient-to-b from-primary-900/90 to-primary-800/80 backdrop-blur-xl py-3 border-primary-700"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* ── Logo ── */}
            <Link href="/" className="flex items-center group relative z-10">
              <img
                src="/logo.png"
                alt="OAKSIS Academy"
                className="h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>

            {/* ── Desktop Navigation ── */}
            <div className={`hidden lg:flex items-center gap-1 transition-all duration-300 ${showSearch ? 'opacity-0 pointer-events-none' : ''}`}>
              <Link href="/" className="px-5 py-2 text-[11px] font-black uppercase tracking-[0.2em] text-white hover:text-golden transition-all duration-300 rounded-xl hover:bg-golden/10">Home</Link>
              
              {/* Courses Dropdown */}
              <div
                className="relative group"
                onMouseEnter={() => setActiveMenu('courses')}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <button className="px-5 py-2 text-[11px] font-black uppercase tracking-[0.2em] text-white hover:text-golden transition-all duration-300 rounded-xl hover:bg-golden/10 flex items-center gap-1">
                  Courses
                  <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform" />
                </button>

                {/* Megamenu */}
                <AnimatePresence>
                  {activeMenu === 'courses' && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 right-0 pt-4 z-50"
                    >
                      <div className="bg-primary-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-primary-700/50 p-8 w-[900px] grid grid-cols-4 gap-6">
                        {courseCategories.map((cat, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="group/cat cursor-pointer"
                          >
                            <div className="flex items-center gap-3 mb-4 p-3 rounded-lg group-hover/cat:bg-golden/5 transition-colors">
                              <div className="p-2 bg-golden/10 rounded-lg text-golden group-hover/cat:bg-golden group-hover/cat:text-white transition-all">
                                {cat.icon}
                              </div>
                              <div>
                                <h3 className="font-bold text-gray-900 text-sm">
                                  {cat.title}
                                </h3>
                                <p className="text-[11px] text-gray-500">
                                  {cat.desc}
                                </p>
                              </div>
                            </div>
                            <ul className="space-y-2 pl-3 border-l-2 border-transparent group-hover/cat:border-primary transition-colors">
                              {cat.courses.map((course) => (
                                <li key={course}>
                                  <Link
                                    href={`/categories/${cat.title.toLowerCase()}`}
                                    className="text-xs text-gray-600 hover:text-primary font-semibold transition-colors inline-flex items-center gap-1 group/link"
                                  >
                                    {course}
                                    <ArrowRight className="w-3 h-3 opacity-0 group-hover/link:opacity-100 group-hover/link:translate-x-1 transition-all" />
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link href="/trainers" className="px-5 py-2 text-[11px] font-black uppercase tracking-[0.2em] text-white hover:text-golden transition-all duration-300 rounded-xl hover:bg-golden/10">Trainers</Link>
              <Link href="/about" className="px-5 py-2 text-[11px] font-black uppercase tracking-[0.2em] text-white hover:text-golden transition-all duration-300 rounded-xl hover:bg-golden/10">About Us</Link>
              <Link href="/contact" className="px-5 py-2 text-[11px] font-black uppercase tracking-[0.2em] text-white hover:text-golden transition-all duration-300 rounded-xl hover:bg-golden/10">Contact</Link>
            </div>

            {/* ── Utilities ── */}
            <div className={`hidden lg:flex items-center gap-4 transition-all duration-300 ${showSearch ? 'opacity-0 pointer-events-none' : ''}`}>
              <button onClick={() => setShowSearch(true)} className="p-2 text-gray-300 hover:text-golden transition-colors duration-300 hover:bg-golden/10 rounded-xl"><Search className="w-5 h-5" /></button>
              <div className="h-8 w-[1px] bg-gray-200" />
              
              {user ? (
                <div className="flex items-center gap-4">
                  <Link href={`/${dbUser?.role || 'student'}/dashboard`} className="flex items-center gap-2 px-4 py-2 bg-golden/20 text-golden text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-golden hover:text-white hover:shadow-md hover:shadow-golden/10 transition-all duration-300">
                    <LayoutDashboard className="w-4 h-4" /> Command Center
                  </Link>
                  <Link href={`/${dbUser?.role || 'student'}/profile`} className="relative">
                    {dbUser?.profilePicture || dbUser?.profileImage ? (
                      <img 
                        src={dbUser.profilePicture || dbUser.profileImage} 
                        alt="Profile" 
                        className="w-10 h-10 rounded-xl object-cover border-2 border-primary/20 hover:border-primary transition-all"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                          (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                        }}
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-600 flex items-center justify-center text-white font-black text-sm">
                        {dbUser?.name?.charAt(0) || user.email?.charAt(0) || 'U'}
                      </div>
                    )}
                  </Link>
                  <button onClick={handleLogout} className="p-2.5 text-gray-400 hover:text-rose-500 transition-colors duration-300 hover:bg-rose-50 rounded-xl">
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-4">
                  <Link href="/auth/login" className="text-[11px] font-black uppercase tracking-[0.2em] text-white hover:text-golden transition-colors duration-300">Sign In</Link>
                  <Link href="/auth/signup" className="bg-golden text-white px-8 py-3.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-golden/20 hover:bg-golden-600 hover:shadow-xl hover:shadow-golden/30 transition-all duration-300 active:scale-95">Get Started</Link>
                </div>
              )}
            </div>

            {/* ── Mobile Toggle ── */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2.5 text-white hover:text-golden bg-primary-900/50 hover:bg-golden/20 rounded-xl transition-all duration-300"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* ── Mobile Menu ── */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden bg-primary-900 border-t border-primary-700 shadow-2xl"
            >
              <div className="p-8 space-y-6">
                <Link href="/" onClick={() => setIsOpen(false)} className="block text-sm font-black uppercase tracking-widest text-white hover:text-golden transition-colors duration-300">Home</Link>
                <Link href="/courses" onClick={() => setIsOpen(false)} className="block text-sm font-black uppercase tracking-widest text-gray-900 hover:text-primary transition-colors duration-300">Courses</Link>
                <Link href="/trainers" onClick={() => setIsOpen(false)} className="block text-sm font-black uppercase tracking-widest text-gray-900 hover:text-primary transition-colors duration-300">Trainers</Link>
                <Link href="/about" onClick={() => setIsOpen(false)} className="block text-sm font-black uppercase tracking-widest text-gray-900 hover:text-primary transition-colors duration-300">About Us</Link>
                <Link href="/contact" onClick={() => setIsOpen(false)} className="block text-sm font-black uppercase tracking-widest text-gray-900 hover:text-primary transition-colors duration-300">Contact</Link>
                
                {user ? (
                  <div className="pt-8 border-t border-gray-50 space-y-4">
                    <Link href={`/${dbUser?.role || 'student'}/dashboard`} onClick={() => setIsOpen(false)} className="flex items-center justify-center py-4 bg-golden text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-golden/20 hover:bg-golden-600 transition-all duration-300">Dashboard</Link>
                    <button onClick={() => { handleLogout(); setIsOpen(false); }} className="w-full flex items-center justify-center py-4 border border-rose-100 text-rose-500 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-rose-50 transition-all duration-300">Sign Out</button>
                  </div>
                ) : (
                  <div className="pt-8 border-t border-gray-50 grid grid-cols-2 gap-4">
                    <Link href="/auth/login" onClick={() => setIsOpen(false)} className="flex items-center justify-center py-4 border border-gray-100 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-50 transition-all duration-300">Login</Link>
                    <Link href="/auth/signup" onClick={() => setIsOpen(false)} className="flex items-center justify-center py-4 bg-golden text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-golden/20 hover:bg-golden-600 transition-all duration-300">Join Free</Link>
                  </div>
                )}
              </div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* ── Search Overlay ── */}
      <AnimatePresence>
        {showSearch && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[200] bg-primary-900 flex flex-col items-center justify-center px-6"
          >
            <button onClick={() => setShowSearch(false)} className="absolute top-6 right-6 p-2 text-gray-400 hover:text-white transition-colors"><X className="w-6 h-6" /></button>
            
            <div className="w-full max-w-xl">
              <div className="text-center mb-6">
                <Link href="/" className="inline-flex items-center group">
                  <img
                    src="/logo.png"
                    alt="OAKSIS Academy"
                    className="h-12 w-auto object-contain rounded-lg transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
              </div>

              {/* Search Bar */}
              <div className="relative">
                <div className="flex items-center bg-primary-800/50 border-2 border-primary-700/50 rounded-full px-5 py-3 shadow-lg hover:shadow-xl transition-shadow focus-within:border-golden focus-within:shadow-golden/20">
                  <Search className="w-4 h-4 text-gray-400 mr-3" />
                  <input 
                    autoFocus
                    placeholder="Search courses, trainers, topics..."
                    className="flex-1 text-sm text-gray-900 placeholder:text-gray-400 bg-transparent focus:outline-none"
                  />
                  <button className="p-1.5 bg-golden text-white rounded-lg hover:bg-golden-600 transition-colors">
                    <Search className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Quick Links */}
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {["Math O-Level", "German A1", "Python", "IELTS"].map(tag => (
                  <button key={tag} className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-full text-xs text-gray-600 hover:bg-gray-100 hover:border-gray-300 hover:text-gray-900 transition-all">
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
    </>
  );
};

export default Navbar;
