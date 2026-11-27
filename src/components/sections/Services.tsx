"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Globe,
  TrendingUp,
  MapPin,
  Instagram,
  ArrowUpRight,
  Check,
  Star,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { RevealText } from "@/components/ui/RevealText";
import {
  ScrollReveal,
  ClipReveal,
  ScrollScrubCard,
} from "@/components/ui/MotionPrimitives";
import { TiltCard } from "@/components/ui/TiltCard";
import { cn } from "@/lib/utils";

const SERVICE_ICONS: Record<string, typeof Globe> = {
  web: Globe,
  "google-ads": TrendingUp,
  "google-maps": MapPin,
  "meta-ads": Instagram,
};

function ServicePreviewIllustration({ activeId }: { activeId: string }) {
  if (activeId === "web") {
    return (
      <div className="rounded-2xl bg-canvas border border-line p-5">
        <div className="flex items-center justify-between border-b border-line pb-3 mb-4">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-cobalt-bright" />
          </div>
          <span className="font-mono text-[11px] text-slate">
            getpindijital.com
          </span>
          <span className="rounded-full bg-cobalt-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cobalt-bright">
            99 / 100
          </span>
        </div>
        <div className="space-y-3">
          <div className="h-3 w-2/5 rounded-full bg-cobalt-bright/25" />
          <div className="h-7 w-5/6 rounded-xl bg-ink/90" />
          <div className="h-3 w-2/3 rounded-full bg-ink/15" />
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="h-20 rounded-xl bg-white border border-line p-3 flex flex-col justify-between">
              <span className="text-[10px] font-mono text-slate">UI / UX</span>
              <span className="text-sm font-bold text-ink">Editorial</span>
            </div>
            <div className="h-20 rounded-xl bg-white border border-line p-3 flex flex-col justify-between">
              <span className="text-[10px] font-mono text-slate">STACK</span>
              <span className="text-sm font-bold text-cobalt-bright">
                Next.js Fast
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeId === "google-ads") {
    return (
      <div className="rounded-2xl bg-canvas border border-line p-5 space-y-4">
        <div className="flex items-center justify-between">
          <span className="rounded-md bg-cobalt-soft px-2.5 py-1 font-mono text-[10px] font-semibold text-cobalt-bright">
            Google Search • #1
          </span>
          <span className="font-mono text-xs font-bold text-ink">ROAS 4.8x</span>
        </div>

        <svg viewBox="0 0 280 90" className="w-full h-24 overflow-visible">
          <defs>
            <linearGradient id="cobaltGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 4 76 C 50 70, 75 54, 120 48 C 165 42, 195 25, 235 16 C 255 11, 266 8, 276 6 L 276 86 L 4 86 Z"
            fill="url(#cobaltGrad)"
          />
          <path
            d="M 4 76 C 50 70, 75 54, 120 48 C 165 42, 195 25, 235 16 C 255 11, 266 8, 276 6"
            fill="none"
            stroke="#2563EB"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="276" cy="6" r="5" fill="#2563EB" />
        </svg>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-white border border-line p-3">
            <p className="font-mono text-[10px] text-slate">CPC</p>
            <p className="text-base font-bold text-ink mt-0.5">-38%</p>
          </div>
          <div className="rounded-xl bg-white border border-line p-3">
            <p className="font-mono text-[10px] text-slate">CVR</p>
            <p className="text-base font-bold text-cobalt-bright mt-0.5">
              +165%
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (activeId === "google-maps") {
    return (
      <div className="rounded-2xl bg-canvas border border-line p-5 space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-line">
          <span className="font-mono text-[11px] font-semibold text-ink">
            Google Maps — Top 3
          </span>
          <span className="font-mono text-[10px] text-cobalt-bright">
            Local SEO
          </span>
        </div>

        <div className="rounded-xl bg-white border-2 border-cobalt-bright p-3.5 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cobalt-bright text-white">
              <MapPin className="w-4 h-4" />
            </span>
            <div>
              <p className="text-xs font-bold text-ink">#1 Your Business</p>
              <p className="text-[11px] text-slate">Maps • Web • Call</p>
            </div>
          </div>
          <span className="flex items-center gap-1 font-mono text-xs font-bold text-ink">
            4.9 <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          </span>
        </div>

        <div className="rounded-xl bg-white/70 border border-line p-3 flex items-center justify-between opacity-65">
          <span className="text-xs text-slate">#2 Competitor A</span>
          <span className="font-mono text-xs text-slate">4.3 ★</span>
        </div>
        <div className="rounded-xl bg-white/50 border border-line p-3 flex items-center justify-between opacity-45">
          <span className="text-xs text-slate">#3 Competitor B</span>
          <span className="font-mono text-xs text-slate">4.0 ★</span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-canvas border border-line p-5 space-y-4">
      <div className="flex items-center justify-between">
        <span className="rounded-md bg-cobalt-soft px-2.5 py-1 font-mono text-[10px] font-semibold text-cobalt-bright">
          Instagram & Meta Ads
        </span>
        <span className="font-mono text-xs text-emerald-700 font-semibold">
          ● LIVE
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {[
          { label: "Reach", val: "240K+" },
          { label: "Leads", val: "+1,420" },
          { label: "CTR", val: "4.8%" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl bg-white border border-line p-3 text-center"
          >
            <p className="font-display text-base font-extrabold text-ink">
              {item.val}
            </p>
            <p className="font-mono text-[10px] text-slate mt-0.5">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-white border border-line p-3.5 flex items-center justify-between">
        <span className="text-xs font-medium text-ink">
          Reels + Retargeting Funnel
        </span>
        <span className="font-mono text-xs font-bold text-cobalt-bright">
          3.9x ROAS
        </span>
      </div>
    </div>
  );
}

export function Services() {
  const { locale, t } = useLanguage();
  const [activeId, setActiveId] = useState<string>("web");
  const activeService =
    t.services.items.find((s) => s.id === activeId) || t.services.items[0];

  return (
    <section
      id="hizmetler"
      className="relative py-24 md:py-32 px-5 sm:px-8 border-b border-line bg-canvas"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 mb-10 border-b border-line">
          <div className="max-w-2xl">
            <ScrollReveal distance={22}>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-bright block mb-3">
                {t.services.eyebrow}
              </span>
            </ScrollReveal>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink leading-[1.08]">
              <RevealText
                key={locale}
                text={t.services.headline}
                serifWords={[...t.services.serifWords]}
              />
            </h2>
          </div>
          <ScrollReveal delay={0.1} distance={28}>
            <p className="max-w-md text-sm sm:text-base text-slate leading-relaxed">
              {t.services.subtext}
            </p>
          </ScrollReveal>
        </div>

        {/* 4-Service Selector Pills */}
        <ScrollReveal delay={0.12} distance={24} className="mb-12">
          <div className="flex flex-wrap items-center gap-2.5">
            {t.services.items.map((service) => {
              const Icon = SERVICE_ICONS[service.id] || Globe;
              const isSelected = service.id === activeId;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs sm:text-sm font-semibold border transition-all duration-200",
                    isSelected
                      ? "border-ink bg-ink text-white shadow-sm"
                      : "border-line bg-white text-ink hover:border-ink/40"
                  )}
                >
                  <Icon
                    className={cn(
                      "w-4 h-4",
                      isSelected ? "text-white" : "text-cobalt-bright"
                    )}
                  />
                  <span>{service.shortName}</span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 7 Cols: Smooth Pure-CSS Accordion Rows */}
          <div className="lg:col-span-7 divide-y divide-line border-y border-line">
            {t.services.items.map((service, idx) => {
              const isOpen = service.id === activeId;
              return (
                <ScrollScrubCard
                  key={service.id}
                  xOffset={-40}
                  yOffset={36 + idx * 12}
                >
                  <div
                    onMouseEnter={() => setActiveId(service.id)}
                    onClick={() => setActiveId(service.id)}
                    className={cn(
                      "cursor-pointer transition-colors duration-300 px-4 sm:px-6 py-6 sm:py-7",
                      isOpen ? "bg-white" : "hover:bg-white/60"
                    )}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4 sm:gap-6">
                        <span
                          className={cn(
                            "font-mono text-xs sm:text-sm font-semibold transition-colors",
                            isOpen ? "text-cobalt-bright" : "text-slate"
                          )}
                        >
                          {service.num}
                        </span>
                        <div>
                          <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">
                            {service.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate mt-0.5">
                            {service.subtitle}
                          </p>
                        </div>
                      </div>

                      <div
                        className={cn(
                          "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                          isOpen
                            ? "border-cobalt-bright bg-cobalt-bright text-white rotate-45"
                            : "border-line bg-white text-ink"
                        )}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>

                    <div
                      className={cn(
                        "grid transition-all duration-300 ease-out",
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <div className="overflow-hidden">
                        <div className="pt-5 pl-8 sm:pl-11 space-y-5">
                          <p className="text-sm sm:text-base text-slate leading-relaxed">
                            {service.description}
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {service.deliverables.map((item) => (
                              <div
                                key={item}
                                className="flex items-center gap-2 text-xs sm:text-sm font-medium text-ink"
                              >
                                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cobalt-soft text-cobalt-bright">
                                  <Check className="w-3 h-3" />
                                </span>
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                          <div className="pt-1">
                            <Link
                              href={`/hizmetler/${service.slug}`}
                              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cobalt-bright hover:underline"
                            >
                              <span>{t.services.inspectDetail}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollScrubCard>
              );
            })}
          </div>

          {/* Right 5 Cols */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <ClipReveal delay={0.08}>
              <TiltCard>
                <div className="rounded-3xl bg-white border border-line p-6 sm:p-8 shadow-[0_24px_60px_rgba(15,17,21,0.06)]">
                  <div
                    key={`${locale}-${activeService.id}`}
                    className="space-y-6 animate-[fadeSlideUp_0.32s_ease-out]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs uppercase tracking-wider text-cobalt-bright font-semibold">
                        {activeService.num} / {t.services.previewTag}
                      </span>
                      <span className="rounded-full bg-stone px-3 py-1 font-mono text-xs text-ink font-medium">
                        GETPIN Dijital
                      </span>
                    </div>

                    <ServicePreviewIllustration activeId={activeService.id} />

                    <div className="flex items-center justify-between pt-4 border-t border-line">
                      <div>
                        <p className="font-display text-3xl font-extrabold text-ink">
                          {activeService.statValue}
                        </p>
                        <p className="text-xs text-slate mt-0.5">
                          {activeService.statLabel}
                        </p>
                      </div>
                      <Link
                        href={`/hizmetler/${activeService.slug}`}
                        className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-white hover:bg-cobalt-bright transition-colors"
                      >
                        <span>{t.services.detailBtn}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </ClipReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
