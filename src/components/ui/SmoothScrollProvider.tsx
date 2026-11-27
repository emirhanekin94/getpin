"use client";

import { useEffect, useRef } from "react";

/**
 * Sıfır scroll-jacking: 100% doğal, anlık tarayıcı scroll'u + pasif scroll listener ile üst ilerleme çubuğu.
 */
export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const updateBar = () => {
      if (barRef.current) {
        const scrollTop = window.scrollY;
        const max =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress = max > 0 ? Math.min(1, Math.max(0, scrollTop / max)) : 0;
        barRef.current.style.transform = `scaleX(${progress})`;
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateBar);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateBar();

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <div
        ref={barRef}
        aria-hidden="true"
        style={{ transform: "scaleX(0)" }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-cobalt-bright origin-left z-[90] pointer-events-none will-change-transform"
      />
      {children}
    </>
  );
}
