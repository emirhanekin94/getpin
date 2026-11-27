import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { SEO_REGIONS } from "@/data/regions";
import { TURKEY_PROVINCES_REGIONS } from "@/data/regions/provinces";
import { ISTANBUL_AVRUPA_REGIONS } from "@/data/regions/istanbul-avrupa";
import { ISTANBUL_ANADOLU_REGIONS } from "@/data/regions/istanbul-anadolu";
import { SITE_CONFIG } from "@/data/site";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { RevealText } from "@/components/ui/RevealText";
import { ScrollReveal } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Hizmet Bölgelerimiz | İstanbul & Türkiye SEO — GETPIN Dijital",
  description:
    "İstanbul'un 39 ilçesi ve Türkiye büyükşehirlerinde web sitesi kurulumu, Google Ads, Google Haritalar yerel SEO ve Instagram & Meta reklam ajansı.",
  keywords: [
    "istanbul dijital ajans",
    "türkiye dijital ajans",
    "bölgesel seo ajansı",
    "yerel seo hizmet bölgeleri",
    "google haritalar seo istanbul",
    "GETPIN Dijital bölgeler",
  ],
  alternates: {
    canonical: `${SITE_CONFIG.domain}/bolgeler`,
  },
  openGraph: {
    title:
      "Hizmet Bölgelerimiz | İstanbul ve Türkiye Geneli Dijital Ajans — GETPIN Dijital",
    description:
      "İstanbul'un 39 ilçesi ve Türkiye'nin büyükşehirlerinde yerel SEO, web sitesi kurulumu, Google Ads ve Meta reklam hizmetleri.",
    url: `${SITE_CONFIG.domain}/bolgeler`,
    siteName: SITE_CONFIG.name,
    type: "website",
    locale: "tr_TR",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "GETPIN Dijital Hizmet Bölgeleri",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hizmet Bölgelerimiz | GETPIN Dijital",
    description:
      "İstanbul 39 ilçe ve Türkiye büyükşehirleri için yerel SEO, web sitesi ve reklam ajansı rehberleri.",
    images: ["/twitter-image"],
  },
};

const regionsHubSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_CONFIG.domain}/bolgeler#webpage`,
      url: `${SITE_CONFIG.domain}/bolgeler`,
      name: "GETPIN Dijital Hizmet Bölgeleri",
      description:
        "İstanbul ilçeleri ve Türkiye büyükşehirleri için bölgesel web tasarım, Google Ads, Google Haritalar SEO ve Meta reklam rehberleri.",
      isPartOf: { "@id": `${SITE_CONFIG.domain}/#website` },
      about: { "@id": `${SITE_CONFIG.domain}/#organization` },
      inLanguage: "tr-TR",
    },
    {
      "@type": "ItemList",
      name: "GETPIN Dijital Bölgesel SEO Rehberleri",
      numberOfItems: SEO_REGIONS.length,
      itemListElement: SEO_REGIONS.map((region, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: `${region.displayName} Dijital Ajans`,
        url: `${SITE_CONFIG.domain}/bolgeler/${region.slug}`,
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
          name: "Hizmet Bölgeleri",
          item: `${SITE_CONFIG.domain}/bolgeler`,
        },
      ],
    },
  ],
};

const REGION_GROUPS = [
  {
    id: "buyuksehirler",
    eyebrow: "01 — TÜRKİYE BÜYÜKŞEHİRLERİ",
    title: "Türkiye Geneli Hizmet Bölgelerimiz",
    items: TURKEY_PROVINCES_REGIONS,
  },
  {
    id: "istanbul-avrupa",
    eyebrow: "02 — İSTANBUL AVRUPA YAKASI",
    title: "Avrupa Yakası Dijital Ajans Rehberleri",
    items: ISTANBUL_AVRUPA_REGIONS,
  },
  {
    id: "istanbul-anadolu",
    eyebrow: "03 — İSTANBUL ANADOLU YAKASI",
    title: "Anadolu Yakası Dijital Ajans Rehberleri",
    items: ISTANBUL_ANADOLU_REGIONS,
  },
];

export default function RegionsIndexPage() {
  return (
    <main id="main-content" className="min-h-screen bg-canvas text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(regionsHubSchema) }}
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
              <span className="text-ink font-medium">Hizmet Bölgeleri</span>
            </nav>

            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-bright block mb-3">
              GETPIN DİJİTAL — YEREL SEO & BÖLGESEL BÜYÜME
            </span>
          </ScrollReveal>

          <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-[-0.03em] text-ink max-w-4xl leading-[1.06]">
            <RevealText
              text="İstanbul ve Türkiye genelinde bölgesel dijital liderlik."
              serifWords={["liderlik."]}
              immediate
            />
          </h1>

          <ScrollReveal delay={0.14} distance={32}>
            <p className="mt-6 max-w-2xl text-base sm:text-lg text-slate leading-relaxed">
              Her ilçe ve şehrin arama dinamikleri, rekabet düzeyi ve müşteri
              davranışları farklıdır. Bölgenize özel hazırladığımız web tasarım,
              Google Ads, Google Haritalar SEO ve Meta reklam rehberlerini
              inceleyin.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-20 px-5 sm:px-8">
        <div className="mx-auto max-w-7xl space-y-20">
          {REGION_GROUPS.map((group) => (
            <div key={group.id} id={group.id} className="space-y-8">
              <div className="border-b border-line pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-bright block mb-2">
                    {group.eyebrow}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink tracking-[-0.02em]">
                    {group.title}
                  </h2>
                </div>
                <span className="font-mono text-xs text-slate">
                  {group.items.length} Bölge
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {group.items.map((region) => (
                  <Link
                    key={region.slug}
                    href={`/bolgeler/${region.slug}`}
                    className="group rounded-2xl bg-white border border-line p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-cobalt-bright/50 hover:shadow-[0_16px_40px_rgba(15,17,21,0.06)]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-cobalt-bright">
                          <MapPin className="w-3.5 h-3.5" />
                          {region.regionGroup}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-slate group-hover:text-cobalt-bright transition-colors" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-ink group-hover:text-cobalt-bright transition-colors">
                        {region.displayName} Dijital Ajans
                      </h3>
                      <p className="mt-1.5 text-xs text-slate line-clamp-2">
                        {region.neighborhoods.slice(0, 4).join(", ")}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
