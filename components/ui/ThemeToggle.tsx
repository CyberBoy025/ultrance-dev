"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { motion } from "framer-motion";

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(true); // Default to dark mode

  useEffect(() => {
    setMounted(true);
    // Check current state of document and localStorage
    const savedTheme = localStorage.getItem("theme");
    const isDarkMode = document.documentElement.classList.contains("dark");
    
    if (savedTheme) {
      setIsDark(savedTheme === "dark");
      // Sync with document if needed
      if (savedTheme === "dark" && !isDarkMode) {
        document.documentElement.classList.add("dark");
      } else if (savedTheme === "light" && isDarkMode) {
        document.documentElement.classList.remove("dark");
      }
    } else {
      // Default to dark for cyber theme
      setIsDark(true);
      if (!isDarkMode) {
        document.documentElement.classList.add("dark");
      }
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    // Apply theme class to document
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark, mounted]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  if (!mounted) {
    return null; // Prevent hydration mismatch
  }

  return (
    <button
      onClick={toggleTheme}
      className="relative p-2 glass-card rounded-lg hover:glow-blue transition-all group"
      aria-label="Toggle theme"
    >
      <motion.div
        initial={false}
        animate={{ rotate: isDark ? 0 : 180 }}
        transition={{ duration: 0.3 }}
      >
        {isDark ? (
          <Moon className="text-neon-blue-light" size={20} />
        ) : (
          <Sun className="text-neon-green-light" size={20} />
        )}
      </motion.div>
    </button>
  );
}
