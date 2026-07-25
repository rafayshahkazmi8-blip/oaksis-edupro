"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface SuccessAnimationProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  text?: string;
}

const SuccessAnimation: React.FC<SuccessAnimationProps> = ({
  size = "md",
  showText = true,
  text = "Success!",
}) => {
  const sizes = {
    sm: 48,
    md: 64,
    lg: 96,
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.5, ease: "backOut" }}
        className="relative"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.4, ease: "backOut" }}
          className="absolute inset-0 bg-green-500/20 rounded-full"
        />
        <div
          className="relative bg-green-500 rounded-full flex items-center justify-center"
          style={{ width: sizes[size], height: sizes[size] }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, duration: 0.3 }}
          >
            <Check className="text-white" size={sizes[size] * 0.5} />
          </motion.div>
        </div>
      </motion.div>

      {showText && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.3 }}
          className="mt-4 text-green-600 font-bold text-lg"
        >
          {text}
        </motion.p>
      )}
    </div>
  );
};

export default SuccessAnimation;
