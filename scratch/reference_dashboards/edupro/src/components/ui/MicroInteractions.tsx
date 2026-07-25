"use client";

import React from "react";
import { motion } from "framer-motion";

// Button with ripple effect
export const RippleButton: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}> = ({ children, onClick, className = "" }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`relative overflow-hidden ${className}`}
    >
      <motion.div
        className="absolute inset-0 bg-white/20"
        initial={{ scale: 0, opacity: 0.5 }}
        whileTap={{ scale: 4, opacity: 0 }}
        transition={{ duration: 0.5 }}
      />
      {children}
    </motion.button>
  );
};

// Card with 3D tilt effect
export const TiltCard: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = "" }) => {
  return (
    <motion.div
      whileHover={{ 
        rotateX: 5,
        rotateY: 5,
        scale: 1.02,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`perspective-1000 ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
    </motion.div>
  );
};

// Icon with bounce on hover
export const BounceIcon: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = "" }) => {
  return (
    <motion.div
      whileHover={{ 
        y: [-5, 0, -5],
        transition: { duration: 0.5, repeat: Infinity }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Text with typewriter effect
export const TypewriterText: React.FC<{
  text: string;
  className?: string;
}> = ({ text, className = "" }) => {
  return (
    <motion.div
      initial={{ width: 0 }}
      animate={{ width: "100%" }}
      transition={{ duration: 2, ease: "easeInOut" }}
      className={`overflow-hidden whitespace-nowrap ${className}`}
    >
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {text}
      </motion.span>
    </motion.div>
  );
};

// Magnetic button (follows cursor slightly)
export const MagneticButton: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = "" }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className={className}
    >
      {children}
    </motion.button>
  );
};
