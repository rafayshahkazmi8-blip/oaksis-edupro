"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { BarChart3, TrendingUp, Users, BookOpen, Award, Loader2, GraduationCap } from "lucide-react";
import api from "@/lib/api";
import toast from "react-hot-toast";

export default function AdminAnalytics() {
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await api.get("/admin/analytics");
        setAnalytics(res.data);
      } catch (err) {
        toast.error("Failed to load analytics.");
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
      <Loader2 className="w-10 h-10 text-primary animate-spin" />
      <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Synthesizing Platform Intelligence...</p>
    </div>
  );

  const metricCards = [
    { label: "Total Students", value: analytics?.totalStudents ?? 0, icon: Users, change: "Registered learners", color: "from-primary to-primary-600" },
    { label: "Total Teachers", value: analytics?.totalTeachers ?? 0, icon: GraduationCap, change: "Expert instructors", color: "from-emerald-500 to-teal-600" },
    { label: "Approved Courses", value: analytics?.totalCourses ?? 0, icon: BookOpen, change: "Live curriculum", color: "from-amber-500 to-orange-600" },
    { label: "Completion Rate", value: `${analytics?.completionRate ?? 0}%`, icon: TrendingUp, change: "Courses completed", color: "from-violet-500 to-purple-600" },
  ];

  const maxStudents = analytics?.monthlyData?.reduce((m: number, d: any) => Math.max(m, d.students), 1) || 1;
  const maxEnrollments = analytics?.monthlyData?.reduce((m: number, d: any) => Math.max(m, d.enrollments), 1) || 1;

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-black text-gray-900 mb-2 flex items-center gap-3">
          <BarChart3 className="w-10 h-10 text-primary" /> Platform Analytics
        </h1>
        <p className="text-gray-500">Real-time platform performance and growth metrics — live from database</p>
      </motion.div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metricCards.map((metric, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }} whileHover={{ y: -4, scale: 1.02 }}
            className={`relative bg-gradient-to-br ${metric.color} rounded-2xl p-6 border border-white/20 shadow-xl overflow-hidden group`}>
            <div className="absolute inset-0 bg-white/5 group-hover:bg-white/10 transition-colors" />
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg bg-white/20 mb-4">
                <metric.icon className="w-6 h-6 text-white" />
              </div>
              <p className="text-4xl font-black text-white mb-1">{metric.value}</p>
              <p className="text-white/70 text-[10px] font-black uppercase tracking-widest mb-1">{metric.label}</p>
              <p className="text-white/40 text-[9px] font-bold uppercase tracking-widest">{metric.change}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Total Enrollments", value: analytics?.totalRegistrations ?? 0, sub: "All-time registrations" },
          { label: "Completed Enrollments", value: analytics?.completedRegistrations ?? 0, sub: "Courses fully done" },
          { label: "Certificates Issued", value: analytics?.totalCertificates ?? 0, sub: "Credentials generated" },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.1 }}
            className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-xl transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-semibold mb-2">{s.label}</p>
                <p className="text-3xl font-black text-gray-900">{s.value}</p>
                <p className="text-xs text-gray-400 mt-1">{s.sub}</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-primary" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Student Growth */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-xl transition-all">
          <h2 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-2">
            <Users className="w-6 h-6 text-primary" /> New Students per Month
          </h2>
          <div className="space-y-4">
            {(analytics?.monthlyData || []).map((data: any, i: number) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1">
                  <p className="font-bold text-sm text-gray-900">{data.month}</p>
                  <p className="text-xs font-bold text-primary">{data.students} students</p>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(data.students / maxStudents) * 100}%` }}
                    transition={{ delay: 0.6 + i * 0.1, duration: 0.8 }}
                    className="h-full bg-gradient-to-r from-primary to-primary-600 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Enrollment Trend */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
          className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-xl transition-all">
          <h2 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-emerald-600" /> Course Enrollments per Month
          </h2>
          <div className="space-y-4">
            {(analytics?.monthlyData || []).map((data: any, i: number) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1">
                  <p className="font-bold text-sm text-gray-900">{data.month}</p>
                  <p className="text-xs font-bold text-emerald-600">{data.enrollments} enrollments</p>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(data.enrollments / maxEnrollments) * 100}%` }}
                    transition={{ delay: 0.7 + i * 0.1, duration: 0.8 }}
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Revenue Card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
        className="bg-gradient-to-br from-primary to-primary-700 rounded-2xl p-8 text-white shadow-2xl shadow-primary/30">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <p className="text-white/60 text-[10px] font-black uppercase tracking-widest mb-2">Total Platform Revenue</p>
            <p className="text-5xl font-black">PKR {(analytics?.totalRevenue || 0).toLocaleString()}</p>
            <p className="text-white/50 text-xs font-bold mt-2">Based on approved course prices × enrollments</p>
          </div>
          <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center">
            <TrendingUp className="w-10 h-10 text-white" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
