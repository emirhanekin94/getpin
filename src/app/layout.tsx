import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans/wght.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/instrument-serif/latin-ext-400-italic.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/ui/SmoothScrollProvider";
import { LanguageProvider } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/data/site";
import { SERVICES_SEO } from "@/data/services";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F1115",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  applicationName: SITE_CONFIG.name,
  category: "Digital Marketing Agency",
  title: {
    default:
      "GETPIN Dijital | Web Tasarım, Google Ads, Haritalar SEO & Meta",
    template: "%s",
  },
  description:
    "GETPIN Dijital: 90+ PageSpeed web sitesi kurulumu, yüksek ROAS Google Ads yönetimi, Google Haritalar yerel SEO ve Instagram & Meta reklam ajansı.",
  keywords: [
    "GETPIN Dijital",
    "getpindijital",
    "getpindijital.com",
    "dijital ajans",
    "web sitesi kurulumu",
    "kurumsal web tasarım",
    "google ads yönetimi",
    "google haritalar seo",
    "yerel seo ajansı",
    "instagram meta reklamları",
  ],
  authors: [{ name: "GETPIN Dijital", url: SITE_CONFIG.domain }],
  creator: "GETPIN Dijital",
  publisher: "GETPIN Dijital",
  formatDetection: {
    telephone: true,
    email: false,
    address: false,
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "GETPIN Dijital — Web Tasarım, Google Ads, Haritalar & Meta Ajansı",
    description:
      "Markanızı dijitalde estetik ve performansla büyütüyoruz. Web sitesi kurulumu, Google Ads, Google Haritalar SEO ve Instagram & Meta reklamları.",
    url: SITE_CONFIG.domain,
    siteName: "GETPIN Dijital",
    type: "website",
    locale: "tr_TR",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "GETPIN Dijital — Web Tasarım, Google Ads, Haritalar & Meta Reklam Ajansı",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GETPIN Dijital — Dijital Tasarım ve Performans Ajansı",
    description:
      "Web sitesi kurulumu, Google Ads, Google Haritalar SEO ve Instagram & Meta reklamları.",
    images: ["/twitter-image"],
  },
};

const knowledgeGraphSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${SITE_CONFIG.domain}/#organization`,
      name: "GETPIN Dijital",
      alternateName: ["GETPIN", "Getpin Dijital Ajans"],
      url: SITE_CONFIG.domain,
      logo: {
        "@type": "ImageObject",
        "@id": `${SITE_CONFIG.domain}/#logo`,
        url: `${SITE_CONFIG.domain}/icon`,
        width: 192,
        height: 192,
      },
      image: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.domain}/opengraph-image`,
        width: 1200,
        height: 630,
      },
      telephone: ["+905513676770", "+905512177067"],
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        addressLocality: "İstanbul",
        addressRegion: "İstanbul",
        addressCountry: "TR",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "09:00",
          closes: "19:00",
        },
      ],
      description:
        "GETPIN Dijital; modern web sitesi kurulumu, yüksek ROAS odaklı Google Ads yönetimi, Google Haritalar yerel SEO ve Instagram & Meta reklam yönetimi sunan yeni nesil dijital performans ajansıdır.",
      areaServed: [
        { "@type": "Country", name: "Türkiye" },
        { "@type": "City", name: "İstanbul" },
        { "@type": "City", name: "Ankara" },
        { "@type": "City", name: "İzmir" },
        { "@type": "City", name: "Bursa" },
        { "@type": "City", name: "Antalya" },
      ],
      knowsAbout: [
        "Web Sitesi Tasarımı ve Kurulumu",
        "Next.js Web Geliştirme",
        "Teknik SEO ve GEO (Generative Engine Optimization)",
        "Google Ads Arama ve Performance Max Yönetimi",
        "Google Haritalar ve Yerel SEO Optimizasyonu",
        "Instagram ve Meta Reklam Yönetimi",
        "Dönüşüm Oranı Optimizasyonu (CRO)",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+90-551-367-67-70",
          contactType: "sales",
          availableLanguage: ["Turkish", "English", "Spanish"],
          areaServed: "TR",
        },
        {
          "@type": "ContactPoint",
          telephone: "+90-551-217-70-67",
          contactType: "customer support",
          availableLanguage: ["Turkish", "English", "Spanish"],
          areaServed: "TR",
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "GETPIN Dijital Hizmet Kataloğu",
        itemListElement: SERVICES_SEO.map((srv) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: srv.title,
            description: srv.seoDescription,
            url: `${SITE_CONFIG.domain}/hizmetler/${srv.slug}`,
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.domain}/#website`,
      url: SITE_CONFIG.domain,
      name: "GETPIN Dijital",
      description:
        "Web Sitesi Kurulumu, Google Ads, Google Haritalar SEO ve Instagram & Meta Reklam Ajansı",
      publisher: {
        "@id": `${SITE_CONFIG.domain}/#organization`,
      },
      inLanguage: ["tr-TR", "en-US", "es-ES"],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <head>
        <link
          rel="alternate"
          type="text/plain"
          title="LLMs.txt AI Reference"
          href="/llms.txt"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(knowledgeGraphSchema),
          }}
        />
      </head>
      <body className="bg-canvas text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Ana içeriğe atla
        </a>
        <LanguageProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
