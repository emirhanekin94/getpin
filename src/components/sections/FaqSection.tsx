"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { RevealText } from "@/components/ui/RevealText";
import { ScrollReveal, ScrollScrubCard } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

const FAQ_DATA = {
  tr: {
    eyebrow: "SIK SORULAN SORULAR (SEO & GEO)",
    headline: "Aklınızdaki tüm sorulara net yanıtlar.",
    serifWords: ["net"],
    subtext:
      "Web sitesi kurulumu, Google Ads, Google Haritalar SEO ve Instagram reklam süreçlerimiz hakkında en çok merak edilenler.",
    items: [
      {
        q: "GETPIN Dijital hangi dijital ajans hizmetlerini sunuyor?",
        a: "GETPIN Dijital; özel tasarım modern web sitesi kurulumu, yüksek ROAS odaklı Google Ads yönetimi, Google Haritalar yerel SEO optimizasyonu ve Instagram & Meta reklam yönetimi hizmetlerini tek çatı altında sunar.",
      },
      {
        q: "Kurumsal web sitesi kurulumu ne kadar sürer ve Google SEO uyumlu olur mu?",
        a: "Proje kapsamına göre ortalama 7 ile 15 iş günü içinde teslim edilir. Tüm web sitelerimiz Next.js altyapısıyla yüksek hız, teknik SEO, Schema.org yapısal veri ve yapay zeka arama motoru (GEO) uyumluluğuyla hazırlanır.",
      },
      {
        q: "Google Haritalar SEO ile işletmem ne zaman üst sıralara çıkar?",
        a: "Google İşletme Profili optimizasyonu, bölgesel anahtar kelime kurgusu ve itibar stratejisi uygulandıktan sonra sektör rekabetine bağlı olarak ilk 3–6 hafta içinde görüntülenme, telefon araması ve yol tarifi artışları başlar.",
      },
      {
        q: "Google Ads ve Instagram Meta reklamlarında bütçe nasıl yönetilir?",
        a: "Tüm reklam hesapları doğrudan sizin mülkiyetinizde açılır. Negatif anahtar kelime koruması, Meta Pixel & Conversions API ve GTM dönüşüm takibi ile bütçe israfı engellenerek en yüksek ROAS hedeflenir.",
      },
      {
        q: "GETPIN Dijital hangi şehir ve ülkelerde hizmet veriyor?",
        a: "İstanbul, Ankara, İzmir, Bursa ve Antalya başta olmak üzere Türkiye'nin tüm illerinde; ayrıca Türkçe, İngilizce ve İspanyolca dillerinde uluslararası markalara hizmet veriyoruz.",
      },
    ],
  },
  en: {
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    headline: "Clear answers to every key question.",
    serifWords: ["Clear"],
    subtext:
      "Everything you need to know about our website development, Google Ads, Google Maps SEO, and Meta advertising workflows.",
    items: [
      {
        q: "What digital agency services does GETPIN Digital offer?",
        a: "GETPIN Digital provides custom high-speed website development, ROI-driven Google Ads management, Google Maps local SEO, and Instagram & Meta advertising under one roof.",
      },
      {
        q: "How long does website development take and is it SEO & AI-search ready?",
        a: "Most corporate and landing-page projects launch within 7 to 15 business days. Every site is engineered with Next.js for instant speed, technical SEO, Schema.org structured data, and GEO (AI search optimization).",
      },
      {
        q: "How quickly does Google Maps SEO show ranking improvements?",
        a: "Following full Google Business Profile optimization, local keyword structuring, and reputation strategy, most businesses see noticeable lifts in calls and direction clicks within 3 to 6 weeks.",
      },
      {
        q: "How are Google Ads and Meta Ads budgets managed?",
        a: "Ad accounts always stay under your full ownership. We deploy negative keyword protection, Meta Pixel + Conversions API, and GTM conversion tracking to maximize ROAS and eliminate wasted spend.",
      },
      {
        q: "Which regions and languages does GETPIN Digital serve?",
        a: "We serve businesses across all of Türkiye and international clients worldwide in Turkish, English, and Spanish.",
      },
    ],
  },
  es: {
    eyebrow: "PREGUNTAS FRECUENTES",
    headline: "Respuestas claras a todas tus dudas.",
    serifWords: ["claras"],
    subtext:
      "Todo lo que necesitas saber sobre creación de sitios web, Google Ads, Google Maps SEO y campañas en Instagram y Meta.",
    items: [
      {
        q: "¿Qué servicios ofrece GETPIN Digital?",
        a: "GETPIN Digital ofrece diseño y desarrollo de sitios web modernos, gestión de Google Ads, posicionamiento local en Google Maps SEO y publicidad en Instagram y Meta bajo un mismo techo.",
      },
      {
        q: "¿Cuánto tarda un sitio web y viene optimizado para SEO e IA?",
        a: "La entrega media es de 7 a 15 días hábiles según el alcance. Desarrollamos con Next.js para lograr máxima velocidad, SEO técnico, datos estructurados Schema.org y optimización GEO para buscadores de IA.",
      },
      {
        q: "¿En cuánto tiempo se ven resultados en Google Maps SEO?",
        a: "Tras optimizar el perfil de empresa, las palabras clave locales y la reputación, los primeros aumentos en llamadas y rutas suelen verse en 3 a 6 semanas.",
      },
      {
        q: "¿Cómo gestionan el presupuesto de Google Ads y Meta Ads?",
        a: "Las cuentas publicitarias son siempre de tu propiedad. Usamos palabras clave negativas, Meta Pixel + CAPI y seguimiento GTM para maximizar el retorno (ROAS).",
      },
      {
        q: "¿En qué ciudades y países trabajan?",
        a: "Trabajamos con empresas de toda Turquía y clientes internacionales en turco, inglés y español.",
      },
    ],
  },
} as const;

export function FaqSection() {
  const { locale } = useLanguage();
  const data = FAQ_DATA[locale];
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="sss"
      className="relative py-24 md:py-32 px-5 sm:px-8 bg-white border-b border-line"
    >
      <div className="mx-auto max-w-5xl">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <ScrollReveal distance={22}>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-bright block mb-3">
              {data.eyebrow}
            </span>
          </ScrollReveal>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink leading-[1.08]">
            <RevealText
              key={locale}
              text={data.headline}
              serifWords={[...data.serifWords]}
            />
          </h2>
          <ScrollReveal delay={0.1} distance={24}>
            <p className="mt-4 text-sm sm:text-base text-slate leading-relaxed">
              {data.subtext}
            </p>
          </ScrollReveal>
        </div>

        <div className="space-y-3.5">
          {data.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <ScrollScrubCard key={item.q} yOffset={48 + idx * 12}>
                <div
                  className={cn(
                    "rounded-3xl border transition-all duration-300 overflow-hidden",
                    isOpen
                      ? "bg-canvas border-ink/25 shadow-[0_14px_40px_rgba(15,17,21,0.05)]"
                      : "bg-white border-line hover:border-ink/20"
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-6 sm:px-8 py-5 sm:py-6 text-left"
                  >
                    <span className="font-display text-base sm:text-lg font-bold text-ink">
                      {item.q}
                    </span>
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                        isOpen
                          ? "bg-ink border-ink text-white rotate-45"
                          : "bg-canvas border-line text-ink"
                      )}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>

                  <div
                    id={`faq-panel-${idx}`}
                    className={cn(
                      "grid transition-all duration-300 ease-out",
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 sm:px-8 pb-6 text-sm sm:text-base text-slate leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollScrubCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
