import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  MessageCircle,
  Phone,
  MapPin,
  Check,
  Search,
  Sparkles,
  Building2,
} from "lucide-react";
import {
  SEO_REGIONS,
  getRegionBySlug,
  getNeighborRegions,
  buildRegionContent,
} from "@/data/regions";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { RevealText } from "@/components/ui/RevealText";
import {
  ScrollReveal,
  ScrollScrubCard,
  ClipReveal,
} from "@/components/ui/MotionPrimitives";
import { TiltCard } from "@/components/ui/TiltCard";
import { RegionFaqAccordion } from "@/components/sections/RegionFaqAccordion";

export function generateStaticParams() {
  return SEO_REGIONS.map((region) => ({
    slug: region.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const region = getRegionBySlug(slug);
  if (!region) return {};

  const content = buildRegionContent(region);

  return {
    title: content.seoTitle,
    description: content.seoDescription,
    keywords: content.seoKeywords,
    alternates: {
      canonical: `${SITE_CONFIG.domain}/bolgeler/${region.slug}`,
    },
    openGraph: {
      title: content.seoTitle,
      description: content.seoDescription,
      url: `${SITE_CONFIG.domain}/bolgeler/${region.slug}`,
      siteName: SITE_CONFIG.name,
      type: "website",
      locale: "tr_TR",
    },
    twitter: {
      card: "summary_large_image",
      title: content.seoTitle,
      description: content.seoDescription,
    },
  };
}

export default async function RegionSEOPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const region = getRegionBySlug(slug);

  if (!region) {
    notFound();
  }

  const content = buildRegionContent(region);
  const neighbors = getNeighborRegions(region);

  const regionalSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_CONFIG.domain}/bolgeler/${region.slug}#webpage`,
        url: `${SITE_CONFIG.domain}/bolgeler/${region.slug}`,
        name: content.seoTitle,
        description: content.seoDescription,
        isPartOf: { "@id": `${SITE_CONFIG.domain}/#website` },
        inLanguage: "tr-TR",
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_CONFIG.domain}/bolgeler/${region.slug}#service`,
        name: `${SITE_CONFIG.name} — ${region.displayName}`,
        description: content.seoDescription,
        url: `${SITE_CONFIG.domain}/bolgeler/${region.slug}`,
        parentOrganization: { "@id": `${SITE_CONFIG.domain}/#organization` },
        telephone: ["+905513676770", "+905512177067"],
        priceRange: "$$",
        areaServed: [
          {
            "@type": "AdministrativeArea",
            name: region.displayName,
          },
          ...region.neighborhoods.map((n) => ({
            "@type": "Place",
            name: `${n}, ${region.displayName}`,
          })),
        ],
        knowsAbout: [
          `${region.displayName} Web Sitesi Kurulumu`,
          `${region.displayName} Google Ads Yönetimi`,
          `${region.displayName} Google Haritalar SEO`,
          `${region.displayName} Instagram ve Meta Reklamları`,
          ...region.keySectors,
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Ana Sayfa",
            item: SITE_CONFIG.domain,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Hizmet Bölgeleri",
            item: `${SITE_CONFIG.domain}/bolgeler`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `${region.displayName} Dijital Ajans`,
            item: `${SITE_CONFIG.domain}/bolgeler/${region.slug}`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_CONFIG.domain}/bolgeler/${region.slug}#faq`,
        mainEntity: content.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      },
    ],
  };

  return (
    <main id="main-content" className="min-h-screen bg-canvas text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(regionalSchema) }}
      />

      <Navbar />

      {/* 1. Editorial Regional Hero */}
      <section className="pt-32 pb-20 px-5 sm:px-8 border-b border-line editorial-grid">
        <div className="mx-auto max-w-7xl">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate mb-8"
          >
            <Link href="/" className="hover:text-ink transition-colors">
              Ana Sayfa
            </Link>
            <span>/</span>
            <Link href="/bolgeler" className="hover:text-ink transition-colors">
              Hizmet Bölgeleri
            </Link>
            <span>/</span>
            <span className="text-slate">{region.regionGroup}</span>
            <span>/</span>
            <span className="text-ink font-semibold">
              {region.displayName} Dijital Ajans
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-line px-4 py-1.5 font-mono text-xs text-cobalt-bright">
                <MapPin className="w-3.5 h-3.5" />
                <span>
                  {region.displayName} ({region.regionGroup}) — SEO & Performans
                  Rehberi
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] text-ink leading-[1.06]">
                <RevealText
                  text={content.heroHeadline}
                  serifWords={[content.serifWord]}
                  immediate
                />
              </h1>

              <p className="max-w-3xl text-base sm:text-lg text-slate leading-relaxed">
                {region.uniqueLeadEssay}
              </p>

              {/* Prominent Neighborhood Chips */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate mr-1">
                  Hizmet Odak Bölgeleri:
                </span>
                {region.neighborhoods.map((hood) => (
                  <span
                    key={hood}
                    className="rounded-full bg-white border border-line px-3 py-1 text-xs font-medium text-ink"
                  >
                    {hood}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(
                    SITE_CONFIG.phones[0].raw,
                    `Merhaba GETPIN Dijital, ${region.displayName} bölgesindeki işletmem için ücretsiz dijital analiz ve teklif almak istiyorum.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ink hover:bg-cobalt-bright px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{region.displayName} İçin Teklif Al</span>
                </a>
                <a
                  href={SITE_CONFIG.phones[0].tel}
                  className="inline-flex items-center gap-2 rounded-full bg-white border border-line hover:border-ink px-6 py-3.5 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5"
                >
                  <Phone className="w-4 h-4 text-cobalt-bright" />
                  <span>{SITE_CONFIG.phones[0].display}</span>
                </a>
              </div>
            </div>

            {/* Right 4 Cols: 3D Tilt Regional Scorecard */}
            <div className="lg:col-span-4">
              <TiltCard maxTilt={4}>
                <div className="rounded-3xl bg-white border border-line p-6 sm:p-7 shadow-[0_22px_60px_rgba(15,17,21,0.06)] space-y-5">
                  <div className="flex items-center justify-between border-b border-line pb-4">
                    <span className="font-mono text-xs uppercase tracking-wider text-cobalt-bright font-semibold">
                      Bölge Özeti
                    </span>
                    <span className="rounded-full bg-cobalt-soft px-3 py-1 font-mono text-[11px] font-semibold text-cobalt-bright">
                      {region.competitionLevel} Rekabet
                    </span>
                  </div>

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate mb-2.5 flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-cobalt-bright" />
                      Öne Çıkan Sektörler
                    </p>
                    <ul className="space-y-2">
                      {region.keySectors.map((sec) => (
                        <li
                          key={sec}
                          className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-ink"
                        >
                          <Check className="w-3.5 h-3.5 text-cobalt-bright shrink-0" />
                          <span>{sec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-line">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate mb-2.5 flex items-center gap-1.5">
                      <Search className="w-3.5 h-3.5 text-cobalt-bright" />
                      Örnek Bölgesel Aramalar
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {region.sampleQueries.map((q) => (
                        <span
                          key={q}
                          className="rounded-lg bg-canvas border border-line px-2.5 py-1 font-mono text-[11px] text-ink/80"
                        >
                          &ldquo;{q}&rdquo;
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Deep Long-Form Regional Market Analysis */}
      <section className="py-20 md:py-24 px-5 sm:px-8 bg-white border-b border-line">
        <div className="mx-auto max-w-5xl space-y-8">
          <ScrollReveal distance={32}>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-bright block mb-3">
              01 — BÖLGESEL PAZAR & DİJİTAL ANALİZ
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink tracking-[-0.03em] leading-tight">
              <RevealText
                text={content.marketSectionTitle}
                serifWords={[region.displayName]}
              />
            </h2>
          </ScrollReveal>

          <div className="space-y-5 text-base sm:text-[17px] text-slate leading-[1.82]">
            {content.marketParagraphs.map((paragraph, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.06} distance={36}>
                <p>{paragraph}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 4 Comprehensive Long-Form Service Strategy Essays */}
      <section className="py-20 md:py-28 px-5 sm:px-8 bg-canvas border-b border-line">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl mb-14">
            <ScrollReveal distance={28}>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-bright block mb-3">
                02 — {region.displayName.toUpperCase()} HİZMET STRATEJİLERİMİZ
              </span>
            </ScrollReveal>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-ink tracking-[-0.03em] leading-[1.08]">
              <RevealText
                text={`${region.displayName} işletmeleri için 4 katmanlı büyüme mimarisi.`}
                serifWords={["büyüme"]}
              />
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {content.serviceEssays.map((essay, idx) => (
              <ScrollScrubCard
                key={essay.slug}
                yOffset={idx % 2 === 0 ? 70 : 110}
              >
                <TiltCard maxTilt={3}>
                  <article className="h-full rounded-3xl bg-white border border-line p-7 sm:p-9 flex flex-col justify-between shadow-[0_18px_50px_rgba(15,17,21,0.04)]">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-line">
                        <span className="font-mono text-xs font-semibold text-cobalt-bright">
                          {essay.num} / {region.displayName.toUpperCase()}
                        </span>
                        <span className="rounded-full bg-cobalt-soft px-3 py-1 font-mono text-[11px] font-semibold text-cobalt-bright">
                          {essay.highlight}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-[1.65rem] font-extrabold text-ink leading-snug">
                        {essay.title}
                      </h3>

                      <div className="mt-4 space-y-4 text-sm sm:text-[15px] text-slate leading-[1.78]">
                        {essay.paragraphs.map((p, pIdx) => (
                          <p key={pIdx}>{p}</p>
                        ))}
                      </div>

                      <ul className="mt-6 pt-5 border-t border-line space-y-2.5">
                        {essay.bullets.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-ink"
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cobalt-soft text-cobalt-bright">
                              <Check className="w-3 h-3" />
                            </span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 pt-5 border-t border-line flex items-center justify-between">
                      <Link
                        href={`/hizmetler/${essay.slug}`}
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cobalt-bright hover:underline"
                      >
                        <span>Hizmet Sayfasını İncele</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                      <a
                        href={buildWhatsAppUrl(
                          SITE_CONFIG.phones[0].raw,
                          `Merhaba GETPIN Dijital, ${essay.title} hakkında bilgi almak istiyorum.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-ink hover:bg-cobalt-bright px-4 py-2 text-xs font-semibold text-white transition-colors"
                      >
                        Teklif Al
                      </a>
                    </div>
                  </article>
                </TiltCard>
              </ScrollScrubCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. GEO (Generative Engine Optimization) & AI Search Authority Block */}
      <section className="py-20 md:py-24 px-5 sm:px-8 bg-white border-b border-line">
        <div className="mx-auto max-w-6xl">
          <ClipReveal>
            <div className="rounded-3xl bg-ink text-white p-8 sm:p-12 md:p-14 space-y-6 shadow-[0_28px_80px_rgba(15,17,21,0.14)]">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 font-mono text-xs text-cobalt-bright">
                <Sparkles className="w-3.5 h-3.5" />
                <span>ORGANİK SEO + GEO (CHATGPT, GEMİNİ & PERPLEXITY)</span>
              </div>

              <h2 className="font-display text-2xl sm:text-4xl font-extrabold leading-tight tracking-[-0.02em]">
                {content.geoSectionTitle}
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-white/75 leading-[1.82]">
                {content.geoParagraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
          </ClipReveal>
        </div>
      </section>

      {/* 5. 90-Day Regional SEO & Growth Roadmap */}
      <section className="py-20 md:py-24 px-5 sm:px-8 bg-canvas border-b border-line">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl mb-12">
            <ScrollReveal distance={24}>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-bright block mb-3">
                03 — 90 GÜNLÜK YOL HARİTASI
              </span>
            </ScrollReveal>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink tracking-[-0.03em]">
              <RevealText
                text={`${region.displayName} işletmenizi adım adım nasıl büyütüyoruz?`}
                serifWords={["adım"]}
              />
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {content.roadmapSteps.map((step, idx) => (
              <ScrollScrubCard key={step.period} yOffset={60 + idx * 24}>
                <div className="h-full rounded-3xl bg-white border border-line p-7 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 hover:shadow-[0_20px_50px_rgba(15,17,21,0.06)]">
                  <div>
                    <span className="font-mono text-xs font-semibold text-cobalt-bright uppercase tracking-wider">
                      {step.period}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-bold text-ink leading-snug">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm text-slate leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </div>
              </ScrollScrubCard>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Tailored Regional FAQ Accordion */}
      <section className="py-20 md:py-24 px-5 sm:px-8 bg-white border-b border-line">
        <div className="mx-auto max-w-4xl">
          <ScrollReveal distance={24} className="mb-10">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-bright block mb-3">
              04 — SIK SORULAN SORULAR
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink tracking-[-0.03em]">
              {region.displayName} Dijital Ajans Hizmetleri Hakkında Merak
              Edilenler
            </h2>
          </ScrollReveal>

          <RegionFaqAccordion faqs={content.faqs} />
        </div>
      </section>

      {/* 7. Direct Regional CTA + Neighboring District SEO Silo Links */}
      <section className="py-20 px-5 sm:px-8 bg-canvas">
        <div className="mx-auto max-w-6xl space-y-14">
          <ClipReveal>
            <div className="rounded-3xl bg-white border border-line p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-[0_20px_55px_rgba(15,17,21,0.05)]">
              <div className="max-w-2xl">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-bright">
                  ÜCRETSİZ ÖN ANALİZ
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold text-ink tracking-[-0.03em]">
                  {region.displayName} bölgesinde rakiplerinizin önüne geçmeye
                  hazır mısınız?
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate">
                  İki hattımızdan bizi doğrudan arayabilir veya WhatsApp
                  üzerinden ücretsiz web, SEO ve reklam analizi talep
                  edebilirsiniz.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 w-full lg:w-auto">
                {SITE_CONFIG.phones.map((phone) => (
                  <a
                    key={phone.raw}
                    href={buildWhatsAppUrl(
                      phone.raw,
                      `Merhaba GETPIN Dijital, ${region.displayName} bölgesi için dijital ajans teklifi almak istiyorum.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-ink hover:bg-cobalt-bright px-6 py-3.5 text-sm font-semibold text-white transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{phone.display}</span>
                  </a>
                ))}
              </div>
            </div>
          </ClipReveal>

          {/* Neighboring District Silo Links (Strictly inside /bolgeler/* pages, never on Homepage) */}
          {neighbors.length > 0 && (
            <div className="pt-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate mb-4">
                Yakın Bölgelerdeki Dijital Ajans Rehberlerimiz
              </p>
              <div className="flex flex-wrap gap-2.5">
                {neighbors.map((n) => (
                  <Link
                    key={n.slug}
                    href={`/bolgeler/${n.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white border border-line hover:border-cobalt-bright hover:text-cobalt-bright px-4 py-2 text-xs font-semibold text-ink transition-colors"
                  >
                    <span>{n.displayName} Dijital Ajans</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
