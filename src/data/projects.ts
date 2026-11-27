export type ProjectCategory =
  | "Tümü"
  | "Web Sitesi"
  | "Google Ads"
  | "Google Haritalar";

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, "Tümü">;
  year: string;
  domainLabel: string;
  shortDesc: string;
  fullDesc: string;
  image?: string;
  liveUrl: string;
  services: string[];
  metrics: { label: string; value: string }[];
  accentColor: string;
  surfaceTint: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Tümü",
  "Web Sitesi",
  "Google Ads",
  "Google Haritalar",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "gebze-cekici",
    title: "Gebze Çekici & Yol Yardım",
    client: "Google Ads & Web Projesi",
    category: "Google Ads",
    year: "2026",
    domainLabel: "gebzecekici.tr",
    shortDesc:
      "Yüksek niyetli Google Ads arama kampanyaları ve tek tıkla arama/WhatsApp dönüşümüne odaklı hızlı web altyapısı.",
    fullDesc:
      "Gebze ve çevresinde acil oto çekici arayan sürücüleri ilk sırada yakalayan Google Ads arama ağı kurgusu ve 0.6 sn açılış hızına sahip mobil öncelikli web sitesi.",
    liveUrl: "https://gebzecekici.tr/",
    services: ["Google Ads", "Web Tasarım", "Dönüşüm Takibi"],
    metrics: [
      { label: "Arama Hedefi", value: "İlk Sıra" },
      { label: "Açılış Hızı", value: "0.6 sn" },
      { label: "Mobil Dönüşüm", value: "Tek Tık" },
    ],
    accentColor: "#1E40AF",
    surfaceTint: "#EFF4FF",
  },
  {
    id: "marmara-cekici",
    title: "Marmara Çekici 7/24",
    client: "Google Ads & Web Projesi",
    category: "Google Ads",
    year: "2026",
    domainLabel: "marmaracekici.com",
    shortDesc:
      "Kuzey Marmara ve bölge genelinde aktif Google Ads yönetimi, negatif kelime koruması ve yüksek dönüşümlü web sitesi.",
    fullDesc:
      "7/24 acil yol yardım ve oto kurtarma aramalarında bütçe israfını önleyen negatif kelime filtreleri, yüksek Kalite Puanı ve telefon dönüşüm odaklı Google Ads yönetimi.",
    liveUrl: "https://marmaracekici.com/",
    services: ["Google Ads", "Web Sitesi", "Arama Ağı"],
    metrics: [
      { label: "Kampanya Odağı", value: "7/24 Acil" },
      { label: "Kalite Puanı", value: "Yüksek" },
      { label: "Mobil Hız", value: "98/100" },
    ],
    accentColor: "#1D4ED8",
    surfaceTint: "#EFF6FF",
  },
  {
    id: "tuzla-yol-yardim",
    title: "Tuzla Yol Yardım",
    client: "Google Ads & Web Projesi",
    category: "Google Ads",
    year: "2026",
    domainLabel: "tuzlayolyardim.com",
    shortDesc:
      "Tuzla bölgesine özel lokasyon hedefli Google Ads kampanyaları ve anında telefon/konum paylaşımı sunan web deneyimi.",
    fullDesc:
      "Tuzla ve çevre akslardaki bölgesel aramalara odaklanan, düşük tıklama maliyeti ve yüksek telefon dönüşümü üreten Google Ads + web sitesi kurulumu.",
    liveUrl: "https://tuzlayolyardim.com/",
    services: ["Google Ads", "Yerel Hedefleme", "Web Tasarım"],
    metrics: [
      { label: "Bölge Kapsamı", value: "Tuzla" },
      { label: "Tıklama Verimi", value: "Optimize" },
      { label: "Sayfa Hızı", value: "99/100" },
    ],
    accentColor: "#4338CA",
    surfaceTint: "#EEF2FF",
  },
  {
    id: "mutfak-dolabiniz",
    title: "Mutfak Dolabınız",
    client: "Google Ads & Web Tasarım",
    category: "Google Ads",
    year: "2026",
    domainLabel: "mutfakdolabiniz.com.tr",
    shortDesc:
      "Özel ölçü mutfak dolabı ve tasarım projeleri için kurgulanan modern web sitesi ve yüksek ROAS odaklı Google Ads yönetimi.",
    fullDesc:
      "Hem özel tasarım web altyapısı hem de yüksek satın alma niyetli Google Ads arama kampanyalarıyla doğrudan ölçü ve teklif talebi üreten dijital performans projesi.",
    liveUrl: "https://mutfakdolabiniz.com.tr/",
    services: ["Google Ads", "Web Sitesi", "Teklif Hunisi"],
    metrics: [
      { label: "Kapsam", value: "Web + Ads" },
      { label: "Sayfa Hızı", value: "99/100" },
      { label: "Dönüşüm", value: "Ölçü & Teklif" },
    ],
    accentColor: "#C2410C",
    surfaceTint: "#FFF7ED",
  },
  {
    id: "atasehir-cam-balkon",
    title: "Ataşehir Cam Balkon",
    client: "Web Sitesi & Yerel SEO",
    category: "Web Sitesi",
    year: "2026",
    domainLabel: "atasehircambalkon.com",
    shortDesc:
      "Kurumsal cam balkon sistemleri için modern UI/UX tasarım, hızlı teklif akışı ve SEO uyumlu web sitesi kurulumu.",
    fullDesc:
      "Ataşehir ve İstanbul Anadolu Yakası müşterilerine yönelik ürün vitrini, galeri ve doğrudan WhatsApp keşif talebi sunan kurumsal web sitesi.",
    liveUrl: "https://atasehircambalkon.com/",
    services: ["Web Sitesi", "UI/UX Tasarım", "Teknik SEO"],
    metrics: [
      { label: "Tasarım", value: "Kurumsal" },
      { label: "PageSpeed", value: "99/100" },
      { label: "SEO Altyapısı", value: "%100" },
    ],
    accentColor: "#0F766E",
    surfaceTint: "#F0FDFA",
  },
  {
    id: "umraniye-yol-yardim",
    title: "Ümraniye Yol Yardım",
    client: "Web Sitesi & Yerel SEO",
    category: "Web Sitesi",
    year: "2026",
    domainLabel: "umraniyeyolyardim.com",
    shortDesc:
      "Hem organik Google aramaları hem de reklam trafiği için yüksek hızlı, dönüşüm odaklı modern web sitesi.",
    fullDesc:
      "Ümraniye merkezli yol yardım hizmetleri için mobil kullanıcı deneyimi ön planda tutularak kodlanan, reklam ve organik SEO'ya tam uyumlu web sitesi.",
    liveUrl: "https://umraniyeyolyardim.com/",
    services: ["Web Sitesi", "Mobil Hız", "Yerel SEO"],
    metrics: [
      { label: "Açılış Süresi", value: "0.5 sn" },
      { label: "Mobil Skor", value: "100/100" },
      { label: "Ads Uyumlu", value: "Hazır" },
    ],
    accentColor: "#B45309",
    surfaceTint: "#FFFBEB",
  },
  {
    id: "bagcilar-oto-cekici",
    title: "Bağcılar Oto Çekici",
    client: "Web Sitesi & Bölgesel SEO",
    category: "Web Sitesi",
    year: "2026",
    domainLabel: "bagcilarotocekici.com",
    shortDesc:
      "Bağcılar ve Avrupa Yakası odaklı, mahalle bazlı SEO mimarisine ve yüksek reklama dönüşüm oranına sahip web sitesi.",
    fullDesc:
      "Hem organik yerel aramalarda hem de Google Ads kampanyalarında yüksek Kalite Puanı üretmek üzere geliştirilen hızlı ve dönüşüm odaklı web platformu.",
    liveUrl: "https://www.bagcilarotocekici.com/",
    services: ["Web Sitesi", "Bölgesel SEO", "Ads Altyapısı"],
    metrics: [
      { label: "Yapı", value: "Bölgesel SEO" },
      { label: "Hız Skoru", value: "99/100" },
      { label: "Dönüşüm", value: "WhatsApp & Tel" },
    ],
    accentColor: "#9F1239",
    surfaceTint: "#FFF1F2",
  },
  {
    id: "maslak-oto-cekici",
    title: "Maslak Oto Çekici",
    client: "Web Sitesi & Yerel SEO",
    category: "Web Sitesi",
    year: "2026",
    domainLabel: "maslakotocekici.com",
    shortDesc:
      "Maslak, Sarıyer ve Levent hattına özel yüksek hızlı mobil web sitesi ve anında konum/arama dönüşüm kurgusu.",
    fullDesc:
      "Maslak iş merkezi ve çevre arterlerdeki acil yol yardım talepleri için ışık hızında açılan, teknik SEO ve Google Ads uyumlu modern web sitesi.",
    liveUrl: "https://maslakotocekici.com/",
    services: ["Web Sitesi", "Mobil Öncelikli", "Yerel SEO"],
    metrics: [
      { label: "Bölge", value: "Maslak" },
      { label: "Açılış Hızı", value: "0.5 sn" },
      { label: "Mobil Skor", value: "99/100" },
    ],
    accentColor: "#0F172A",
    surfaceTint: "#F1F5F9",
  },
  {
    id: "harita-projesi-1",
    title: "Yerel İşletme — Harita Liderliği",
    client: "Google Haritalar SEO",
    category: "Google Haritalar",
    year: "2026",
    domainLabel: "maps.google.com",
    shortDesc:
      "Google İşletme Profili optimizasyonu, bölgesel anahtar kelime kurgusu ve ilk 3 harita paketi (Local Pack) çalışması.",
    fullDesc:
      "Kategori yapılandırması, hizmet açıklamaları, NAP tutarlılığı ve yerel SEO sinyalleriyle telefon aramalarını ve yol tarifi trafiğini artıran Google Haritalar çalışmamız.",
    liveUrl: "https://maps.app.goo.gl/VawMjXDm7yM1BrnVA",
    services: ["Google Haritalar", "Yerel SEO", "İlk 3 Sıra"],
    metrics: [
      { label: "Harita Hedefi", value: "Top 3" },
      { label: "Görünürlük", value: "Organik" },
      { label: "Aksiyon", value: "Arama & Rota" },
    ],
    accentColor: "#15803D",
    surfaceTint: "#F0FDF4",
  },
  {
    id: "harita-projesi-2",
    title: "Bölgesel Hizmet — Local Pack #1",
    client: "Google Haritalar SEO",
    category: "Google Haritalar",
    year: "2026",
    domainLabel: "maps.google.com",
    shortDesc:
      "Bölgesel aramalarda üst sıra görünürlüğü, yorum & itibar stratejisi ve Google İşletme Profili yönetimi.",
    fullDesc:
      "Yerel müşterilerin harita üzerinden doğrudan arama ve yol tarifi almasını sağlayan kapsamlı Google İşletme Profili ve yerel SEO optimizasyonu.",
    liveUrl: "https://maps.app.goo.gl/Bj1MiVzh9qCnamGK7",
    services: ["Google Haritalar", "İtibar Yönetimi", "Yerel SEO"],
    metrics: [
      { label: "Konum Gücü", value: "Yerel Lider" },
      { label: "Trafik", value: "Bütçesiz" },
      { label: "Doğrulama", value: "%100" },
    ],
    accentColor: "#0369A1",
    surfaceTint: "#F0F9FF",
  },
  {
    id: "harita-projesi-3",
    title: "Sektörel İşletme — Harita SEO",
    client: "Google Haritalar SEO",
    category: "Google Haritalar",
    year: "2026",
    domainLabel: "maps.google.com",
    shortDesc:
      "Yakınımdaki aramalarda öne çıkan kategori mimarisi, görsel güncelliği ve yerel otorite optimizasyonu.",
    fullDesc:
      "Bölgesel rekabette öne geçmek için uygulanan Google Haritalar kayıt, optimizasyon ve sürekli sıralama takibi çalışmamız.",
    liveUrl: "https://maps.app.goo.gl/KCrwp1zsiT1jKTy26",
    services: ["Google Haritalar", "Kategori SEO", "Sıralama Takibi"],
    metrics: [
      { label: "Harita Paketi", value: "İlk 3" },
      { label: "Erişim", value: "Bölgesel" },
      { label: "Dönüşüm", value: "Yüksek" },
    ],
    accentColor: "#2563EB",
    surfaceTint: "#EFF4FF",
  },
  {
    id: "harita-projesi-4",
    title: "Ticari İşletme — Bölgesel Otorite",
    client: "Google Haritalar SEO",
    category: "Google Haritalar",
    year: "2026",
    domainLabel: "maps.google.com",
    shortDesc:
      "İlçe bazlı harita aramalarında telefon ve yol tarifi trafiğini büyüten tam kapsamlı yerel SEO çalışması.",
    fullDesc:
      "Doğru kategori eşleştirmesi, yerel anahtar kelime yoğunluğu ve güncel görsel optimizasyonuyla organik müşteri akışı sağlayan Google Haritalar projesi.",
    liveUrl: "https://maps.app.goo.gl/1V9oKuZBBFduKiN47",
    services: ["Google Haritalar", "Yerel SEO", "Yol Tarifi Artışı"],
    metrics: [
      { label: "Sıralama", value: "Üst Sıra" },
      { label: "Trafik", value: "Organik" },
      { label: "Dönüşüm", value: "Arama Odaklı" },
    ],
    accentColor: "#0D9488",
    surfaceTint: "#F0FDFA",
  },
];
