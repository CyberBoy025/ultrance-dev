"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}>
      <div className="text-center max-w-md glass-card p-8 rounded-xl">
        <h2 className="text-4xl font-bold mb-4 text-neon-blue-light neon">
          Something went wrong!
        </h2>
        <p className="mb-8" style={{ color: 'var(--muted)' }}>
          {error.message || "An unexpected error occurred"}
        </p>
        <button
          onClick={reset}
          className="px-6 py-3 bg-neon-blue-light text-dark-primary rounded-lg font-semibold hover:glow-blue transition-all"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

