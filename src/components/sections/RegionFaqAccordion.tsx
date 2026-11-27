"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { ScrollScrubCard } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

export function RegionFaqAccordion({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-3.5">
      {faqs.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <ScrollScrubCard key={faq.question} yOffset={44 + idx * 12}>
            <div
              className={cn(
                "rounded-3xl border transition-all duration-300 overflow-hidden",
                isOpen
                  ? "bg-white border-ink/25 shadow-[0_14px_40px_rgba(15,17,21,0.05)]"
                  : "bg-white/70 border-line hover:border-ink/20"
              )}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`region-faq-panel-${idx}`}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-4 px-6 sm:px-8 py-5 sm:py-6 text-left"
              >
                <span className="font-display text-base sm:text-lg font-bold text-ink">
                  {faq.question}
                </span>
                <span
                  aria-hidden="true"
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
                id={`region-faq-panel-${idx}`}
                className={cn(
                  "grid transition-all duration-300 ease-out",
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                )}
              >
                <div className="overflow-hidden">
                  <p className="px-6 sm:px-8 pb-6 text-sm sm:text-base text-slate leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          </ScrollScrubCard>
        );
      })}
    </div>
  );
}
