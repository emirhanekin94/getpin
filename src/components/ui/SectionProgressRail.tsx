"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "ust", num: "00", label: "Üst" },
  { id: "hizmetler", num: "01", label: "Hizmetler" },
  { id: "referanslar", num: "02", label: "Referanslar" },
  { id: "surec", num: "03", label: "Süreç" },
  { id: "sss", num: "04", label: "Sık Sorulan Sorular" },
  { id: "iletisim", num: "05", label: "İletişim" },
];

export function SectionProgressRail() {
  const [active, setActive] = useState("ust");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActive(id);
            }
          });
        },
        { rootMargin: "-38% 0px -45% 0px", threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <aside
      aria-label="Bölüm Gezintisi"
      className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden 2xl:flex flex-col items-center gap-2.5 rounded-full bg-white/90 backdrop-blur-md border border-line py-3 px-2 shadow-[0_12px_36px_rgba(15,17,21,0.06)]"
    >
      {SECTIONS.map((sec) => {
        const isActive = active === sec.id;
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            title={sec.label}
            aria-label={sec.label}
            aria-current={isActive ? "location" : undefined}
            className={cn(
              "flex items-center justify-center w-6 h-6 rounded-full font-mono text-[9px] font-bold transition-all duration-200",
              isActive
                ? "bg-cobalt-soft border border-cobalt-bright/40 text-cobalt-bright scale-110"
                : "text-slate/60 hover:text-ink"
            )}
          >
            {sec.num}
          </a>
        );
      })}
    </aside>
  );
}
