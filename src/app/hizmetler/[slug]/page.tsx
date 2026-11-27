import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  MessageCircle,
  Phone,
} from "lucide-react";
import { SERVICES_SEO, getServiceBySlug } from "@/data/services";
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

export function generateStaticParams() {
  return SERVICES_SEO.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    keywords: service.seoKeywords,
    alternates: {
      canonical: `${SITE_CONFIG.domain}/hizmetler/${service.slug}`,
    },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: `${SITE_CONFIG.domain}/hizmetler/${service.slug}`,
      siteName: SITE_CONFIG.name,
      type: "website",
      locale: "tr_TR",
    },
    twitter: {
      card: "summary_large_image",
      title: service.seoTitle,
      description: service.seoDescription,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const otherServices = SERVICES_SEO.filter((s) => s.slug !== service.slug);

  const serviceGraphSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_CONFIG.domain}/hizmetler/${service.slug}#webpage`,
        url: `${SITE_CONFIG.domain}/hizmetler/${service.slug}`,
        name: service.seoTitle,
        description: service.seoDescription,
        isPartOf: { "@id": `${SITE_CONFIG.domain}/#website` },
        inLanguage: "tr-TR",
      },
      {
        "@type": "Service",
        "@id": `${SITE_CONFIG.domain}/hizmetler/${service.slug}#service`,
        name: service.title,
        serviceType: service.shortTitle,
        description: service.seoDescription,
        provider: {
          "@id": `${SITE_CONFIG.domain}/#organization`,
        },
        areaServed: {
          "@type": "Country",
          name: "Türkiye",
        },
        url: `${SITE_CONFIG.domain}/hizmetler/${service.slug}`,
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_CONFIG.domain}/hizmetler/${service.slug}#faq`,
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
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
            name: "Hizmetlerimiz",
            item: `${SITE_CONFIG.domain}/hizmetler`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.title,
            item: `${SITE_CONFIG.domain}/hizmetler/${service.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <main id="main-content" className="min-h-screen bg-canvas text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceGraphSchema),
        }}
      />

      <Navbar />

      {/* Editorial Service Hero with Kinetic Text & Reveal */}
      <section className="pt-36 pb-20 px-5 sm:px-8 border-b border-line editorial-grid">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal distance={24}>
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate mb-8"
            >
              <Link href="/" className="hover:text-ink transition-colors">
                Ana Sayfa
              </Link>
              <span>/</span>
              <Link
                href="/hizmetler"
                className="hover:text-ink transition-colors"
              >
                Hizmetlerimiz
              </Link>
              <span>/</span>
              <span className="text-ink font-medium">{service.shortTitle}</span>
            </nav>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <ScrollReveal distance={28}>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-bright block mb-3">
                  {service.num} — {service.subtitle}
                </span>
              </ScrollReveal>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.03em] text-ink leading-[1.06]">
                <RevealText
                  text={service.heroHeadline}
                  serifWords={[service.serifWord]}
                  immediate
                />
              </h1>
              <ScrollReveal delay={0.14} distance={36}>
                <p className="mt-6 text-base sm:text-lg text-slate leading-relaxed">
                  {service.longIntro}
                </p>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-4">
              <ScrollReveal direction="left" delay={0.18} distance={48}>
                <div className="rounded-3xl bg-white border border-line p-6 sm:p-7 shadow-[0_20px_50px_rgba(15,17,21,0.06)]">
                  <p className="font-mono text-xs uppercase tracking-wider text-slate">
                    Öne Çıkan Performans
                  </p>
                  <p className="mt-2 font-display text-4xl font-extrabold text-cobalt-bright">
                    {service.statValue}
                  </p>
                  <p className="text-sm text-slate mt-1">{service.statLabel}</p>

                  <div className="mt-6 pt-5 border-t border-line flex flex-col gap-2.5">
                    <a
                      href={buildWhatsAppUrl(
                        SITE_CONFIG.phones[0].raw,
                        `Merhaba GETPIN Dijital, ${service.title} hizmetiniz hakkında detaylı bilgi ve teklif almak istiyorum.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-ink hover:bg-cobalt-bright px-5 py-3 text-sm font-semibold text-white transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp ile Teklif Al</span>
                    </a>
                    <a
                      href={SITE_CONFIG.phones[0].tel}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-canvas border border-line hover:border-ink px-5 py-3 text-sm font-semibold text-ink transition-colors"
                    >
                      <Phone className="w-4 h-4 text-cobalt-bright" />
                      <span>{SITE_CONFIG.phones[0].display}</span>
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables & Benefits with Scroll-Scrubbed Cards */}
      <section className="py-20 px-5 sm:px-8 bg-white border-b border-line">
        <div className="mx-auto max-w-6xl space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.benefits.map((b, idx) => (
              <ScrollScrubCard key={b.title} yOffset={75 + idx * 35}>
                <div className="h-full rounded-3xl bg-canvas border border-line p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_20px_50px_rgba(15,17,21,0.06)]">
                  <span className="font-mono text-xs font-semibold text-cobalt-bright">
                    0{idx + 1} / AVANTAJ
                  </span>
                  <h2 className="mt-3 font-display text-xl font-bold text-ink">
                    {b.title}
                  </h2>
                  <p className="mt-3 text-sm text-slate leading-relaxed">
                    {b.detail}
                  </p>
                </div>
              </ScrollScrubCard>
            ))}
          </div>

          {/* Deliverables Checklist */}
          <ClipReveal>
            <div className="rounded-3xl bg-canvas border border-line p-8">
              <h2 className="font-display text-2xl font-bold text-ink mb-6">
                {service.title} Kapsamında Neler Sunuyoruz?
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.deliverables.map((item, idx) => (
                  <ScrollReveal
                    key={item}
                    direction={idx % 2 === 0 ? "right" : "left"}
                    delay={idx * 0.06}
                    distance={36}
                  >
                    <div className="flex items-center gap-3 rounded-2xl bg-white border border-line px-4 py-3.5 shadow-sm">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cobalt-soft text-cobalt-bright shrink-0">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-sm font-semibold text-ink">
                        {item}
                      </span>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </ClipReveal>
        </div>
      </section>

      {/* Process Steps with Diagonal Scroll-Scrub Wave */}
      <section className="py-20 px-5 sm:px-8 bg-canvas border-b border-line">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal distance={28}>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-bright block mb-3">
              UYGULAMA ADIMLARI
            </span>
          </ScrollReveal>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink mb-10">
            <RevealText
              text="Süreci nasıl yönetiyoruz?"
              serifWords={["nasıl"]}
            />
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.process.map((step, idx) => (
              <ScrollScrubCard key={step.step} yOffset={75 + idx * 35}>
                <div className="h-full rounded-3xl bg-white border border-line p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_55px_rgba(15,17,21,0.07)]">
                  <span className="font-mono text-xs font-semibold text-cobalt-bright">
                    ADIM {step.step}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </ScrollScrubCard>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section with Staggered Scroll Reveals */}
      <section className="py-20 px-5 sm:px-8 bg-white border-b border-line">
        <div className="mx-auto max-w-4xl">
          <ScrollReveal distance={24}>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-bright block mb-3">
              SIK SORULAN SORULAR
            </span>
          </ScrollReveal>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink mb-10">
            <RevealText
              text={`${service.shortTitle} hakkında merak edilenler`}
              serifWords={["merak"]}
            />
          </h2>

          <div className="space-y-4">
            {service.faqs.map((faq, idx) => (
              <ScrollReveal key={faq.question} delay={idx * 0.08} distance={40}>
                <details className="group rounded-2xl bg-canvas border border-line p-6 open:bg-white open:shadow-sm transition-all">
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-display text-base sm:text-lg font-bold text-ink">
                    <span>{faq.question}</span>
                    <span className="font-mono text-cobalt-bright text-lg transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 text-sm sm:text-base text-slate leading-relaxed">
                    {faq.answer}
                  </p>
                </details>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Internal Cross-Linking to Other Services + Regional SEO Cluster */}
      <section className="py-20 px-5 sm:px-8 bg-canvas">
        <div className="mx-auto max-w-6xl space-y-14">
          <div>
            <div className="flex items-center justify-between mb-8">
              <ScrollReveal distance={24}>
                <h2 className="font-display text-2xl font-bold text-ink">
                  Diğer Hizmetlerimiz
                </h2>
              </ScrollReveal>
              <Link
                href="/"
                className="inline-flex items-center gap-2 font-mono text-xs text-slate hover:text-ink transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Ana Sayfaya Dön
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {otherServices.map((item, idx) => (
                <ScrollScrubCard key={item.slug} yOffset={60 + idx * 30}>
                  <Link
                    href={`/hizmetler/${item.slug}`}
                    className="group block h-full rounded-2xl bg-white border border-line p-6 hover:-translate-y-1 hover:border-ink/30 hover:shadow-[0_18px_45px_rgba(15,17,21,0.06)] transition-all"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-xs text-cobalt-bright">
                        {item.num}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-slate group-hover:text-ink transition-colors" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-ink group-hover:text-cobalt-bright transition-colors">
                      {item.shortTitle}
                    </h3>
                    <p className="mt-2 text-xs text-slate line-clamp-2">
                      {item.subtitle}
                    </p>
                  </Link>
                </ScrollScrubCard>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-line">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate">
                Popüler Hizmet Bölgelerimiz
              </p>
              <Link
                href="/bolgeler"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cobalt-bright hover:underline"
              >
                <span>Tüm 49 Bölgeyi İncele</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {[
                { slug: "istanbul-dijital-ajans", label: "İstanbul" },
                { slug: "ankara-dijital-ajans", label: "Ankara" },
                { slug: "izmir-dijital-ajans", label: "İzmir" },
                { slug: "bursa-dijital-ajans", label: "Bursa" },
                { slug: "antalya-dijital-ajans", label: "Antalya" },
                { slug: "kadikoy-dijital-ajans", label: "Kadıköy" },
                { slug: "besiktas-dijital-ajans", label: "Beşiktaş" },
                { slug: "sisli-dijital-ajans", label: "Şişli" },
                { slug: "atasehir-dijital-ajans", label: "Ataşehir" },
                { slug: "bakirkoy-dijital-ajans", label: "Bakırköy" },
              ].map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/bolgeler/${loc.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white border border-line hover:border-cobalt-bright hover:text-cobalt-bright px-4 py-2 text-xs font-semibold text-ink transition-colors"
                >
                  <span>
                    {loc.label} {service.shortTitle}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
