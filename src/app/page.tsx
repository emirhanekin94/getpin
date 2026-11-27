import dynamic from "next/dynamic";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { VelocityMarquee } from "@/components/sections/VelocityMarquee";
import { Services } from "@/components/sections/Services";
import { SITE_CONFIG } from "@/data/site";
import { SERVICES_SEO } from "@/data/services";

const KineticStatement = dynamic(() =>
  import("@/components/sections/KineticStatement").then(
    (m) => m.KineticStatement
  )
);
const Portfolio = dynamic(() =>
  import("@/components/sections/Portfolio").then((m) => m.Portfolio)
);
const Process = dynamic(() =>
  import("@/components/sections/Process").then((m) => m.Process)
);
const StatsAndTestimonials = dynamic(() =>
  import("@/components/sections/StatsAndTestimonials").then(
    (m) => m.StatsAndTestimonials
  )
);
const FaqSection = dynamic(() =>
  import("@/components/sections/FaqSection").then((m) => m.FaqSection)
);
const Contact = dynamic(() =>
  import("@/components/sections/Contact").then((m) => m.Contact)
);
const Footer = dynamic(() =>
  import("@/components/sections/Footer").then((m) => m.Footer)
);
const FloatingWhatsApp = dynamic(() =>
  import("@/components/ui/FloatingWhatsApp").then((m) => m.FloatingWhatsApp)
);
const SectionProgressRail = dynamic(() =>
  import("@/components/ui/SectionProgressRail").then(
    (m) => m.SectionProgressRail
  )
);

const homePageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_CONFIG.domain}/#webpage`,
      url: SITE_CONFIG.domain,
      name: "GETPIN Dijital | Web Sitesi Kurulumu, Google Ads, Haritalar SEO & Meta Reklam Ajansı",
      description:
        "GETPIN Dijital (getpindijital.com) — Modern ve hızlı web sitesi kurulumu, yüksek ROAS odaklı Google Ads yönetimi, Google Haritalar yerel SEO ve Instagram & Meta reklam ajansı.",
      isPartOf: { "@id": `${SITE_CONFIG.domain}/#website` },
      about: { "@id": `${SITE_CONFIG.domain}/#organization` },
      inLanguage: "tr-TR",
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_CONFIG.domain}/#services-list`,
      name: "GETPIN Dijital Hizmetleri",
      itemListElement: SERVICES_SEO.map((srv, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: srv.title,
        url: `${SITE_CONFIG.domain}/hizmetler/${srv.slug}`,
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_CONFIG.domain}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "GETPIN Dijital hangi dijital ajans hizmetlerini sunuyor?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "GETPIN Dijital; özel tasarım modern web sitesi kurulumu, yüksek ROAS odaklı Google Ads yönetimi, Google Haritalar yerel SEO optimizasyonu ve Instagram & Meta reklam yönetimi hizmetlerini tek çatı altında sunar.",
          },
        },
        {
          "@type": "Question",
          name: "Kurumsal web sitesi kurulumu ne kadar sürer ve Google SEO uyumlu olur mu?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Proje kapsamına göre ortalama 7 ile 15 iş günü içinde teslim edilir. Tüm web sitelerimiz Next.js altyapısıyla yüksek hız, teknik SEO, Schema.org yapısal veri ve yapay zeka arama motoru (GEO) uyumluluğuyla hazırlanır.",
          },
        },
        {
          "@type": "Question",
          name: "Google Haritalar SEO ile işletmem ne zaman üst sıralara çıkar?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Google İşletme Profili optimizasyonu, bölgesel anahtar kelime kurgusu ve itibar stratejisi uygulandıktan sonra sektör rekabetine bağlı olarak ilk 3–6 hafta içinde görüntülenme, telefon araması ve yol tarifi artışları başlar.",
          },
        },
        {
          "@type": "Question",
          name: "Google Ads ve Instagram Meta reklamlarında bütçe nasıl yönetilir?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Tüm reklam hesapları doğrudan sizin mülkiyetinizde açılır. Negatif anahtar kelime koruması, Meta Pixel & Conversions API ve GTM dönüşüm takibi ile bütçe israfı engellenerek en yüksek ROAS hedeflenir.",
          },
        },
        {
          "@type": "Question",
          name: "GETPIN Dijital hangi şehir ve ülkelerde hizmet veriyor?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "İstanbul, Ankara, İzmir, Bursa ve Antalya başta olmak üzere Türkiye'nin tüm illerinde; ayrıca Türkçe, İngilizce ve İspanyolca dillerinde uluslararası markalara hizmet veriyoruz.",
          },
        },
      ],
    },
  ],
};

export default function HomePage() {
  return (
    <main id="main-content" className="relative min-h-screen bg-canvas text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homePageSchema) }}
      />
      <Navbar />
      <SectionProgressRail />
      <Hero />
      <VelocityMarquee />
      <Services />
      <KineticStatement />
      <Portfolio />
      <Process />
      <StatsAndTestimonials />
      <FaqSection />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
