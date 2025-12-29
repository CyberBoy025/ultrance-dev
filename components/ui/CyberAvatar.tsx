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
  size = 200,
  className,
}: CyberAvatarProps) {
  return (
    <motion.div
      className={cn("relative", className)}
      style={{ width: size, height: size }}
      whileHover={{ 
        scale: 1.05,
        rotate: [0, -2, 2, -2, 0],
        transition: { duration: 0.5 }
      }}
    >
      {/* Outer glow ring - animated pulse */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(0, 247, 255, 0.4) 0%, transparent 70%)",
          filter: "blur(12px)",
          zIndex: 1,
        }}
        animate={{
          opacity: [0.4, 0.7, 0.4],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Glass blur background ring */}
      <div
        className="absolute inset-0 rounded-full backdrop-blur-md border-2"
        style={{
          borderColor: "rgba(0, 247, 255, 0.5)",
          backgroundColor: "rgba(255, 255, 255, 0.05)",
          boxShadow: "0 0 30px rgba(0, 247, 255, 0.3)",
          zIndex: 2,
        }}
      />
      
      {/* Inner glow ring */}
      <div
        className="absolute inset-2 rounded-full border"
        style={{
          borderColor: "rgba(0, 247, 255, 0.6)",
          boxShadow: "inset 0 0 20px rgba(0, 247, 255, 0.3)",
          zIndex: 3,
        }}
      />
      
      {/* Profile image */}
      <div className="absolute inset-4 rounded-full overflow-hidden" style={{ zIndex: 4 }}>
        <Image
          src={src}
          alt={alt}
          width={size - 32}
          height={size - 32}
          className="w-full h-full object-cover rounded-full"
          priority
        />
      </div>
      
      {/* Inner pulse overlay */}
      <motion.div
        className="absolute inset-4 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(0, 247, 255, 0.15) 0%, transparent 70%)",
          zIndex: 5,
          pointerEvents: "none",
        }}
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </motion.div>
  );
}

