"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ClipReveal } from "@/components/ui/MotionPrimitives";

function AnimatedCounter({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let started = false;
    let raf = 0;

    const obs = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || started) return;
        started = true;
        obs.disconnect();

        const duration = 1100;
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(value * eased);
          if (t < 1) {
            raf = requestAnimationFrame(step);
          } else {
            setDisplay(value);
          }
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.4 }
    );

    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {decimals > 0 ? display.toFixed(decimals) : Math.round(display)}
      {suffix}
    </span>
  );
}

export function StatsAndTestimonials() {
  const { t } = useLanguage();

  return (
    <section className="relative py-24 md:py-28 bg-white border-b border-line overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 mb-20">
        <ClipReveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-line rounded-3xl border border-line bg-canvas overflow-hidden shadow-[0_18px_50px_rgba(15,17,21,0.04)]">
            {t.stats.map((stat) => (
              <div key={stat.label} className="p-7 sm:p-9 text-center">
                <p className="font-display text-4xl sm:text-5xl font-extrabold text-ink tracking-tight">
                  <AnimatedCounter
                    value={stat.value}
                    decimals={"decimals" in stat ? stat.decimals : 0}
                    prefix={"prefix" in stat ? stat.prefix : ""}
                    suffix={stat.suffix}
                  />
                </p>
                <p className="mt-2 text-xs sm:text-sm text-slate font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </ClipReveal>
      </div>

      <div className="relative pause-on-hover">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="flex w-max gap-6 animate-marquee">
          {[...t.testimonials, ...t.testimonials].map((item, idx) => (
            <div
              key={`${item.author}-${idx}`}
              aria-hidden={idx >= t.testimonials.length ? true : undefined}
              className="w-[320px] sm:w-[420px] shrink-0 rounded-3xl bg-canvas border border-line p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_45px_rgba(15,17,21,0.06)]"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-serif italic text-3xl text-cobalt-bright leading-none">
                    &ldquo;
                  </span>
                  <span className="rounded-full bg-cobalt-soft px-3 py-1 font-mono text-xs font-semibold text-cobalt-bright">
                    {item.metric}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-ink/90 leading-relaxed">
                  {item.quote}
                </p>
              </div>
              <p className="mt-5 pt-4 border-t border-line font-mono text-xs text-slate">
                {item.author}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
