"use client";

export default function ScanlineEffect() {
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-blue-light/5 to-transparent animate-scanline h-screen"></div>
    </div>
  );
}
