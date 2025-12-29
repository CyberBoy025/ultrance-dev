import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface NeonTextProps {
  children: ReactNode;
  variant?: "blue" | "green";
  className?: string;
}

export default function NeonText({ children, variant = "blue", className }: NeonTextProps) {
  return (
    <span
      className={cn(
        "font-mono",
        variant === "blue" ? "text-neon-blue" : "text-neon-green",
        className
      )}
    >
      {children}
    </span>
  );
}
