"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowDown,
  Globe,
  TrendingUp,
  MapPin,
  Instagram,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { RevealText } from "@/components/ui/RevealText";
import { TiltCard } from "@/components/ui/TiltCard";
import { cn } from "@/lib/utils";

const HERO_ICONS = [Globe, TrendingUp, MapPin, Instagram];

export function Hero() {
  const { locale, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % t.hero.showcase.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [t.hero.showcase.length]);

  const current = t.hero.showcase[activeIndex];
  const Icon = HERO_ICONS[activeIndex] || Globe;

  return (
    <section
      id="ust"
      className="relative min-h-screen w-full pt-28 pb-20 px-5 sm:px-8 flex flex-col justify-between editorial-grid border-b border-line overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] w-[520px] h-[520px] rounded-full bg-cobalt-bright/[0.045] blur-[90px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        {/* Top Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-line text-xs font-mono text-slate">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cobalt-bright opacity-60" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cobalt-bright" />
            </span>
            <span className="uppercase tracking-[0.18em] text-ink font-medium">
              {t.hero.badge}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4">
            {t.hero.showcase.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="hover:text-cobalt-bright transition-colors"
              >
                {item.shortLabel}
              </Link>
            ))}
          </div>
        </div>

        {/* Main Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Column — Instant LCP Paint */}
          <div className="lg:col-span-7 space-y-8">
            <h1 className="font-display text-4xl sm:text-6xl xl:text-[4.65rem] font-extrabold leading-[1.05] tracking-[-0.035em] text-ink">
              <RevealText
                key={locale}
                text={t.hero.headline}
                serifWords={[...t.hero.serifWords]}
                immediate
              />
            </h1>

            <p className="max-w-xl text-base sm:text-lg text-slate leading-relaxed">
              {t.hero.descPrefix}{" "}
              <strong className="font-semibold text-ink">
                {t.hero.descWeb}
              </strong>
              {t.hero.descMid1}{" "}
              <strong className="font-semibold text-ink">{t.hero.descAds}</strong>
              ,{" "}
              <strong className="font-semibold text-ink">
                {t.hero.descMaps}
              </strong>{" "}
              {t.hero.descMid2}{" "}
              <strong className="font-semibold text-ink">
                {t.hero.descMeta}
              </strong>{" "}
              {t.hero.descSuffix}
            </p>

            {/* Quick Service Pill Links */}
            <div className="flex flex-wrap gap-2">
              {t.hero.showcase.map((item, idx) => {
                const PillIcon = HERO_ICONS[idx] || Globe;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="group inline-flex items-center gap-2 rounded-full bg-white border border-line px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-cobalt-bright hover:text-cobalt-bright transition-all"
                  >
                    <PillIcon className="w-3.5 h-3.5 text-cobalt-bright" />
                    <span>{item.shortLabel}</span>
                  </Link>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#referanslar"
                className="group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-sm sm:text-base font-semibold text-white transition-all duration-300 hover:bg-cobalt-bright hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(37,99,235,0.24)]"
              >
                <span>{t.hero.ctaPrimary}</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>

              <a
                href="#iletisim"
                className="inline-flex items-center gap-2 rounded-full bg-white border border-line px-7 py-4 text-sm sm:text-base font-semibold text-ink transition-all duration-300 hover:border-ink hover:-translate-y-0.5"
              >
                <span>{t.hero.ctaSecondary}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Showcase Deck */}
          <div className="lg:col-span-5">
            <TiltCard>
              <div className="rounded-3xl bg-white border border-line p-6 sm:p-8 shadow-[0_24px_65px_rgba(15,17,21,0.06)]">
                <div className="flex items-center justify-between gap-1.5 border-b border-line pb-4 mb-6">
                  {t.hero.showcase.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={cn(
                          "flex-1 py-2 text-xs font-mono uppercase tracking-wider rounded-xl transition-colors",
                          isActive
                            ? "bg-stone text-ink font-semibold"
                            : "text-slate hover:text-ink"
                        )}
                      >
                        0{idx + 1}
                      </button>
                    );
                  })}
                </div>

                <div className="min-h-[296px] flex flex-col justify-between">
                  <div
                    key={`${locale}-${current.id}`}
                    className="space-y-6 animate-[fadeSlideUp_0.35s_ease-out]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-cobalt-bright font-medium">
                        {current.tag}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cobalt-soft text-cobalt-bright">
                        <Icon className="w-5 h-5" />
                      </span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-[1.65rem] font-bold text-ink leading-snug">
                      {current.title}
                    </h2>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-2xl bg-canvas border border-line/80 p-4">
                        <p className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
                          {current.metric}
                        </p>
                        <p className="mt-1 text-xs text-slate">
                          {current.metricLabel}
                        </p>
                      </div>
                      <div className="rounded-2xl bg-canvas border border-line/80 p-4">
                        <p className="font-display text-2xl sm:text-3xl font-extrabold text-cobalt-bright">
                          {current.secondaryMetric}
                        </p>
                        <p className="mt-1 text-xs text-slate">
                          {current.secondaryLabel}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {current.previewItems.map((pill) => (
                        <span
                          key={pill}
                          className="rounded-full bg-stone/80 px-3 py-1 text-xs font-medium text-ink/80"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Pure CSS Auto-Advance Progress Bar */}
                  <div className="mt-6 h-[2px] w-full bg-line overflow-hidden rounded-full">
                    <div
                      key={`${locale}-${activeIndex}`}
                      className="h-full bg-cobalt-bright origin-left animate-[progressFill_4.5s_linear_forwards]"
                    />
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>

        {/* Bottom Architectural Bar */}
        <div className="mt-16 pt-6 border-t border-line flex items-center justify-between text-xs font-mono text-slate">
          <span>GETPINDİJİTAL.COM</span>
          <a
            href="#hizmetler"
            className="inline-flex items-center gap-2 text-ink hover:text-cobalt-bright transition-colors"
          >
            <span>{t.hero.scrollCue}</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
