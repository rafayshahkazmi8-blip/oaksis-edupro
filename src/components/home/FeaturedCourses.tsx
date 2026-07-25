"use client";

import React from "react";
import UiverseCourseCard from "@/components/ui/UiverseCourseCard";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { COURSES } from "@/lib/data";
import api from "@/lib/api";

const FeaturedCourses = () => {
  const [courses, setCourses] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await api.get("/courses");
        setCourses(res.data.slice(0, 4));
      } catch (err) {
        console.error("Error fetching featured courses:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  return (
    <section className="section-container bg-primary-50 relative overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-golden/20 text-golden rounded-lg text-[10px] font-black uppercase tracking-widest mb-4 border border-golden/30 hover:bg-golden/30 hover:border-golden/50 transition-all duration-300">
            <Sparkles className="w-3 h-3" />
            Elite Curriculum
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
            World-Class <br />
            <span className="text-primary">Academic Excellence</span>
          </h2>
          <p className="mt-4 text-gray-600 text-base md:text-lg leading-relaxed">
            Direct access to top-tier O/A Level examiners and language experts
            from across the globe.
          </p>
        </div>
        <Link
          href="/courses"
          className="group inline-flex items-center gap-2 text-sm font-bold text-primary hover:translate-x-1 transition-transform duration-300"
        >
          Explore All Courses
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6 min-h-[400px]">
        {loading ? (
          Array(4).fill(0).map((_, i) => (
            <div key={i} className="bg-gray-50 rounded-3xl aspect-[3/4] animate-pulse border-2 border-gray-100" />
          ))
        ) : courses.map((course, i) => (
          <motion.div
            key={course._id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" }}
          >
            <UiverseCourseCard
              id={course._id}
              title={course.title}
              instructor={course.instructor}
              price={`PKR ${course.price?.toLocaleString()}`}
              rating={course.rating || 5.0}
              students={course.studentsCount || 0}
              image={course.thumbnail}
              level={course.level || "Beginner"}
              category={course.category}
              demoVideo={course.introVideoUrl}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedCourses;
