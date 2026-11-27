"use client";

import { useLanguage } from "@/context/LanguageContext";

/**
 * Saf CSS GPU sonsuz şerit — sıfır JS requestAnimationFrame yükü.
 */
export function VelocityMarquee() {
  const { t } = useLanguage();
  const items = t.marquee;

  return (
    <div className="relative w-full overflow-hidden border-b border-line bg-white py-5 select-none pause-on-hover">
      <div className="flex w-max items-center gap-12 whitespace-nowrap animate-marquee will-change-transform">
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <div
            key={`${item.text}-${i}`}
            aria-hidden={i >= items.length ? true : undefined}
            className="flex items-center gap-12"
          >
            <span
              className={
                item.italic
                  ? "font-serif italic text-2xl sm:text-3xl text-cobalt-bright"
                  : "font-display text-lg sm:text-xl font-bold tracking-tight text-ink"
              }
            >
              {item.text}
            </span>
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ink/25" />
          </div>
        ))}
      </div>
    </div>
  );
}
