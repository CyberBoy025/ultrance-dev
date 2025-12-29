import { Loader2, Shield } from "lucide-react";

export default function Loading() {
  return (
    <div className="fixed inset-0 bg-dark-primary flex items-center justify-center z-50">
      <div className="relative">
        {/* Animated background grid */}
        <div className="absolute inset-0 grid-pattern opacity-20"></div>
        
        {/* Loading content */}
        <div className="relative z-10 text-center">
          {/* Shield icon with animation */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-neon-blue-light/20 rounded-full blur-xl animate-pulse"></div>
              <Shield
                className="relative text-neon-blue-light animate-pulse"
                size={64}
                style={{
                  filter: "drop-shadow(0 0 20px rgba(0, 240, 255, 0.5))",
                }}
              />
            </div>
          </div>

          {/* Loading spinner */}
          <Loader2
            className="mx-auto text-neon-green-light animate-spin"
            size={48}
            style={{
              filter: "drop-shadow(0 0 10px rgba(57, 255, 20, 0.5))",
            }}
          />

          {/* Loading text */}
          <p className="mt-8 text-lg font-mono text-gray-400 animate-pulse">
            Loading...
          </p>

          {/* Progress dots */}
          <div className="flex justify-center gap-2 mt-4">
            <div className="w-2 h-2 bg-neon-blue-light rounded-full animate-bounce" style={{ animationDelay: "0s" }}></div>
            <div className="w-2 h-2 bg-neon-green-light rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
            <div className="w-2 h-2 bg-neon-blue-light rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}
