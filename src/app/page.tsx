"use client";

import React from "react";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import FeaturedCourses from "@/components/home/FeaturedCourses";
import WhyChoose from "@/components/home/WhyChoose";
import TrainersSection from "@/components/home/TrainersSection";
import Testimonials from "@/components/home/Testimonials";
import Levels from "@/components/home/Levels";
import InteractivePaths from "@/components/home/InteractivePaths";
import { ParallaxShowcase } from "@/components/home/ParallaxShowcase";
import Footer from "@/components/layout/Footer";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const stats = [
  { label: "Active Students",   value: "50,000+" },
  { label: "Premium Courses",   value: "1,200+"  },
  { label: "Success Rating",    value: "4.9 / 5" },
  { label: "Elite Instructors", value: "150+"     },
];

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-primary-50">
      <Navbar />
      <Hero />

      {/* ── Stats Bar ───────────────────────────────────── */}
      <section className="bg-white border-y border-primary-100 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, scale: 1.05 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.3, ease: "easeOut" }}
                className="group relative bg-primary-50/50 backdrop-blur-sm border border-primary-100/50 rounded-2xl p-5 md:p-6 text-center hover:bg-primary hover:border-primary hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 cursor-pointer"
              >
                <div className="relative z-10">
                  <motion.p 
                    className="text-2xl md:text-3xl lg:text-4xl font-black text-primary group-hover:text-white tracking-tight mb-2 transition-colors duration-300"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {stat.value}
                  </motion.p>
                  <p className="text-[10px] md:text-xs text-gray-500 group-hover:text-white/80 font-semibold uppercase tracking-widest transition-colors duration-300">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <FeaturedCourses />
      <ParallaxShowcase />
      <InteractivePaths />
      <WhyChoose />
      <Levels />
      <TrainersSection />
      <Testimonials />

      {/* ── CTA Banner ──────────────────────────────────── */}
      <section className="section-container pb-20 md:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          whileHover={{ scale: 1.02 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-br from-primary via-primary-600 to-primary-700 rounded-3xl px-5 md:px-8 lg:px-16 py-8 md:py-12 lg:py-16 text-center overflow-hidden group shadow-2xl shadow-primary/30"
        >
          {/* Animated gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 animate-pulse pointer-events-none" />
          
          {/* Subtle diagonal tint */}
          <div className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: "repeating-linear-gradient(135deg, rgba(255,255,255,0.15) 0px, rgba(255,255,255,0.15) 1px, transparent 1px, transparent 32px)",
            }}
          />

          <div className="relative z-10 max-w-3xl mx-auto">
            <span className="inline-block px-4 md:px-5 py-1.5 bg-white/10 border border-white/20 text-white text-[10px] font-black uppercase tracking-widest rounded-full mb-6 md:mb-8">
              Limited Enrollment — Act Now
            </span>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-2xl md:text-4xl lg:text-6xl font-black text-white mb-4 md:mb-6 leading-tight tracking-tight"
            >
              Ready to Master Your <br className="hidden md:block" />
              <span className="text-white/80">Academic Destiny?</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-white/60 text-sm md:text-base lg:text-lg mb-8 md:mb-10 leading-relaxed max-w-2xl mx-auto"
            >
              Join 50,000+ elite students and gain exclusive
              access to top examiners and subject specialists — anywhere in the world.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto"
              >
                <Link
                  href="/auth/signup"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 md:px-10 py-3.5 md:py-4 bg-white text-primary rounded-xl font-bold text-xs md:text-sm hover:bg-white/95 transition-all shadow-xl shadow-black/30 relative overflow-hidden"
                >
                  <span className="relative z-10">Join Now — It&apos;s Free</span>
                  <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500" />
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto"
              >
                <Link
                  href="/courses"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 md:px-10 py-3.5 md:py-4 bg-white/15 backdrop-blur-md border-2 border-white/30 text-white rounded-xl font-bold text-xs md:text-sm hover:bg-white/25 hover:border-white/50 transition-all"
                >
                  <span className="relative z-10">Browse Courses</span>
                  <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
