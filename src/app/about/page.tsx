"use client";

import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { 
  Users, Award, Globe, Target, ShieldCheck, 
  Sparkles, CheckCircle2, ArrowRight, BookOpen
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const AboutPage = () => {
  return (
    <main className="min-h-screen flex flex-col bg-primary-900 selection:bg-primary selection:text-white">
      <Navbar />

      {/* ── Hero Section with Video Background ── */}
      <section className="pt-36 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-primary-900 relative">
        <video
          src="/video_f17a7e97501e.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary-900/90" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-golden/20 text-golden rounded-xl text-[10px] font-black uppercase tracking-widest mb-6 border border-golden/30"
              >
                <Sparkles className="w-4 h-4" />
                <span className="text-golden">Pioneering Digital Education</span>
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-3xl md:text-6xl font-black text-white mb-6 tracking-tight leading-tight"
              >
                Architecting the <br />
                <span className="text-golden">Future of Learning</span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium"
              >
                We were founded on a singular vision: to democratize access to elite, expert-led academic training for high-achievers worldwide.
              </motion.p>
            </div>

            {/* Right Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="hidden lg:block relative"
            >
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/10 aspect-video">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200&h=800" 
                  alt="Our Vision" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-golden/5" />
              </div>
              {/* Badge bubble */}
              <div className="absolute -bottom-8 -right-8 bg-white border border-gray-100 p-6 rounded-2xl shadow-2xl flex items-center gap-4">
                <div className="w-12 h-12 bg-golden/10 border border-golden/30 rounded-xl flex items-center justify-center shadow-sm">
                  <Award className="w-6 h-6 text-golden" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Est. Quality</p>
                  <p className="text-xl font-black text-golden leading-none mt-1">Global Standard</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Content Sections ── */}
      <section className="py-32 bg-primary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
            {[
              { title: "Our Mission", desc: "To bridge the gap between regional curriculum and international excellence through expert guidance.", icon: Target },
              { title: "Global Impact", desc: "Empowering 50,000+ students across 25+ countries to achieve their academic dreams.", icon: Globe },
              { title: "Elite Faculty", desc: "Access to the top 1% of educators from Cambridge, Oxford, and Ivy League backgrounds.", icon: Users },
            ].map((card, i) => (
              <div key={i} className="p-10 rounded-[2rem] border border-primary-700/30 bg-primary-900/20 hover:border-golden/50 hover:bg-primary-900/40 hover:shadow-2xl transition-all group">
                <div className="w-14 h-14 bg-golden/20 rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform border border-golden/30">
                  <card.icon className="w-7 h-7 text-golden" />
                </div>
                <h3 className="text-xl font-black text-white mb-4 tracking-tight">{card.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed font-medium">{card.desc}</p>
              </div>
            ))}
          </div>


          {/* ── Courses Detail Section ── */}
          <div className="mb-32">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-golden/20 text-golden rounded-xl text-[10px] font-black uppercase tracking-widest mb-6 border border-golden/30"
              >
                <BookOpen className="w-4 h-4" />
                <span>What We Offer</span>
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tight leading-tight"
              >
                Courses Built for <span className="text-golden">Real Results</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-gray-300 text-lg max-w-2xl mx-auto font-medium leading-relaxed"
              >
                From language fluency to professional certifications — our curriculum is crafted by world-class educators to accelerate your growth.
              </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  category: "Languages",
                  emoji: "🌍",
                  color: "from-emerald-500/20 to-green-500/10",
                  border: "border-emerald-500/30",
                  accent: "text-emerald-400",
                  badge: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
                  description: "Master new languages with native-speaking instructors through immersive, culturally-rich curriculum designed for real-world fluency.",
                  highlights: ["German", "Spanish", "French", "Arabic", "Mandarin"],
                  stats: { label: "Languages Available", val: "10+" },
                  link: "/categories/languages",
                },
                {
                  category: "OA-Level",
                  emoji: "🎓",
                  color: "from-emerald-500/20 to-green-500/10",
                  border: "border-emerald-500/30",
                  accent: "text-emerald-400",
                  badge: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
                  description: "Comprehensive O & A-Level exam prep with structured past paper practice, expert tutors, and grade-focused study plans.",
                  highlights: ["Mathematics", "Physics", "Chemistry", "Biology", "English"],
                  stats: { label: "Subjects Covered", val: "20+" },
                  link: "/categories/oa-level",
                },
                {
                  category: "Professional",
                  emoji: "💼",
                  color: "from-emerald-500/20 to-green-500/10",
                  border: "border-emerald-500/30",
                  accent: "text-emerald-400",
                  badge: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
                  description: "Industry-recognized professional certifications to elevate your career in marketing, business, finance, and project management.",
                  highlights: ["Digital Marketing", "Business Strategy", "Finance", "Project Management (PMP)"],
                  stats: { label: "Certifications", val: "15+" },
                  link: "/categories/professional",
                },
                {
                  category: "Technology",
                  emoji: "💻",
                  color: "from-emerald-500/20 to-green-500/10",
                  border: "border-emerald-500/30",
                  accent: "text-emerald-400",
                  badge: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
                  description: "Hands-on technology training designed by industry professionals — from web development to data science and machine learning.",
                  highlights: ["Python", "JavaScript", "Web Development", "Data Science", "AI/ML"],
                  stats: { label: "Tech Courses", val: "25+" },
                  link: "/categories/technology",
                },
              ].map((cat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`group relative p-8 rounded-[2rem] border ${cat.border} bg-gradient-to-br ${cat.color} hover:scale-[1.02] hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden`}
                >
                  {/* Background glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-white/5 rounded-[2rem]" />

                  <div className="relative z-10">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center gap-4">
                        <div className={`w-14 h-14 rounded-2xl border ${cat.border} bg-white/5 flex items-center justify-center text-2xl shadow-lg`}>
                          {cat.emoji}
                        </div>
                        <div>
                          <span className={`inline-block px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border ${cat.badge} mb-1`}>
                            Category
                          </span>
                          <h3 className={`text-2xl font-black tracking-tight ${cat.accent}`}>{cat.category}</h3>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-black text-white">{cat.stats.val}</p>
                        <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{cat.stats.label}</p>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-300 text-sm leading-relaxed font-medium mb-6">
                      {cat.description}
                    </p>

                    {/* Highlights */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {cat.highlights.map((h, j) => (
                        <span key={j} className="px-3 py-1.5 bg-white/5 rounded-lg text-[10px] font-black text-gray-300 uppercase tracking-wider hover:bg-white/10 transition-colors">
                          {h}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <Link
                      href={cat.link}
                      className={`inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest ${cat.accent} hover:gap-3 transition-all`}
                    >
                      Explore Courses
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom CTA strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 p-8 rounded-[2rem] border border-primary-700/30 bg-primary-900/20"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-golden/20 border border-golden/30 rounded-xl flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-golden" />
                </div>
                <div>
                  <p className="text-white font-black text-lg">100% Verified & Expert-Led</p>
                  <p className="text-gray-400 text-sm font-medium">Every course is reviewed and taught by certified professionals</p>
                </div>
              </div>
              <Link
                href="/courses"
                className="flex-shrink-0 inline-flex items-center gap-3 bg-golden text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-golden-600 transition-all shadow-xl shadow-golden/20 active:scale-95 group"
              >
                Browse All Courses <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>

          <div className="bg-primary-800 rounded-[3rem] p-12 md:p-24 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-box-pattern opacity-[0.05] pointer-events-none" />
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="text-center lg:text-left">
                <h2 className="text-3xl md:text-5xl font-black mb-8 leading-tight tracking-tight">Ready to start your trajectory?</h2>
                <p className="text-white/60 text-lg mb-10 max-w-md mx-auto lg:mx-0 leading-relaxed font-medium">
                  Join the thousands of students already mastering their future.
                </p>
                <Link href="/courses" className="inline-flex items-center gap-3 bg-golden text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-golden-600 transition-all shadow-2xl shadow-golden/20 active:scale-95 group">
                  Get Started Now <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { label: "Active Students", val: "50k+" },
                  { label: "Elite Teachers", val: "250+" },
                  { label: "Average Grade", val: "A / A*" },
                  { label: "Countries", val: "25+" },
                ].map((stat, i) => (
                  <div key={i} className="p-8 bg-white/5 backdrop-blur-xl rounded-[2rem] border border-white/10 hover:bg-white/10 transition-colors">
                    <p className="text-3xl font-black mb-1">{stat.val}</p>
                    <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default AboutPage;
