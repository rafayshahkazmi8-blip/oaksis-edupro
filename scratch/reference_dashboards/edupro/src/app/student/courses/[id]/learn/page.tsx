"use client";

import React, { useState, useEffect } from "react";
import { 
  Play, CheckCircle, Lock, ChevronLeft, ChevronRight, 
  Menu, X, FileText, BrainCircuit, MessageSquare,
  Award, ArrowLeft, Loader2, Video, Clock, Download,
  ExternalLink, Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";

export default function CoursePlayer() {
  const { id } = useParams();
  const router = useRouter();
  const { dbUser } = useAuth();
  
  const [course, setCourse] = useState<any>(null);
  const [registration, setRegistration] = useState<any>(null);
  const [lessons, setLessons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeLessonIdx, setActiveLessonIdx] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<"video" | "text" | "assignment" | "quiz">("video");
  const [isGraduating, setIsGraduating] = useState(false);
  const [quizzes, setQuizzes] = useState<any[]>([]);
  const [updatingProgress, setUpdatingProgress] = useState(false);

  // New sequential state
  const [completedLessonStages, setCompletedLessonStages] = useState<Record<string, string[]>>({});

  useEffect(() => {
    fetchCourseData();
  }, [id]);

  const fetchCourseData = async () => {
    try {
      setLoading(true);
      const [regRes, quizRes] = await Promise.all([
        api.get(`/registrations`),
        api.get(`/quizzes/course/${id}`)
      ]);
      
      const reg = regRes.data.find((r: any) => r.course?._id === id);
      if (reg) {
        setRegistration(reg);
        setCourse(reg.course);
        const allLessons = reg.course.outline || [];
        setLessons(allLessons);
        setQuizzes(quizRes.data);
        
        // Determine initial active lesson based on progress
        const completedCount = Math.floor(((reg.progress || 0) / 100) * allLessons.length);
        setActiveLessonIdx(Math.min(completedCount, allLessons.length - 1));
      } else {
        toast.error("Enrollment verification failed.");
        router.push(`/student/courses/${id}`);
      }
    } catch (err) {
      toast.error("Failed to load course intelligence.");
    } finally {
      setLoading(false);
    }
  };

  const updateProgress = async (newIdx: number) => {
    try {
      setUpdatingProgress(true);
      const newProgress = Math.round(((newIdx + 1) / lessons.length) * 100);
      await api.patch(`/registrations/${registration._id}`, { progress: Math.max(registration.progress, newProgress) });
      setRegistration({ ...registration, progress: Math.max(registration.progress, newProgress) });
    } catch (err) {
      console.error("Progress update failed");
    } finally {
      setUpdatingProgress(false);
    }
  };

  const completeStage = (stage: string) => {
    const lessonId = lessons[activeLessonIdx]._id || activeLessonIdx.toString();
    const currentStages = completedLessonStages[lessonId] || [];
    if (!currentStages.includes(stage)) {
      setCompletedLessonStages({
        ...completedLessonStages,
        [lessonId]: [...currentStages, stage]
      });
    }

    // Auto-advance tabs
    if (stage === "video") setActiveTab("text");
    else if (stage === "text" && currentLesson.assignment) setActiveTab("assignment");
    else if ((stage === "text" || stage === "assignment") && quizzes.length > 0) setActiveTab("quiz");
    else if (stage === "quiz" || (stage === "text" && !currentLesson.assignment && quizzes.length === 0)) {
        if (activeLessonIdx < lessons.length - 1) {
            updateProgress(activeLessonIdx);
            setActiveLessonIdx(activeLessonIdx + 1);
            setActiveTab("video");
        } else {
            updateProgress(activeLessonIdx);
            toast.success("Curriculum Completed!");
        }
    }
  };

  const claimCertificate = async () => {
    try {
      setIsGraduating(true);
      const res = await api.post('/certificates/generate', { courseId: id });
      toast.success("Congratulations on your academic distinction!");
      window.location.href = `/student/certificates/${res.data._id}`;
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Graduation process failed.");
    } finally {
      setIsGraduating(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-6">
      <Loader2 className="w-12 h-12 text-primary animate-spin" />
      <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Loading Academic Environment...</p>
    </div>
  );

  const currentLesson = lessons[activeLessonIdx];
  const completedCount = Math.floor(((registration?.progress || 0) / 100) * lessons.length);
  
  const lessonId = currentLesson?._id || activeLessonIdx.toString();
  const stages = completedLessonStages[lessonId] || [];
  
  const isTabLocked = (tab: string) => {
    if (tab === "video") return false;
    if (tab === "text") return !stages.includes("video") && activeLessonIdx >= completedCount;
    if (tab === "assignment") return !stages.includes("text") && activeLessonIdx >= completedCount;
    if (tab === "quiz") return (currentLesson.assignment && !stages.includes("assignment")) && activeLessonIdx >= completedCount;
    return false;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-primary/5 text-slate-900 flex flex-col font-sans selection:bg-primary/10 selection:text-primary">
      {/* Enhanced Header */}
      <nav className="h-20 bg-white/80 backdrop-blur-xl border-b border-slate-200/50 flex items-center justify-between px-6 lg:px-8 z-[100] sticky top-0 shadow-lg shadow-slate-200/50">
        <div className="flex items-center gap-4 lg:gap-6">
          <Link href="/student/dashboard" className="w-10 h-10 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl flex items-center justify-center hover:from-primary hover:to-primary-600 hover:text-white transition-all group border border-slate-200 shadow-sm">
            <ChevronLeft className="w-5 h-5 text-slate-400 group-hover:text-white group-hover:-translate-x-0.5 transition-all" />
          </Link>
          <div className="flex flex-col">
            <span className="text-[8px] font-black text-primary uppercase tracking-[0.3em] mb-1">Academic Journey</span>
            <h1 className="text-sm lg:text-base font-black text-slate-900 uppercase tracking-wider truncate max-w-[200px] lg:max-w-md">
              {course?.title || "Classroom"}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3 lg:gap-4">
           <div className="hidden md:flex items-center gap-3 lg:gap-4 px-4 lg:px-5 py-2 bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl border border-primary/20">
             <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-primary-600 flex items-center justify-center text-white shadow-lg shadow-primary/30">
               <Award className="w-4 h-4" />
             </div>
             <div className="flex flex-col">
               <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Progress</span>
               <span className="text-xs lg:text-sm font-black text-primary">{registration?.progress || 0}%</span>
             </div>
           </div>

           {registration?.progress === 100 && (
              <button 
                onClick={claimCertificate}
                disabled={isGraduating}
                className="hidden sm:flex px-4 lg:px-6 py-2.5 bg-gradient-to-r from-primary to-primary-600 text-white rounded-xl text-[9px] lg:text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 hover:scale-105 transition-all flex items-center gap-2"
              >
                {isGraduating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Award className="w-4 h-4" />}
                Certificate
              </button>
           )}

           <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-10 h-10 bg-gradient-to-br from-slate-50 to-slate-100 text-slate-400 border border-slate-200 rounded-xl hover:from-primary hover:to-primary-600 hover:text-white flex items-center justify-center transition-all shadow-sm"
           >
             {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
           </button>
        </div>
      </nav>

      <div className="flex-1 flex overflow-hidden">
        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto bg-gradient-to-br from-slate-50 via-white to-primary/5 scroll-smooth custom-scrollbar">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 lg:py-12">
            
            {/* Enhanced Sequential Tabs */}
            <div className="flex items-center gap-2 mb-8 lg:mb-10 bg-white/80 backdrop-blur-xl p-1.5 rounded-2xl border border-slate-200/50 shadow-xl shadow-slate-200/50 w-fit overflow-x-auto">
                 {[
                   { id: "video", label: "Lecture", icon: Video },
                   { id: "text", label: "Notes", icon: FileText },
                   { id: "assignment", label: "Task", icon: Award, condition: currentLesson?.assignment },
                   { id: "quiz", label: "Quiz", icon: BrainCircuit, condition: quizzes.length > 0 }
                 ].map((tab) => {
                   if (tab.condition === false) return null;
                   const active = activeTab === tab.id;
                   const locked = isTabLocked(tab.id);
                   return (
                    <button 
                      key={tab.id}
                      disabled={locked}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`flex items-center gap-2 lg:gap-3 px-4 lg:px-6 py-2.5 lg:py-3 rounded-xl text-[9px] lg:text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                        active ? 'bg-gradient-to-r from-primary to-primary-600 text-white shadow-lg shadow-primary/30' : 
                        locked ? 'text-slate-300 cursor-not-allowed' : 'text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      {locked ? <Lock className="w-3 h-3 lg:w-3.5 lg:h-3.5" /> : <tab.icon className="w-3 h-3 lg:w-3.5 lg:h-3.5" />}
                      {tab.label}
                    </button>
                   );
                 })}
            </div>

            <AnimatePresence mode="wait">
              {activeTab === "video" && (
                <motion.div 
                  key="video"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6 lg:space-y-8"
                >
                    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl overflow-hidden shadow-2xl aspect-video relative group border border-slate-700">
                    {currentLesson?.videoUrl ? (
                      <video 
                        src={currentLesson.videoUrl.startsWith('http') 
                          ? currentLesson.videoUrl 
                          : `https://res.cloudinary.com/dbi8kszne/video/upload/${currentLesson.videoUrl.includes('/') ? '' : 'edupro/'}${currentLesson.videoUrl}${currentLesson.videoUrl.includes('.') ? '' : '.mp4'}`
                        } 
                        className="w-full h-full object-contain"
                        controls
                        controlsList="nodownload"
                        poster={course?.thumbnail}
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900">
                        <Video className="w-12 h-12 lg:w-16 lg:h-16 text-slate-700 mb-4" />
                        <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Video format unavailable</p>
                      </div>
                    )}
                  </div>

                  <div className="bg-white/80 backdrop-blur-xl p-6 lg:p-8 md:p-12 rounded-[2rem] border border-slate-200/50 shadow-xl shadow-slate-200/50 space-y-6">
                    <div className="flex items-center gap-3">
                       <span className="px-3 py-1.5 bg-gradient-to-r from-primary to-primary-600 text-white text-[9px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-primary/30">Module {activeLessonIdx + 1}</span>
                       <h2 className="text-2xl lg:text-3xl font-black text-slate-900 tracking-tight">{currentLesson?.title}</h2>
                    </div>
                    <p className="text-slate-500 text-sm lg:text-base font-medium leading-relaxed max-w-3xl">
                      {currentLesson?.description || "In this module, we explore the core functional principles and strategic frameworks essential for academic mastery."}
                    </p>
                    
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-100">
                        <div className="flex items-center gap-3">
                            {currentLesson?.pdfUrl && (
                                <a 
                                 href={currentLesson.pdfUrl.startsWith('http') 
                                   ? currentLesson.pdfUrl 
                                   : `https://res.cloudinary.com/dbi8kszne/raw/upload/${currentLesson.pdfUrl.includes('/') ? '' : 'edupro/'}${currentLesson.pdfUrl}${currentLesson.pdfUrl.includes('.') ? '' : '.pdf'}`
                                 }
                                 target="_blank"
                                 rel="noopener noreferrer"
                                 className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-emerald-50 to-emerald-100 text-emerald-600 rounded-xl text-[9px] font-black uppercase tracking-widest border border-emerald-200 hover:shadow-lg hover:shadow-emerald-200/50 transition-all"
                                >
                                    <Download className="w-3.5 h-3.5" /> PDF Materials
                                </a>
                            )}
                        </div>
                        <button 
                         onClick={() => completeStage("video")}
                         className="w-full sm:w-auto px-6 lg:px-8 py-3 bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-xl text-[9px] lg:text-[10px] font-black uppercase tracking-[0.15em] hover:from-primary hover:to-primary-600 transition-all flex items-center justify-center gap-2 shadow-xl shadow-slate-900/20 hover:shadow-primary/30"
                        >
                          Complete Lecture <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "text" && (
                <motion.div 
                  key="text"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white/80 backdrop-blur-xl rounded-[2rem] border border-slate-200/50 shadow-xl shadow-slate-200/50 p-6 lg:p-10 md:p-16"
                >
                  <div className="max-w-3xl mx-auto space-y-6 lg:space-y-8">
                    <div className="flex items-center gap-4 mb-6 lg:mb-8">
                       <div className="w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl flex items-center justify-center text-primary border border-primary/20">
                         <FileText className="w-6 h-6 lg:w-7 lg:h-7" />
                       </div>
                       <h3 className="text-xl lg:text-2xl font-black text-slate-900 uppercase tracking-tight">Lecture <span className="text-primary italic">Notes</span></h3>
                    </div>
                    
                    <div 
                      className="prose prose-slate max-w-none prose-p:text-slate-600 prose-p:leading-relaxed prose-strong:text-slate-900 prose-headings:text-slate-900"
                      dangerouslySetInnerHTML={{ 
                        __html: currentLesson.textContent?.includes('<') 
                          ? currentLesson.textContent 
                          : (currentLesson.textContent || "No supplemental notes for this lecture.").replace(/\n/g, '<br />') 
                      }} 
                    />

                    <div className="pt-8 lg:pt-12 mt-8 lg:mt-12 border-t border-slate-100 flex justify-end">
                       <button 
                        onClick={() => completeStage("text")}
                        className="px-8 lg:px-10 py-3 lg:py-4 bg-gradient-to-r from-primary to-primary-600 text-white rounded-xl text-[9px] lg:text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-primary/30 transition-all hover:shadow-2xl hover:shadow-primary/40 hover:scale-105"
                       >
                         Next Step: {currentLesson.assignment ? "Practical Task" : quizzes.length > 0 ? "Quiz" : "Next Lesson"}
                       </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "assignment" && (
                <motion.div 
                  key="assignment"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white/80 backdrop-blur-xl rounded-[2rem] border border-slate-200/50 shadow-xl shadow-slate-200/50 p-8 lg:p-12 md:p-20"
                >
                   <div className="max-w-2xl mx-auto">
                     <div className="flex items-center gap-4 lg:gap-5 mb-8 lg:mb-10">
                        <div className="w-14 h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl flex items-center justify-center text-amber-500 border border-amber-200 shadow-lg">
                          <Award className="w-7 h-7 lg:w-8 lg:h-8" />
                        </div>
                        <div>
                          <h3 className="text-2xl lg:text-3xl font-black text-slate-900 uppercase tracking-tight">Practical <span className="text-amber-500 italic">Task</span></h3>
                          <p className="text-[9px] lg:text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Application of core concepts</p>
                        </div>
                     </div>

                     <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-6 lg:p-8 rounded-2xl border border-slate-200 mb-8 lg:mb-10 shadow-sm">
                        <h4 className="text-base lg:text-lg font-black text-slate-900 mb-3">{currentLesson.assignment.title}</h4>
                        <p className="text-slate-600 text-sm lg:text-base font-medium leading-relaxed">{currentLesson.assignment.description}</p>
                     </div>

                     <div className="border-2 border-dashed border-slate-200 rounded-3xl p-8 lg:p-16 flex flex-col items-center text-center gap-4 lg:gap-6 group hover:border-primary/30 hover:bg-primary/5 transition-all cursor-pointer">
                        <div className="w-14 h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl flex items-center justify-center text-slate-300 group-hover:text-primary group-hover:scale-110 transition-all">
                          <Download className="w-7 h-7 lg:w-8 lg:h-8 rotate-180" />
                        </div>
                        <div>
                           <p className="text-base lg:text-lg font-black text-slate-900 mb-1">Submit Your Solution</p>
                           <p className="text-[9px] lg:text-[10px] font-bold text-slate-400 uppercase tracking-widest">PDF, DOCX or ZIP (Max 50MB)</p>
                        </div>
                        <button 
                          onClick={() => completeStage("assignment")}
                          className="w-full sm:w-auto px-10 lg:px-12 py-3 lg:py-4 bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-xl text-[9px] lg:text-[10px] font-black uppercase tracking-widest hover:from-primary hover:to-primary-600 transition-all shadow-xl shadow-slate-900/20 hover:shadow-primary/30"
                        >
                          Complete Task
                        </button>
                     </div>
                   </div>
                </motion.div>
              )}

              {activeTab === "quiz" && (
                <motion.div 
                  key="quiz"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 lg:space-y-8"
                >
                  <div className="text-center mb-8 lg:mb-12">
                     <h3 className="text-3xl lg:text-4xl font-black text-slate-900 uppercase tracking-tighter">Academic <span className="text-primary italic">Validation</span></h3>
                     <p className="text-[9px] lg:text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Neural Benchmarks for Module {activeLessonIdx + 1}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                    {quizzes.map((quiz) => (
                      <div key={quiz._id} className="bg-white/80 backdrop-blur-xl border border-slate-200/50 rounded-[2rem] p-6 lg:p-8 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:-translate-y-1 transition-all">
                        <div className="flex items-center gap-4 mb-6">
                          <div className="w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl flex items-center justify-center text-slate-900 border border-slate-200">
                            <BrainCircuit className="w-6 h-6 lg:w-7 lg:h-7" />
                          </div>
                          <div>
                            <h4 className="text-base lg:text-lg font-black text-slate-900 uppercase tracking-tight">{quiz.title}</h4>
                            <span className="text-[8px] lg:text-[9px] font-black text-slate-400 uppercase tracking-widest">Final Assessment</span>
                          </div>
                        </div>
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-100">
                           <div className="flex items-center gap-3 lg:gap-4 text-[8px] lg:text-[9px] font-black text-slate-400 uppercase tracking-widest">
                             <span className="flex items-center gap-1.5"><Clock className="w-3 h-3 lg:w-3.5 lg:h-3.5" /> 15m</span>
                             <span className="flex items-center gap-1.5"><CheckCircle className="w-3 h-3 lg:w-3.5 lg:h-3.5 text-emerald-500" /> Pass: 80%</span>
                           </div>
                           <Link 
                            href={`/student/quizzes/${quiz._id}`}
                            className="w-full sm:w-auto px-6 py-2.5 lg:px-6 lg:py-3 bg-gradient-to-r from-primary to-primary-600 text-white rounded-xl text-[9px] font-black uppercase tracking-widest shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 hover:scale-105 transition-all text-center"
                           >
                            Start
                           </Link>
                        </div>
                      </div>
                    ))}
                    {/* Fallback to advance if quiz is just a placeholder */}
                    <button 
                      onClick={() => completeStage("quiz")}
                      className="col-span-full py-4 text-slate-400 text-[9px] lg:text-[10px] font-black uppercase tracking-widest hover:text-primary transition-colors"
                    >
                      Skip Assessment & Advance →
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Enhanced Linear Sidebar */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div 
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 380, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              className="hidden lg:flex flex-col bg-white/80 backdrop-blur-xl border-l border-slate-200/50 overflow-hidden shadow-xl"
            >
              <div className="p-6 lg:p-8 border-b border-slate-200/50 bg-gradient-to-br from-slate-50 to-white">
                 <h3 className="text-[10px] lg:text-[11px] font-black text-slate-900 uppercase tracking-[0.2em] mb-1">Academic Map</h3>
                 <p className="text-[8px] lg:text-[9px] text-slate-400 font-bold uppercase tracking-widest">{lessons.length} Modules in Sequence</p>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
                 {lessons.map((lesson, i) => {
                   const active = activeLessonIdx === i;
                   const locked = i > completedCount;
                   const completed = i < completedCount;
                   return (
                     <button 
                      key={i}
                      disabled={locked}
                      onClick={() => { setActiveLessonIdx(i); setActiveTab("video"); }}
                      className={`w-full text-left p-4 lg:p-5 rounded-2xl transition-all border ${
                        active ? 'bg-gradient-to-r from-slate-900 to-slate-800 text-white border-slate-900 shadow-xl shadow-slate-900/20' : 
                        locked ? 'bg-white/50 text-slate-300 border-transparent opacity-50 cursor-not-allowed' : 
                        'bg-white/80 text-slate-600 border-slate-200/50 hover:bg-gradient-to-br hover:from-slate-50 hover:to-slate-100 hover:border-slate-300'
                      }`}
                     >
                       <div className="flex items-start gap-3 lg:gap-4">
                          <div className={`w-8 h-8 lg:w-9 lg:h-9 rounded-xl flex items-center justify-center shrink-0 border shadow-sm ${
                            active ? 'bg-gradient-to-br from-primary to-primary-600 border-primary text-white shadow-lg shadow-primary/30' : 
                            completed ? 'bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200 text-emerald-500' : 'bg-gradient-to-br from-slate-50 to-slate-100 border-slate-200 text-slate-400'
                          }`}>
                             {completed ? <CheckCircle className="w-4 h-4 lg:w-4.5 lg:h-4.5" /> : <span className="text-[10px] lg:text-[11px] font-black">{i + 1}</span>}
                          </div>
                          <div className="flex-1 min-w-0">
                             <p className={`text-[10px] lg:text-[11px] font-black uppercase tracking-tight truncate ${active ? 'text-white' : 'text-slate-900'}`}>{lesson.title}</p>
                             <div className="flex items-center gap-2 lg:gap-3 mt-1.5">
                                {locked ? (
                                  <span className="flex items-center gap-1 text-[7px] lg:text-[8px] font-black uppercase tracking-widest text-slate-300"><Lock className="w-2.5 h-2.5 lg:w-3 lg:h-3" /> Locked</span>
                                ) : (
                                  <span className="flex items-center gap-1 text-[7px] lg:text-[8px] font-black uppercase tracking-widest text-slate-400"><Clock className="w-2.5 h-2.5 lg:w-3 lg:h-3" /> 15 min</span>
                                )}
                             </div>
                          </div>
                       </div>
                     </button>
                   );
                 })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #cbd5e1; }
      `}</style>
    </div>
  );
}
