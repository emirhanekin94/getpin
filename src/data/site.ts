export const SITE_CONFIG = {
  name: "GETPIN Dijital",
  shortName: "GETPIN",
  domain: "https://getpindijital.com",
  tagline: "Markanızı dijitalde estetik ve performansla büyütüyoruz.",
  phones: [
    {
      label: "Hat 1 — Proje & Web",
      display: "+90 551 367 67 70",
      raw: "905513676770",
      tel: "tel:+905513676770",
      whatsapp: "https://wa.me/905513676770",
    },
    {
      label: "Hat 2 — Reklam & Strateji",
      display: "+90 551 217 70 67",
      raw: "905512177067",
      tel: "tel:+905512177067",
      whatsapp: "https://wa.me/905512177067",
    },
  ],
  navLinks: [
    { label: "Hizmetler", href: "/#hizmetler" },
    { label: "Referanslar", href: "/#referanslar" },
    { label: "Süreç", href: "/#surec" },
    { label: "İletişim", href: "/#iletisim" },
  ],
} as const;

export function buildWhatsAppUrl(phoneRaw: string, message: string) {
  return `https://wa.me/${phoneRaw}?text=${encodeURIComponent(message)}`;
}

export const STATS = [
  { value: 120, suffix: "+", label: "Teslim Edilen Dijital Proje" },
  { value: 4.8, suffix: "x", decimals: 1, label: "Ortalama Reklam ROAS" },
  { value: 98, suffix: "%", label: "Müşteri Memnuniyet Oranı" },
  { value: 1, prefix: "#", suffix: "", label: "Google Haritalar Hedef Sıralama" },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Keşif & Dijital Röntgen",
    subtitle: "Analiz & Strateji",
    description:
      "Sektörünüzü, rakiplerinizi, arama hacimlerini ve hedef kitlenizin davranışlarını analiz ediyor; en hızlı dönüşüm getirecek yol haritasını çıkarıyoruz.",
    tags: ["Rakip Analizi", "Anahtar Kelime", "Hedef Kitle"],
  },
  {
    number: "02",
    title: "Modern UI/UX & Kurgu",
    subtitle: "Tasarım & Prototip",
    description:
      "Markanıza özel, rakiplerinizden ilk saniyede ayrışan yüksek dönüşümlü arayüzler ve reklam kreatifleri tasarlıyoruz.",
    tags: ["Özel Arayüz", "Mikro Animasyon", "Kreatif Kurgu"],
  },
  {
    number: "03",
    title: "Mühendislik & Kampanya Kurulumu",
    subtitle: "Geliştirme & Yayına Alım",
    description:
      "Işık hızında açılan modern web sitenizi kodluyor; Google Ads, Google Haritalar ve Meta Pixel/CAPI altyapılarını eksiksiz entegre ediyoruz.",
    tags: ["Next.js & Hız", "Google Ads", "Meta & Haritalar"],
  },
  {
    number: "04",
    title: "Ölçekleme & Sürekli Büyüme",
    subtitle: "Optimizasyon & Rapor",
    description:
      "Canlı verilerle A/B testleri yapıyor, reklam bütçenizi en yüksek getiriye (ROAS) göre optimize ediyor ve şeffaf büyüme raporları sunuyoruz.",
    tags: ["A/B Testi", "ROAS Artışı", "Yerel SEO"],
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Web sitemizi yeniledikten ve Google Haritalar optimizasyonunu GETPIN Dijital'e devrettikten sonra ilk 45 günde telefon aramalarımız 3 katına çıktı.",
    author: "Örnek Müşteri — Mimarlık Ofisi",
    metric: "+%310 Arama",
  },
  {
    quote:
      "Instagram ve Google Ads kampanyalarımız ilk defa bu kadar net dönüşüm getiriyor. Hem tasarım kaliteleri hem hızları gerçekten üst düzey.",
    author: "Örnek Müşteri — Estetik & Klinik",
    metric: "5.2x ROAS",
  },
  {
    quote:
      "Kendi sitelerini görünce kalitelerini anlamıştık ama bizim e-ticaret projemizde beklentimizin bile üstüne çıktılar. Mobil hız 100/100.",
    author: "Örnek Müşteri — E-Ticaret Markası",
    metric: "+%185 Satış",
  },
  {
    quote:
      "Bölgesel aramalarda artık ilk sırada çıkıyoruz. Google Haritalar ve web sitesi uyumu sayesinde her gün düzenli yeni müşteri kazanıyoruz.",
    author: "Örnek Müşteri — Otomotiv & Servis",
    metric: "Haritalar #1",
  },
];
