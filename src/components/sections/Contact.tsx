"use client";

import { useState } from "react";
import {
  Phone,
  MessageCircle,
  Send,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";
import { RevealText } from "@/components/ui/RevealText";
import { ScrollReveal, ClipReveal } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

export function Contact() {
  const { locale, t } = useLanguage();
  const [selectedIndices, setSelectedIndices] = useState<number[]>([0]);
  const [selectedLine, setSelectedLine] = useState<string>(
    SITE_CONFIG.phones[0].raw
  );
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [note, setNote] = useState("");

  const toggleService = (idx: number) => {
    setSelectedIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const chosen = selectedIndices
      .map((i) => t.contact.serviceOptions[i])
      .filter(Boolean);
    const servicesText =
      chosen.length > 0 ? chosen.join(", ") : t.contact.serviceOptions[0];

    const message = [
      t.contact.waGreeting,
      `${t.contact.nameLabel}: ${name || "-"}`,
      brand ? `${t.contact.brandLabel}: ${brand}` : null,
      `${t.nav.services}: ${servicesText}`,
      note ? `${t.contact.noteLabel}: ${note}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(selectedLine, message), "_blank", "noopener");
  };

  return (
    <section
      id="iletisim"
      className="relative py-24 md:py-32 px-5 sm:px-8 bg-canvas"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <ScrollReveal distance={22}>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-bright block mb-3">
                  {t.contact.eyebrow}
                </span>
              </ScrollReveal>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink leading-[1.08]">
                <RevealText
                  key={locale}
                  text={t.contact.headline}
                  serifWords={[...t.contact.serifWords]}
                />
              </h2>
              <ScrollReveal delay={0.1} distance={24}>
                <p className="mt-4 text-sm sm:text-base text-slate leading-relaxed">
                  {t.contact.subtext}
                </p>
              </ScrollReveal>
            </div>

            <div className="space-y-4">
              {SITE_CONFIG.phones.map((phone, idx) => (
                <ScrollReveal
                  key={phone.raw}
                  direction="right"
                  delay={0.08 + idx * 0.1}
                  distance={32}
                >
                  <div className="rounded-3xl bg-white border border-line p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink/30 hover:shadow-[0_18px_45px_rgba(15,17,21,0.06)]">
                    <p className="font-mono text-xs uppercase tracking-wider text-slate">
                      {t.contact.lineLabels[idx] || phone.label}
                    </p>
                    <p className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                      {phone.display}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2.5">
                      <a
                        href={phone.tel}
                        className="inline-flex items-center gap-2 rounded-full bg-canvas border border-line hover:border-ink px-4 py-2.5 text-xs font-semibold text-ink transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-cobalt-bright" />
                        {t.contact.callNow}
                      </a>
                      <a
                        href={buildWhatsAppUrl(phone.raw, t.contact.waDefaultInfo)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-ink hover:bg-cobalt-bright px-4 py-2.5 text-xs font-semibold text-white transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        {t.contact.writeWhatsapp}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <ClipReveal delay={0.1}>
              <div className="rounded-3xl bg-white border border-line p-6 sm:p-10 shadow-[0_24px_60px_rgba(15,17,21,0.06)]">
                <form onSubmit={handleWhatsAppSubmit} className="space-y-6">
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-slate mb-3">
                      {t.contact.step1}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {t.contact.serviceOptions.map((service, idx) => {
                        const active = selectedIndices.includes(idx);
                        return (
                          <button
                            key={service}
                            type="button"
                            onClick={() => toggleService(idx)}
                            className={cn(
                              "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs sm:text-sm font-semibold border transition-all duration-200 active:scale-95",
                              active
                                ? "border-ink bg-ink text-white"
                                : "border-line bg-canvas text-ink/80 hover:border-ink/40"
                            )}
                          >
                            {active && <Check className="w-3.5 h-3.5" />}
                            {service}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-xs uppercase tracking-wider text-slate mb-2"
                      >
                        {t.contact.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.contact.namePlaceholder}
                        className="w-full rounded-2xl border border-line bg-canvas px-4 py-3.5 text-sm text-ink placeholder:text-slate/60 focus:border-ink focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-brand"
                        className="block font-mono text-xs uppercase tracking-wider text-slate mb-2"
                      >
                        {t.contact.brandLabel}
                      </label>
                      <input
                        id="contact-brand"
                        type="text"
                        autoComplete="organization"
                        value={brand}
                        onChange={(e) => setBrand(e.target.value)}
                        placeholder={t.contact.brandPlaceholder}
                        className="w-full rounded-2xl border border-line bg-canvas px-4 py-3.5 text-sm text-ink placeholder:text-slate/60 focus:border-ink focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-note"
                      className="block font-mono text-xs uppercase tracking-wider text-slate mb-2"
                    >
                      {t.contact.noteLabel}
                    </label>
                    <textarea
                      id="contact-note"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder={t.contact.notePlaceholder}
                      className="w-full rounded-2xl border border-line bg-canvas px-4 py-3.5 text-sm text-ink placeholder:text-slate/60 focus:border-ink focus:bg-white focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-slate mb-2.5">
                      {t.contact.lineSelectLabel}
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {SITE_CONFIG.phones.map((phone, idx) => (
                        <button
                          key={phone.raw}
                          type="button"
                          onClick={() => setSelectedLine(phone.raw)}
                          className={cn(
                            "rounded-2xl border px-4 py-3 text-left transition-all",
                            selectedLine === phone.raw
                              ? "border-cobalt-bright bg-cobalt-soft text-ink"
                              : "border-line bg-canvas text-slate hover:border-ink/30"
                          )}
                        >
                          <p className="font-mono text-[10px] uppercase tracking-wider text-cobalt-bright font-semibold">
                            {t.contact.lineLabels[idx] || phone.label}
                          </p>
                          <p className="text-sm font-bold text-ink mt-0.5">
                            {phone.display}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-ink hover:bg-cobalt-bright hover:-translate-y-0.5 active:scale-[0.99] px-8 py-4 text-sm sm:text-base font-semibold text-white transition-all duration-200 flex items-center justify-center gap-2.5 shadow-[0_12px_30px_rgba(15,17,21,0.12)]"
                  >
                    <Send className="w-4 h-4" />
                    <span>{t.contact.submitBtn}</span>
                  </button>
                </form>
              </div>
            </ClipReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
