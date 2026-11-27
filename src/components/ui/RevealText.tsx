"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface RevealTextProps {
  text: string;
  className?: string;
  delay?: number;
  serifWords?: string[];
  repeat?: boolean;
  immediate?: boolean;
}

/**
 * Saf CSS GPU kelime bazlı metin girişi — Framer Motion yükü olmadan anında LCP ve 120 FPS akıcılık.
 */
export function RevealText({
  text,
  className,
  delay = 0,
  serifWords = [],
  repeat = false,
  immediate = false,
}: RevealTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (
      immediate ||
      (typeof window !== "undefined" &&
        (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ||
          typeof IntersectionObserver === "undefined"))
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
          if (!repeat) observer.unobserve(el);
        } else if (repeat) {
          setVisible(false);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate, repeat]);

  const words = text.split(" ");

  return (
    <span
      ref={ref}
      className={cn("inline-flex flex-wrap gap-x-[0.26em] gap-y-1", className)}
    >
      {words.map((word, index) => {
        const clean = word.replace(/[.,!?]/g, "");
        const isSerif = serifWords.includes(clean);
        const wordDelay = immediate ? 0 : delay + index * 0.035;
        return (
          <span
            key={`${word}-${index}`}
            className="overflow-hidden inline-block pb-1"
          >
            <span
              style={{
                opacity: visible ? 1 : 0,
                transform: visible
                  ? "translate3d(0, 0, 0)"
                  : "translate3d(0, 105%, 0)",
                transition: immediate
                  ? "none"
                  : `transform 0.62s cubic-bezier(0.16, 1, 0.3, 1) ${wordDelay}s, opacity 0.48s ease ${wordDelay}s`,
              }}
              className={cn(
                "inline-block",
                isSerif &&
                  "font-serif italic font-normal text-cobalt-bright tracking-normal pr-1"
              )}
            >
              {word}
            </span>
          </span>
        );
      })}
    </span>
  );
}
