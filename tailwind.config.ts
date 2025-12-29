import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark backgrounds
        dark: {
          primary: "#0a0a0a",
          secondary: "#111111",
          tertiary: "#1a1a1a",
        },
        // Light backgrounds
        light: {
          primary: "#ffffff",
          secondary: "#f9fafb",
          tertiary: "#f3f4f6",
        },
        // Neon blue palette
        neon: {
          blue: {
            light: "#00f0ff",
            DEFAULT: "#0099cc",
            dark: "#0066cc",
          },
          green: {
            light: "#39ff14",
            DEFAULT: "#00ff41",
            dark: "#00cc33",
          },
        },
        // Glass effect
        glass: {
          DEFAULT: "rgba(255, 255, 255, 0.05)",
          light: "rgba(255, 255, 255, 0.1)",
        },
        // Border color
        border: "rgba(255, 255, 255, 0.1)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      animation: {
        "glow-pulse": "glow-pulse 2s ease-in-out infinite alternate",
        "scanline": "scanline 8s linear infinite",
        "grid-pulse": "grid-pulse 3s ease-in-out infinite",
      },
      keyframes: {
        "glow-pulse": {
          "0%": {
            "text-shadow": "0 0 5px #00f0ff, 0 0 10px #00f0ff, 0 0 15px #00f0ff",
          },
          "100%": {
            "text-shadow": "0 0 10px #00f0ff, 0 0 20px #00f0ff, 0 0 30px #00f0ff, 0 0 40px #0099cc",
          },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        "grid-pulse": {
          "0%, 100%": { opacity: "0.1" },
          "50%": { opacity: "0.3" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        "neon-blue": "0 0 10px rgba(0, 240, 255, 0.5), 0 0 20px rgba(0, 153, 204, 0.3)",
        "neon-green": "0 0 10px rgba(57, 255, 20, 0.5), 0 0 20px rgba(0, 255, 65, 0.3)",
        "glow-blue": "0 0 20px rgba(0, 240, 255, 0.4)",
        "glow-green": "0 0 20px rgba(57, 255, 20, 0.4)",
      },
    },
  },
  plugins: [],
};

export default config;
