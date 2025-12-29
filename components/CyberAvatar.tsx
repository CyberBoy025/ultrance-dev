"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface CyberAvatarProps {
  src?: string;
  alt?: string;
  size?: number;
  className?: string;
}

export default function CyberAvatar({
  src = "/profile.JPG",
  alt = "Profile",
  size = 280,
  className,
}: CyberAvatarProps) {
  return (
    <motion.div
      className={cn("relative", className)}
      style={{ width: size, height: size }}
      initial={{ y: 0 }}
      animate={{
        y: [0, -8, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      whileHover={{
        rotate: [0, -2, 2, -2, 0],
        scale: 1.05,
        transition: { duration: 0.5 },
      }}
    >
      {/* Outer shadow */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          boxShadow: "0 20px 60px rgba(0, 247, 255, 0.2), 0 0 80px rgba(57, 255, 20, 0.15)",
          zIndex: 0,
        }}
      />
      
      {/* Outer neon blue glow ring - animated pulse */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(0, 247, 255, 0.4) 0%, transparent 70%)",
          filter: "blur(15px)",
          zIndex: 1,
        }}
        animate={{
          opacity: [0.4, 0.7, 0.4],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Outer neon green glow ring - animated pulse (offset) */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(57, 255, 20, 0.35) 0%, transparent 70%)",
          filter: "blur(15px)",
          zIndex: 2,
        }}
        animate={{
          opacity: [0.35, 0.6, 0.35],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      />
      
      {/* Glassmorphism background ring */}
      <div
        className="absolute inset-0 rounded-full backdrop-blur-md border-2"
        style={{
          borderColor: "rgba(0, 247, 255, 0.5)",
          backgroundColor: "rgba(255, 255, 255, 0.05)",
          boxShadow: "inset 0 0 40px rgba(0, 247, 255, 0.2), 0 0 40px rgba(57, 255, 20, 0.2)",
          zIndex: 3,
        }}
      />
      
      {/* Dual glow ring - blue */}
      <div
        className="absolute inset-2 rounded-full border"
        style={{
          borderColor: "rgba(0, 247, 255, 0.6)",
          boxShadow: "0 0 20px rgba(0, 247, 255, 0.4)",
          zIndex: 4,
        }}
      />
      
      {/* Dual glow ring - green */}
      <div
        className="absolute inset-3 rounded-full border"
        style={{
          borderColor: "rgba(57, 255, 20, 0.5)",
          boxShadow: "0 0 15px rgba(57, 255, 20, 0.3)",
          zIndex: 5,
        }}
      />
      
      {/* Profile image container */}
      <div className="absolute inset-4 rounded-full overflow-hidden" style={{ zIndex: 6 }}>
        <div className="relative w-full h-full">
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover rounded-full"
            priority
          />
        </div>
      </div>
      
      {/* Inner pulse glow overlay */}
      <motion.div
        className="absolute inset-4 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(0, 247, 255, 0.2) 0%, transparent 70%)",
          zIndex: 7,
          pointerEvents: "none",
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Hologram shimmer effect - appears on hover */}
      <motion.div
        className="absolute inset-0 rounded-full overflow-hidden"
        style={{
          background: "linear-gradient(120deg, transparent 30%, rgba(255, 255, 255, 0.1) 50%, transparent 70%)",
          zIndex: 8,
          pointerEvents: "none",
          opacity: 0,
        }}
        whileHover={{
          opacity: [0, 1, 0],
          x: ["-100%", "100%"],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Scanline overlay for hologram effect */}
      <div
        className="absolute inset-0 rounded-full overflow-hidden"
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
          zIndex: 9,
          pointerEvents: "none",
          mixBlendMode: "overlay",
        }}
      />
      
      {/* Animated scanline sweep */}
      <motion.div
        className="absolute inset-0 rounded-full overflow-hidden"
        style={{
          background: "linear-gradient(to bottom, transparent, rgba(0, 247, 255, 0.1), transparent)",
          height: "20%",
          zIndex: 10,
          pointerEvents: "none",
        }}
        animate={{
          y: ["-20%", "120%"],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </motion.div>
  );
}
