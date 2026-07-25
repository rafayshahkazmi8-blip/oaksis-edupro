"use client";

import React from "react";
import { motion } from "framer-motion";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  color?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ size = "md", color = "#002366" }) => {
  const sizes = {
    sm: 24,
    md: 40,
    lg: 64,
  };

  return (
    <div className="flex items-center justify-center">
      <motion.div
        style={{
          width: sizes[size],
          height: sizes[size],
          borderColor: color,
          borderTopColor: "transparent",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="rounded-full border-4"
      />
    </div>
  );
};

export default LoadingSpinner;
