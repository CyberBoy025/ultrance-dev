"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface NameplateProps {
  name: string;
  degree: string;
  className?: string;
}

export default function Nameplate({ name, degree, className }: NameplateProps) {
  return (
    <motion.div
      className={cn("relative", className)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
    >
      {/* Glassmorphism card */}
      <div
        className="glass-card px-6 py-4 rounded-lg relative overflow-hidden"
        style={{
          borderTop: "2px solid rgba(0, 247, 255, 0.6)",
          boxShadow: "0 4px 20px rgba(0, 247, 255, 0.15), 0 0 0 1px rgba(0, 247, 255, 0.1)",
        }}
      >
        {/* Subtle glow effect */}
        <div
          className="absolute inset-0 rounded-lg"
          style={{
            background: "radial-gradient(circle at top, rgba(0, 247, 255, 0.1) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        
        {/* Scanline overlay */}
        <div
          className="absolute inset-0 rounded-lg overflow-hidden"
          style={{
            background: `
              repeating-linear-gradient(
                0deg,
                transparent,
                transparent 2px,
                rgba(0, 247, 255, 0.03) 2px,
                rgba(0, 247, 255, 0.03) 4px
              )
            `,
            pointerEvents: "none",
            mixBlendMode: "overlay",
          }}
        />
        
        {/* Content */}
        <div className="relative z-10 text-center">
          {/* Name */}
          <h3
            className="text-xl md:text-2xl font-bold mb-1"
            style={{ color: 'var(--accent)' }}
          >
            {name}
          </h3>
          
          {/* Degree */}
          <p className="text-sm md:text-base text-neon-green-light neon">
            {degree}
          </p>
        </div>
        
        {/* Animated scanline sweep */}
        <motion.div
          className="absolute inset-0 rounded-lg overflow-hidden"
          style={{
            background: "linear-gradient(to bottom, transparent, rgba(0, 247, 255, 0.15), transparent)",
            height: "30%",
            pointerEvents: "none",
          }}
          animate={{
            y: ["-30%", "130%"],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>
    </motion.div>
  );
}

