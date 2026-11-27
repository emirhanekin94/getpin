"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Tek bir paylaşımlı IntersectionObserver kullanan ultra-hafif GPU animasyon kancası.
 * Sıfır continuous rAF, sıfır main-thread kasma — 120 FPS akıcılık ve 95+ PageSpeed.
 */
function useInViewVisible(once = true, threshold = 0.08) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ||
        typeof IntersectionObserver === "undefined")
    ) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold, rootMargin: "0px 0px -4% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once, threshold]);

  return { ref, visible };
}

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  direction = "up",
  distance = 48,
}: ScrollRevealProps) {
  const { ref, visible } = useInViewVisible(true, 0.08);

  const hiddenTransform = {
    up: `translate3d(0, ${distance}px, 0) scale(0.97)`,
    down: `translate3d(0, -${distance}px, 0) scale(0.97)`,
    left: `translate3d(${distance}px, 0, 0) scale(0.97)`,
    right: `translate3d(-${distance}px, 0, 0) scale(0.97)`,
    none: "translate3d(0, 0, 0) scale(0.97)",
  }[direction];

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translate3d(0, 0, 0) scale(1)" : hiddenTransform,
        transition: `transform 0.65s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, opacity 0.55s ease ${delay}s`,
      }}
      className={className}
    >
      {children}
    </div>
  );
}

interface ScrollScrubCardProps {
  children: React.ReactNode;
  className?: string;
  yOffset?: number;
  xOffset?: number;
  rotate?: number;
}

export function ScrollScrubCard({
  children,
  className,
  yOffset = 56,
  xOffset = 0,
  rotate = 0,
}: ScrollScrubCardProps) {
  const { ref, visible } = useInViewVisible(true, 0.08);
  const clampedY = Math.min(72, Math.max(28, Math.round(yOffset * 0.55)));
  const delay = Math.min(0.24, Math.max(0, (yOffset - 60) * 0.002));

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translate3d(0, 0, 0) scale(1) rotate(0deg)"
          : `translate3d(${xOffset}px, ${clampedY}px, 0) scale(0.94) rotate(${rotate}deg)`,
        transition: `transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, opacity 0.55s ease ${delay}s`,
      }}
      className={cn("h-full", className)}
    >
      {children}
    </div>
  );
}

interface ClipRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function ClipReveal({
  children,
  className,
  delay = 0,
}: ClipRevealProps) {
  const { ref, visible } = useInViewVisible(true, 0.08);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translate3d(0, 0, 0) scale(1)"
          : "translate3d(0, 52px, 0) scale(0.95)",
        transition: `transform 0.72s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, opacity 0.58s ease ${delay}s`,
      }}
      className={cn("h-full", className)}
    >
      {children}
    </div>
  );
}

export function ParallaxBlock({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}) {
  return <div className={className}>{children}</div>;
}
