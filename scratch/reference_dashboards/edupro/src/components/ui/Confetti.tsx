"use client";

import React from "react";
import { motion } from "framer-motion";

interface ConfettiProps {
  trigger?: boolean;
  duration?: number;
}

const Confetti: React.FC<ConfettiProps> = ({ trigger = false, duration = 2000 }) => {
  const colors = ["#002366", "#FFD700", "#FF6B6B", "#4ECDC4", "#45B7D1"];
  
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    color: colors[Math.floor(Math.random() * colors.length)],
    size: Math.random() * 8 + 4,
    delay: Math.random() * 0.5,
  }));

  if (!trigger) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[1000] overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          initial={{ 
            x: particle.x + "vw", 
            y: "-10vh",
            rotate: 0,
            opacity: 1,
          }}
          animate={{
            y: "110vh",
            rotate: particle.id * 36,
            opacity: 0,
          }}
          transition={{
            duration: duration / 1000,
            delay: particle.delay,
            ease: "easeOut",
          }}
          style={{
            backgroundColor: particle.color,
            width: particle.size,
            height: particle.size,
            position: "absolute",
            left: particle.x + "vw",
          }}
          className="rounded-sm"
        />
      ))}
    </div>
  );
};

export default Confetti;
