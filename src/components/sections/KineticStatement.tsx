"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ClipReveal } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

const MANIFESTO = {
  tr: {
    eyebrow: "GETPIN DİJİTAL MANİFESTO",
    sentence:
      "İyi bir web sitesi sadece güzel görünmez; Google'da bulunur, haritalarda ilk sıraya yerleşir, reklamlardan gelen her tıklamayı gerçek müşteriye dönüştürür.",
    highlightWords: ["Google'da", "haritalarda", "müşteriye"],
    pillars: [
      { code: "SEO + GEO", label: "Google & Yapay Zeka Aramalarında Üst Sıra" },
      { code: "0.6 SN", label: "Next.js ile Anında Açılan Modern Mimari" },
      { code: "4.8x ROAS", label: "Veriye Dayalı Google & Meta Reklam Yönetimi" },
    ],
  },
  en: {
    eyebrow: "GETPIN DIGITAL MANIFESTO",
    sentence:
      "A great website does more than look sharp; it ranks on Google, leads local maps, and turns every ad click into a loyal paying customer.",
    highlightWords: ["Google,", "maps,", "customer."],
    pillars: [
      { code: "SEO + GEO", label: "Top Visibility on Google & AI Search Engines" },
      { code: "0.6 SEC", label: "Instant-Load Modern Next.js Architecture" },
      { code: "4.8x ROAS", label: "Data-Driven Google & Meta Ad Management" },
    ],
  },
  es: {
    eyebrow: "MANIFIESTO GETPIN DIGITAL",
    sentence:
      "Un gran sitio web no solo luce impecable; posiciona en Google, lidera los mapas locales y convierte cada clic publicitario en un cliente real.",
    highlightWords: ["Google,", "mapas", "cliente"],
    pillars: [
      { code: "SEO + GEO", label: "Máxima Visibilidad en Google e IA" },
      { code: "0.6 SEG", label: "Arquitectura Moderna Next.js Ultrarrápida" },
      { code: "4.8x ROAS", label: "Gestión Inteligente de Google y Meta Ads" },
    ],
  },
} as const;

export function KineticStatement() {
  const { locale } = useLanguage();
  const data = MANIFESTO[locale];
  const words = data.sentence.split(" ");
  const ref = useRef<HTMLParagraphElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setActive(entries[0].isIntersecting);
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="relative py-24 md:py-32 px-5 sm:px-8 bg-white border-b border-line overflow-hidden">
      <div className="mx-auto max-w-6xl space-y-14">
        <div className="space-y-6">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-cobalt-bright block">
            {data.eyebrow}
          </span>

          <p
            ref={ref}
            className="font-display text-3xl sm:text-5xl lg:text-[3.3rem] font-extrabold leading-[1.15] tracking-[-0.03em] text-ink"
          >
            {words.map((word, idx) => {
              const isHighlight = (
                data.highlightWords as readonly string[]
              ).includes(word);
              return (
                <span
                  key={`${locale}-${idx}`}
                  style={{
                    opacity: active ? 1 : 0.16,
                    transform: active
                      ? "translate3d(0, 0, 0)"
                      : "translate3d(0, 12px, 0)",
                    transition: `opacity 0.45s ease ${idx * 0.032}s, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${idx * 0.032}s`,
                  }}
                  className={cn(
                    "inline-block mr-[0.26em]",
                    isHighlight &&
                      "font-serif italic font-normal text-cobalt-bright"
                  )}
                >
                  {word}
                </span>
              );
            })}
          </p>
        </div>

        <ClipReveal>
          <div className="rounded-3xl bg-ink text-white p-7 sm:p-10 md:p-12 shadow-[0_24px_65px_rgba(15,17,21,0.14)]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10">
              {data.pillars.map((pillar, idx) => (
                <div
                  key={pillar.code}
                  className={cn("pt-6 md:pt-0", idx > 0 && "md:pl-8")}
                >
                  <p className="font-mono text-xs uppercase tracking-[0.22em] text-cobalt-bright font-semibold">
                    0{idx + 1} / {pillar.code}
                  </p>
                  <p className="mt-3 font-display text-lg sm:text-xl font-bold text-white leading-snug">
                    {pillar.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ClipReveal>
      </div>
    </section>
  );
}
