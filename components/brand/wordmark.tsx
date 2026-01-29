"use client";

import { cn } from "@/lib/utils";

interface WordmarkProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

const sizeClasses = {
  sm: "text-lg",
  md: "text-xl",
  lg: "text-2xl",
  xl: "text-3xl",
};

export function Wordmark({ className, size = "md" }: WordmarkProps) {
  return (
    <span
      className={cn(
        "font-extrabold tracking-[-0.04em] select-none lowercase",
        sizeClasses[size],
        className
      )}
      aria-label="madloca"
    >
      <span
        className="text-gradient drop-shadow-[0_0_10px_rgba(109,40,217,0.1)] group-hover:drop-shadow-[0_0_15px_rgba(109,40,217,0.2)] transition-all duration-500"
        style={{ background: "var(--gradient-mad)" }}
      >
        mad
      </span>
      <span
        className="text-gradient drop-shadow-[0_0_10px_rgba(34,197,94,0.1)] group-hover:drop-shadow-[0_0_15px_rgba(34,197,94,0.2)] transition-all duration-500"
        style={{ background: "var(--gradient-loca)" }}
      >
        loca
      </span>
    </span>
  );
}
