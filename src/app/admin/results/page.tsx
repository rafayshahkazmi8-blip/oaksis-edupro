"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Search, Plus, Edit, Filter, BarChart3, Loader2, Trash2, CheckCircle, XCircle } from "lucide-react";
import SlideOverlay from "@/components/ui/SlideOverlay";
import api from "@/lib/api";
import toast from "react-hot-toast";

export default function AdminResults() {
  const [results, setResults] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<any>(null);
  const [submitting, setSubmitting] = useState(false);

  // Form state
  const [form, setForm] = useState({ student: "", course: "", score: "", examDate: "", status: "Draft" });

  const fetchAll = useCallback(async () => {
    try {
      setLoading(true);
      const [rRes, sRes, cRes] = await Promise.all([
        api.get("/results"),
        api.get("/admin/students"),
        api.get("/admin/courses"),
      ]);
      setResults(rRes.data);
      setStudents(sRes.data);
      setCourses(cRes.data);
    } catch (err) {
      toast.error("Failed to load results.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const openAdd = () => {
    setEditTarget(null);
    setForm({ student: "", course: "", score: "", examDate: "", status: "Draft" });
    setIsFormOpen(true);
  };

  const openEdit = (r: any) => {
    setEditTarget(r);
    setForm({
      student: r.student?._id || "",
      course: r.course?._id || "",
      score: r.score?.toString() || "",
      examDate: r.examDate ? new Date(r.examDate).toISOString().split("T")[0] : "",
      status: r.status || "Draft",
    });
    setIsFormOpen(true);
  };

  const handleSubmit = async () => {
    if (!form.student || !form.course || !form.score) {
      toast.error("Student, course and score are required.");
      return;
    }
    setSubmitting(true);
    try {
      if (editTarget) {
        const res = await api.put(`/results/${editTarget._id}`, form);
        setResults(prev => prev.map(r => r._id === editTarget._id ? res.data : r));
        toast.success("Result updated!");
      } else {
        const res = await api.post("/results", form);
        setResults(prev => [res.data, ...prev]);
        toast.success("Result added!");
      }
      setIsFormOpen(false);
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Failed to save result.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this result?")) return;
    try {
      await api.delete(`/results/${id}`);
      setResults(prev => prev.filter(r => r._id !== id));
      toast.success("Result deleted.");
    } catch {
      toast.error("Failed to delete.");
    }
  };

  const handlePublish = async (r: any) => {
    try {
      const res = await api.put(`/results/${r._id}`, { status: r.status === "Published" ? "Draft" : "Published" });
      setResults(prev => prev.map(x => x._id === r._id ? res.data : x));
      toast.success(res.data.status === "Published" ? "Published!" : "Set to Draft.");
    } catch {
      toast.error("Failed to update status.");
    }
  };

  const filtered = results.filter((r) => {
    const name = r.student?.name?.toLowerCase() || "";
    const course = r.course?.title?.toLowerCase() || "";
    const q = search.toLowerCase();
    const matchSearch = name.includes(q) || course.includes(q);
    const matchStatus = statusFilter === "All" || r.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalCount = results.length;
  const publishedCount = results.filter(r => r.status === "Published").length;
  const draftCount = results.filter(r => r.status === "Draft").length;

  const getGradeColor = (grade: string) => {
    if (grade?.startsWith("A")) return "bg-emerald-50 text-emerald-600 border-emerald-200";
    if (grade?.startsWith("B")) return "bg-blue-50 text-blue-600 border-blue-200";
    if (grade?.startsWith("C")) return "bg-amber-50 text-amber-600 border-amber-200";
    return "bg-red-50 text-red-600 border-red-200";
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-gray-900 mb-2 flex items-center gap-3">
            <FileText className="w-10 h-10 text-primary" /> Results & Grades
          </h1>
          <p className="text-gray-500">Manage student examination results</p>
        </div>
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          onClick={openAdd}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-primary-600 text-white font-bold rounded-xl shadow-lg shadow-primary/30 hover:shadow-xl transition-all">
          <Plus className="w-5 h-5" /> Add Result
        </motion.button>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Total Results", value: totalCount, icon: BarChart3 },
          { label: "Published", value: publishedCount, icon: CheckCircle },
          { label: "Draft", value: draftCount, icon: FileText },
        ].map((stat, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-xl transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-semibold mb-2">{stat.label}</p>
                <p className="text-3xl font-black text-gray-900">{stat.value}</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="space-y-4 bg-white rounded-2xl border border-gray-200 p-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input type="text" placeholder="Search by student name or course..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary/20" />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <div className="flex flex-wrap gap-2">
            {["All", "Published", "Draft"].map((status) => (
              <motion.button key={status} whileHover={{ scale: 1.05 }}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-lg font-bold text-sm transition-all border-2 ${
                  statusFilter === status
                    ? "bg-primary text-white border-primary shadow-lg"
                    : "bg-white border-gray-200 text-gray-600 hover:border-primary/30"
                }`}>
                {status}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Results Table */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
        className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all">
        {loading ? (
          <div className="flex items-center justify-center py-24 gap-3">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Loading Results...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-6 py-4 text-left text-xs font-black text-gray-600 uppercase">Student</th>
                  <th className="px-6 py-4 text-left text-xs font-black text-gray-600 uppercase">Course</th>
                  <th className="px-6 py-4 text-left text-xs font-black text-gray-600 uppercase">Score</th>
                  <th className="px-6 py-4 text-left text-xs font-black text-gray-600 uppercase">Grade</th>
                  <th className="px-6 py-4 text-left text-xs font-black text-gray-600 uppercase">Exam Date</th>
                  <th className="px-6 py-4 text-left text-xs font-black text-gray-600 uppercase">Status</th>
                  <th className="px-6 py-4 text-center text-xs font-black text-gray-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-20 text-center text-gray-400 font-bold text-sm">No results found.</td>
                    </tr>
                  ) : filtered.map((result, i) => (
                    <motion.tr key={result._id}
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }} transition={{ delay: i * 0.04 }}
                      className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-bold text-gray-900">{result.student?.name || "Unknown"}</p>
                        <p className="text-xs text-gray-400">{result.student?.email}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-gray-600">{result.course?.title || "N/A"}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-bold text-gray-900">{result.score}%</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-lg font-bold text-xs border ${getGradeColor(result.grade)}`}>
                          {result.grade}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-gray-600">{new Date(result.examDate).toLocaleDateString()}</p>
                      </td>
                      <td className="px-6 py-4">
                        <button onClick={() => handlePublish(result)}
                          className={`px-3 py-1 rounded-lg font-bold text-xs border cursor-pointer transition-all ${
                            result.status === "Published"
                              ? "bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100"
                              : "bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200"
                          }`}>
                          {result.status}
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-1">
                          <motion.button whileHover={{ scale: 1.1 }}
                            onClick={() => openEdit(result)}
                            className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-all">
                            <Edit className="w-4 h-4" />
                          </motion.button>
                          <motion.button whileHover={{ scale: 1.1 }}
                            onClick={() => handleDelete(result._id)}
                            className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition-all">
                            <Trash2 className="w-4 h-4" />
                          </motion.button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        )}
      </motion.div>

      {/* Add/Edit Form */}
      <SlideOverlay isOpen={isFormOpen} onClose={() => setIsFormOpen(false)}
        title={editTarget ? "Edit Result" : "Add Examination Result"}
        subtitle={editTarget ? "Modify existing result" : "Enter student score and generate grade automatically"}>
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-gray-900 mb-2">Student</label>
            <select value={form.student} onChange={e => setForm(f => ({ ...f, student: e.target.value }))}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-4 focus:ring-primary/20 appearance-none">
              <option value="">Select student...</option>
              {students.map(s => <option key={s._id} value={s._id}>{s.name} — {s.email}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-900 mb-2">Course</label>
            <select value={form.course} onChange={e => setForm(f => ({ ...f, course: e.target.value }))}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-4 focus:ring-primary/20 appearance-none">
              <option value="">Select course...</option>
              {courses.map(c => <option key={c._id} value={c._id}>{c.title}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-900 mb-2">Score (%)</label>
            <input type="number" min={0} max={100} placeholder="0-100"
              value={form.score} onChange={e => setForm(f => ({ ...f, score: e.target.value }))}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-4 focus:ring-primary/20" />
            {form.score && (
              <p className="text-xs text-gray-400 mt-1">Auto-grade: <span className="font-black text-primary">
                {Number(form.score) >= 90 ? "A+" : Number(form.score) >= 80 ? "A" : Number(form.score) >= 70 ? "B+" : Number(form.score) >= 60 ? "B" : Number(form.score) >= 50 ? "C" : "F"}
              </span></p>
            )}
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-900 mb-2">Exam Date</label>
            <input type="date" value={form.examDate} onChange={e => setForm(f => ({ ...f, examDate: e.target.value }))}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-4 focus:ring-primary/20" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-900 mb-2">Status</label>
            <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-4 focus:ring-primary/20 appearance-none">
              <option value="Draft">Draft</option>
              <option value="Published">Published</option>
            </select>
          </div>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            onClick={handleSubmit} disabled={submitting}
            className="w-full py-3 bg-gradient-to-r from-primary to-primary-600 text-white font-bold rounded-xl shadow-lg shadow-primary/30 mt-4 flex items-center justify-center gap-2 disabled:opacity-60">
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
            {editTarget ? "Update Result" : "Add Result"}
          </motion.button>
        </div>
      </SlideOverlay>
    </div>
  );
}
