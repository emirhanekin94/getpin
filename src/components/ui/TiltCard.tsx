"use client";

import { cn } from "@/lib/utils";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

/**
 * Sıfır mousemove setState — saf CSS GPU hover derinliği.
 */
export function TiltCard({ children, className }: TiltCardProps) {
  return (
    <div
      className={cn(
        "relative h-full transition-transform duration-300 ease-out hover:-translate-y-1.5",
        className
      )}
    >
      {children}
    </div>
  );
}
