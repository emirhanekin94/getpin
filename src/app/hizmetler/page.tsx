import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { SERVICES_SEO } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { RevealText } from "@/components/ui/RevealText";
import { ScrollReveal, ScrollScrubCard } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Hizmetlerimiz | Web Tasarım, Google Ads & SEO — GETPIN Dijital",
  description:
    "GETPIN Dijital hizmetleri: Kurumsal web sitesi tasarımı, Google Ads reklam yönetimi, Google Haritalar yerel SEO ve Instagram & Meta performans reklamları.",
  keywords: [
    "GETPIN Dijital hizmetler",
    "web sitesi tasarımı",
    "google ads yönetimi",
    "google haritalar seo",
    "instagram meta reklam ajansı",
  ],
  alternates: {
    canonical: `${SITE_CONFIG.domain}/hizmetler`,
  },
  openGraph: {
    title:
      "Hizmetlerimiz | Web Tasarım, Google Ads, Haritalar & Meta — GETPIN Dijital",
    description:
      "GETPIN Dijital hizmetleri: Kurumsal web sitesi tasarımı, Google Ads reklam yönetimi, Google Haritalar yerel SEO ve Instagram & Meta performans reklamları.",
    url: `${SITE_CONFIG.domain}/hizmetler`,
    siteName: SITE_CONFIG.name,
    type: "website",
    locale: "tr_TR",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "GETPIN Dijital Hizmetlerimiz",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hizmetlerimiz | GETPIN Dijital",
    description:
      "Web sitesi tasarımı, Google Ads yönetimi, Google Haritalar SEO ve Instagram & Meta reklamları.",
    images: ["/twitter-image"],
  },
};

const servicesIndexSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_CONFIG.domain}/hizmetler#webpage`,
      url: `${SITE_CONFIG.domain}/hizmetler`,
      name: "GETPIN Dijital Hizmetlerimiz",
      description:
        "Web Sitesi Kurulumu, Google Ads, Google Haritalar SEO ve Instagram & Meta reklam ajansı hizmetlerimiz.",
      isPartOf: { "@id": `${SITE_CONFIG.domain}/#website` },
      about: { "@id": `${SITE_CONFIG.domain}/#organization` },
      inLanguage: "tr-TR",
    },
    {
      "@type": "ItemList",
      name: "GETPIN Dijital Uzmanlık Alanları",
      itemListElement: SERVICES_SEO.map((srv, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: srv.title,
        url: `${SITE_CONFIG.domain}/hizmetler/${srv.slug}`,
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
      ],
    },
  ],
};

export default function ServicesIndexPage() {
  return (
    <main id="main-content" className="min-h-screen bg-canvas text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesIndexSchema),
        }}
      />
      <Navbar />

      <section className="pt-36 pb-20 px-5 sm:px-8 border-b border-line editorial-grid">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal distance={24}>
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 font-mono text-xs text-slate mb-8"
            >
              <Link href="/" className="hover:text-ink transition-colors">
                Ana Sayfa
              </Link>
              <span>/</span>
              <span className="text-ink font-medium">Hizmetlerimiz</span>
            </nav>

            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-bright block mb-3">
              GETPIN DİJİTAL — UZMANLIK ALANLARI
            </span>
          </ScrollReveal>

          <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-[-0.03em] text-ink max-w-4xl leading-[1.06]">
            <RevealText
              text="Markanızı dijitalde büyüten tüm hizmetlerimiz."
              serifWords={["büyüten"]}
              immediate
            />
          </h1>

          <ScrollReveal delay={0.14} distance={32}>
            <p className="mt-6 max-w-2xl text-base sm:text-lg text-slate leading-relaxed">
              Web Sitesi Kurulumu, Google Ads, Google Haritalar ve Instagram &
              Meta reklamlarına kadar uçtan uca performans çözümleri sunuyoruz.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-20 px-5 sm:px-8">
        <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES_SEO.map((service, idx) => (
            <ScrollScrubCard
              key={service.slug}
              yOffset={idx % 2 === 0 ? 80 : 125}
            >
              <Link
                href={`/hizmetler/${service.slug}`}
                className="group h-full rounded-3xl bg-white border border-line p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:border-ink/30 hover:shadow-[0_24px_60px_rgba(15,17,21,0.08)]"
              >
                <div>
                  <div className="flex items-center justify-between pb-6 mb-6 border-b border-line">
                    <span className="font-mono text-xs font-semibold text-cobalt-bright">
                      {service.num} / HİZMET
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-all group-hover:bg-ink group-hover:text-white group-hover:border-ink">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink group-hover:text-cobalt-bright transition-colors">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-slate leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs sm:text-sm text-ink/85"
                      >
                        <Check className="w-3.5 h-3.5 text-cobalt-bright shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-line flex items-center justify-between">
                  <div>
                    <p className="font-display text-2xl font-extrabold text-ink">
                      {service.statValue}
                    </p>
                    <p className="text-xs text-slate">{service.statLabel}</p>
                  </div>
                  <span className="font-mono text-xs font-semibold text-cobalt-bright group-hover:underline">
                    Detaylı İncele →
                  </span>
                </div>
              </Link>
            </ScrollScrubCard>
          ))}
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
