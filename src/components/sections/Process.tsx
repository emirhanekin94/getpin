"use client";

import { useLanguage } from "@/context/LanguageContext";
import { RevealText } from "@/components/ui/RevealText";
import { ScrollReveal, ScrollScrubCard } from "@/components/ui/MotionPrimitives";

export function Process() {
  const { locale, t } = useLanguage();

  return (
    <section
      id="surec"
      className="relative py-24 md:py-32 px-5 sm:px-8 bg-canvas border-b border-line"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 mb-12 border-b border-line">
          <div className="max-w-2xl">
            <ScrollReveal distance={22}>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-bright block mb-3">
                {t.process.eyebrow}
              </span>
            </ScrollReveal>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink leading-[1.08]">
              <RevealText
                key={locale}
                text={t.process.headline}
                serifWords={[...t.process.serifWords]}
              />
            </h2>
          </div>
          <ScrollReveal delay={0.1} distance={24}>
            <p className="max-w-md text-sm sm:text-base text-slate leading-relaxed">
              {t.process.subtext}
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.process.steps.map((step, index) => (
            <ScrollScrubCard
              key={step.number}
              yOffset={64 + index * 24}
              rotate={index % 2 === 0 ? -1.2 : 1.2}
            >
              <div className="group h-full rounded-3xl bg-white border border-line p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:border-ink/30 hover:shadow-[0_24px_60px_rgba(15,17,21,0.08)]">
                <div>
                  <div className="flex items-center justify-between pb-6 mb-6 border-b border-line">
                    <span className="font-mono text-xs uppercase tracking-widest text-cobalt-bright font-semibold">
                      {t.process.stepLabel} {step.number}
                    </span>
                    <span className="font-serif italic text-2xl text-slate group-hover:text-cobalt-bright transition-colors">
                      {step.subtitle}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-ink leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-line flex flex-wrap gap-1.5">
                  {step.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-canvas border border-line px-2.5 py-1 font-mono text-[10px] text-ink/75"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollScrubCard>
          ))}
        </div>
      </div>
    </section>
  );
}
