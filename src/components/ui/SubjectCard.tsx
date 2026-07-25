"use client";

import React from "react";
import { motion } from "framer-motion";

interface SubjectCardProps {
  title: string;
  description: string;
  code?: string;
  index?: number;
}

const SubjectCard: React.FC<SubjectCardProps> = ({ title, description, code, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="bg-white rounded-3xl p-8 shadow-xl border border-primary-100 hover:border-golden/50 hover:shadow-2xl hover:shadow-golden/10 transition-all duration-300 group"
    >
      {/* Heading */}
      <h3 className="text-2xl font-black text-primary-900 mb-4 tracking-tight group-hover:text-golden transition-colors">
        {title}
      </h3>
      
      {/* Horizontal Line */}
      <div className="w-full h-0.5 bg-gradient-to-r from-primary-900 via-golden to-primary-900 mb-4 opacity-60" />
      
      {/* Syllabus Code if provided */}
      {code && (
        <div className="inline-block px-4 py-2 bg-gradient-to-r from-primary-900 to-primary-800 rounded-lg mb-4 border border-golden/30">
          <span className="text-xs font-black text-golden uppercase tracking-wider">{code}</span>
        </div>
      )}
      
      {/* Description */}
      <p className="text-gray-600 text-sm leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
};

export default SubjectCard;
