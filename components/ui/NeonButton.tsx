"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface NeonButtonProps {
  children: ReactNode;
  variant?: "blue" | "green" | "outline-blue" | "outline-green";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  href?: string;
}

export default function NeonButton({
  children,
  variant = "blue",
  className,
  onClick,
  type = "button",
  disabled = false,
  href,
}: NeonButtonProps) {
  const baseClasses = "px-6 py-3 rounded-lg font-semibold transition-all duration-300 relative overflow-hidden";
  
  const variantClasses = {
    blue: "bg-neon-blue-light text-dark-primary hover:glow-blue",
    green: "bg-neon-green-light text-dark-primary hover:glow-green",
    "outline-blue": "glass border-2 border-neon-blue-light text-neon-blue-light hover:bg-neon-blue-light/10 hover:glow-blue",
    "outline-green": "glass border-2 border-neon-green-light text-neon-green-light hover:bg-neon-green-light/10 hover:glow-green",
  };

  const content = (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(baseClasses, variantClasses[variant], className, disabled && "opacity-50 cursor-not-allowed")}
      whileHover={!disabled ? { scale: 1.05 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
    >
      {/* Animated glow effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        animate={{
          x: ["-100%", "100%"],
        }}
        transition={{
          repeat: Infinity,
          duration: 3,
          ease: "linear",
        }}
        style={{ width: "50%" }}
      />
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={cn(baseClasses, variantClasses[variant], className, "inline-block text-center cursor-pointer")}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          animate={{
            x: ["-100%", "100%"],
          }}
          transition={{
            repeat: Infinity,
            duration: 3,
            ease: "linear",
          }}
          style={{ width: "50%" }}
        />
        <span className="relative z-10 flex items-center justify-center gap-2">
          {children}
        </span>
      </motion.a>
    );
  }

  return content;
}
