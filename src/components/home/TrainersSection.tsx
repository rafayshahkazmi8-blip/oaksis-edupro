"use client";

import React from "react";
import Link from "next/link";
import { Star, ArrowRight, Users, Trophy, Clock, ShieldCheck, Sparkles, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import { TEACHERS } from "@/lib/data";

const TrainersSection = () => {
  return (
    <section className="relative overflow-hidden py-28 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900">
      {/* Background glows */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-golden/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md text-golden rounded-xl text-[10px] font-black uppercase tracking-widest mb-5 border border-white/20"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>World Class Trainers</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4 leading-tight"
          >
            Learn from the{" "}
            <span className="text-golden">Best Experts</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-base leading-relaxed font-medium"
          >
            Our instructors are industry veterans, subject matter experts, and
            dedicated educators committed to your success worldwide.
          </motion.p>
        </div>

        {/* Trainer Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          {TEACHERS.slice(0, 3).map((trainer, index) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="group"
            >
              {/* Glass card */}
              <div className="relative rounded-[1.75rem] overflow-hidden border border-white/15 bg-white/5 backdrop-blur-xl shadow-2xl hover:bg-white/10 hover:border-white/25 transition-all duration-500">
                
                {/* Subtle inner glow on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-white/5 to-transparent rounded-[1.75rem] pointer-events-none" />

                {/* ── Image Area ── */}
                <div className="relative h-64 overflow-hidden">
                  <motion.img
                    src={trainer.image || undefined}
                    alt={trainer.name}
                    className="w-full h-full object-cover object-top"
                    whileHover={{ scale: 1.07 }}
                    transition={{ duration: 0.6 }}
                  />
                  {/* Dark gradient over image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-primary-900/30 to-transparent" />

                  {/* Verified badge - top right */}
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-emerald-500/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-emerald-400/30 shadow-lg">
                    <ShieldCheck className="w-3.5 h-3.5 text-white" />
                    <span className="text-[9px] font-black text-white uppercase tracking-widest">Verified</span>
                  </div>

                  {/* Specialty badge - top left */}
                  <div className="absolute top-4 left-4 bg-black/30 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-xl">
                    <span className="text-[9px] font-black text-white/90 uppercase tracking-wider">{trainer.specialty}</span>
                  </div>

                  {/* Rating pill - bottom left */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-white/15 backdrop-blur-xl px-4 py-2 rounded-xl border border-white/20 shadow-xl">
                    <Star className="w-3.5 h-3.5 text-golden fill-current" />
                    <span className="text-sm font-black text-white">{trainer.rating}</span>
                    <span className="text-[10px] text-white/60 font-semibold">
                      ({trainer.reviews.toLocaleString()})
                    </span>
                  </div>

                  {/* Students count - bottom right */}
                  <div className="absolute bottom-4 right-4 flex items-center gap-1.5 bg-primary/60 backdrop-blur-md px-3 py-2 rounded-xl border border-primary/40 shadow-lg">
                    <Users className="w-3.5 h-3.5 text-white/80" />
                    <span className="text-[10px] font-black text-white">{trainer.reviews.toLocaleString()}+</span>
                  </div>
                </div>

                {/* ── Body ── */}
                <div className="p-6 relative z-10">
                  {/* Name & Role */}
                  <div className="mb-5">
                    <h3 className="font-black text-white text-xl tracking-tight group-hover:text-golden transition-colors duration-300">
                      {trainer.name}
                    </h3>
                    <p className="text-[11px] font-bold text-golden/80 uppercase tracking-widest mt-1">{trainer.role}</p>
                  </div>

                  {/* Stats row */}
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className="flex items-center gap-2.5 bg-white/5 backdrop-blur-sm rounded-xl px-3 py-2.5 border border-white/10">
                      <div className="w-7 h-7 bg-primary/40 rounded-lg flex items-center justify-center flex-shrink-0 border border-primary/30">
                        <Clock className="w-3.5 h-3.5 text-white/80" />
                      </div>
                      <div>
                        <p className="text-[9px] font-black text-white/40 uppercase tracking-wider">Experience</p>
                        <p className="text-xs font-black text-white">{trainer.experience}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5 bg-white/5 backdrop-blur-sm rounded-xl px-3 py-2.5 border border-white/10">
                      <div className="w-7 h-7 bg-golden/20 rounded-lg flex items-center justify-center flex-shrink-0 border border-golden/30">
                        <BookOpen className="w-3.5 h-3.5 text-golden" />
                      </div>
                      <div>
                        <p className="text-[9px] font-black text-white/40 uppercase tracking-wider">Students</p>
                        <p className="text-xs font-black text-white">{trainer.reviews.toLocaleString()}+</p>
                      </div>
                    </div>
                  </div>

                  {/* Achievements */}
                  {trainer.achievements && trainer.achievements.length > 0 && (
                    <div className="mb-5 space-y-2">
                      {trainer.achievements.slice(0, 2).map((ach, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <Trophy className="w-3.5 h-3.5 text-golden flex-shrink-0" />
                          <span className="text-[10px] font-semibold text-white/60 truncate">{ach}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Footer CTA */}
                  <div className="pt-4 border-t border-white/10">
                    <Link
                      href={`/trainers/${trainer.id}`}
                      className="w-full flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md text-white border border-white/20 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-golden hover:border-golden hover:shadow-lg hover:shadow-golden/30 transition-all duration-300 active:scale-[0.98] group/btn"
                    >
                      View Profile
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-14 text-center"
        >
          <Link
            href="/trainers"
            className="group inline-flex items-center gap-3 px-10 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-golden hover:border-golden hover:shadow-xl hover:shadow-golden/20 transition-all duration-300 active:scale-95"
          >
            Meet All Instructors
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default TrainersSection;
