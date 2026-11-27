"use client";

import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  X,
  Monitor,
  Smartphone,
} from "lucide-react";
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";
import { RevealText } from "@/components/ui/RevealText";
import { ScrollReveal, ScrollScrubCard } from "@/components/ui/MotionPrimitives";
import { TiltCard } from "@/components/ui/TiltCard";
import { cn } from "@/lib/utils";

function ProjectVisual({
  project,
  compact = true,
}: {
  project: ProjectItem;
  compact?: boolean;
}) {
  if (project.image) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-stone">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
      </div>
    );
  }

  return (
    <div
      className="relative h-full w-full overflow-hidden p-5 sm:p-6 flex flex-col justify-between select-none"
      style={{ backgroundColor: project.surfaceTint }}
    >
      <div className="h-full w-full rounded-2xl bg-white border border-line/90 shadow-[0_12px_36px_rgba(15,17,21,0.06)] p-4 sm:p-5 flex flex-col justify-between transition-transform duration-500 ease-out group-hover:-translate-y-1">
        <div className="flex items-center justify-between border-b border-line pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-ink/15" />
            <span className="h-2 w-2 rounded-full bg-ink/15" />
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: project.accentColor }}
            />
          </div>
          <div className="rounded-full bg-canvas border border-line px-3 py-0.5 font-mono text-[10px] text-slate">
            {project.domainLabel}
          </div>
          <span className="font-mono text-[10px] text-slate">{project.year}</span>
        </div>

        <div className="my-auto py-3 space-y-3">
          <span
            className="inline-block rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white"
            style={{ backgroundColor: project.accentColor }}
          >
            {project.category}
          </span>

          <p
            className={cn(
              "font-display font-extrabold tracking-tight text-ink leading-snug",
              compact ? "text-lg sm:text-xl" : "text-2xl sm:text-3xl"
            )}
          >
            {project.title}
          </p>

          <div className="grid grid-cols-3 gap-2 pt-1">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl bg-canvas border border-line/80 p-2.5"
              >
                <p
                  className="font-display text-xs sm:text-sm font-extrabold"
                  style={{ color: project.accentColor }}
                >
                  {m.value}
                </p>
                <p className="text-[10px] text-slate truncate mt-0.5">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="h-1 w-full rounded-full bg-stone overflow-hidden">
          <div
            className="h-full w-2/3 rounded-full transition-all duration-500 group-hover:w-full"
            style={{ backgroundColor: project.accentColor }}
          />
        </div>
      </div>
    </div>
  );
}

export function Portfolio() {
  const { locale, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("Tümü");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile">(
    "desktop"
  );

  const filtered =
    activeCategory === "Tümü"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="referanslar"
      className="relative py-24 md:py-32 px-5 sm:px-8 bg-white border-b border-line"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header + Filter Row */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 pb-12 mb-14 border-b border-line">
          <div className="max-w-xl">
            <ScrollReveal distance={22}>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-bright block mb-3">
                {t.portfolio.eyebrow}
              </span>
            </ScrollReveal>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink leading-[1.08]">
              <RevealText
                key={locale}
                text={t.portfolio.headline}
                serifWords={[...t.portfolio.serifWords]}
              />
            </h2>
            <ScrollReveal delay={0.12} distance={22}>
              <p className="mt-4 text-sm sm:text-base text-slate">
                {t.portfolio.subtext}
              </p>
            </ScrollReveal>
          </div>

          {/* Single Row Category Filter Tabs */}
          <ScrollReveal delay={0.14} distance={24} className="shrink-0">
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-1 rounded-full bg-canvas border border-line p-1.5">
              {PROJECT_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={cn(
                      "px-3.5 py-2 text-xs sm:text-[13px] font-semibold rounded-full whitespace-nowrap transition-all duration-200",
                      isActive
                        ? "bg-ink text-white shadow-sm"
                        : "text-slate hover:text-ink"
                    )}
                  >
                    {t.portfolio.categories[category]}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((project, idx) => (
            <ScrollScrubCard
              key={project.id}
              yOffset={idx % 3 === 0 ? 64 : idx % 3 === 1 ? 92 : 120}
              rotate={idx % 3 === 0 ? -1.4 : idx % 3 === 2 ? 1.4 : 0}
            >
              <TiltCard>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} — ${project.domainLabel}`}
                  className="group h-full cursor-pointer rounded-3xl bg-canvas border border-line overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-ink/30 hover:shadow-[0_24px_60px_rgba(15,17,21,0.09)]"
                >
                  <div className="h-64 w-full border-b border-line overflow-hidden">
                    <ProjectVisual project={project} />
                  </div>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between bg-white">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs text-slate">
                          {project.client}
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink transition-all duration-300 group-hover:bg-ink group-hover:text-white group-hover:border-ink">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-xl font-bold text-ink group-hover:text-cobalt-bright transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate leading-relaxed line-clamp-2">
                        {project.shortDesc}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 pt-4 border-t border-line">
                      {project.services.map((srv) => (
                        <span
                          key={srv}
                          className="rounded-full bg-canvas border border-line px-3 py-1 font-mono text-[11px] text-ink/80"
                        >
                          {srv}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              </TiltCard>
            </ScrollScrubCard>
          ))}
        </div>
      </div>

      {/* Lightweight Editorial Modal */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-[110] bg-ink/50 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-3xl bg-white border border-line overflow-hidden shadow-[0_30px_90px_rgba(15,17,21,0.22)] animate-[fadeSlideUp_0.25s_ease-out]"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-4 bg-canvas">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-cobalt-soft px-3 py-1 font-mono text-xs font-semibold text-cobalt-bright">
                  {selectedProject.category}
                </span>
                <span className="font-mono text-xs text-slate">
                  {selectedProject.year}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center gap-1 rounded-full border border-line bg-white p-1">
                  <button
                    type="button"
                    onClick={() => setPreviewDevice("desktop")}
                    className={cn(
                      "rounded-full p-1.5 transition-colors",
                      previewDevice === "desktop"
                        ? "bg-ink text-white"
                        : "text-slate hover:text-ink"
                    )}
                    aria-label="Masaüstü Görünüm"
                  >
                    <Monitor className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewDevice("mobile")}
                    className={cn(
                      "rounded-full p-1.5 transition-colors",
                      previewDevice === "mobile"
                        ? "bg-ink text-white"
                        : "text-slate hover:text-ink"
                    )}
                    aria-label="Mobil Görünüm"
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Kapat"
                  className="h-9 w-9 rounded-full border border-line bg-white flex items-center justify-center text-ink hover:bg-ink hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-stone/50 p-6 flex justify-center border-b border-line">
              <div
                className={cn(
                  "rounded-2xl overflow-hidden border border-line shadow-lg transition-all duration-300",
                  previewDevice === "desktop"
                    ? "w-full h-72 sm:h-80"
                    : "w-[310px] h-80"
                )}
              >
                <ProjectVisual project={selectedProject} compact={false} />
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-cobalt-bright uppercase tracking-wider">
                    {selectedProject.client}
                  </p>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-ink">
                    {selectedProject.title}
                  </h3>
                </div>

                <a
                  href={selectedProject.liveUrl}
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-cobalt-bright transition-colors shrink-0"
                >
                  <span>{t.portfolio.similarBtn}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <p className="text-sm sm:text-base text-slate leading-relaxed">
                {selectedProject.fullDesc}
              </p>

              <div className="grid grid-cols-3 gap-4">
                {selectedProject.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-line bg-canvas p-4"
                  >
                    <p className="font-display text-xl sm:text-2xl font-extrabold text-ink">
                      {metric.value}
                    </p>
                    <p className="text-xs text-slate mt-1">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
