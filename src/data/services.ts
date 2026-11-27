export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceDetail {
  id: string;
  slug: string;
  num: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  heroHeadline: string;
  serifWord: string;
  description: string;
  longIntro: string;
  deliverables: string[];
  statValue: string;
  statLabel: string;
  benefits: { title: string; detail: string }[];
  process: { step: string; title: string; detail: string }[];
  faqs: ServiceFAQ[];
}

export const SERVICES_SEO: ServiceDetail[] = [
  {
    id: "web",
    slug: "web-sitesi-tasarimi",
    num: "01",
    title: "Web Sitesi Tasarım & Geliştirme",
    shortTitle: "Web Sitesi Tasarımı",
    subtitle: "Kurumsal Web, E-Ticaret & Özel Arayüz",
    seoTitle: "Profesyonel Web Sitesi Tasarımı & Yazılım | GETPIN Dijital",
    seoDescription:
      "GETPIN Dijital ile SEO uyumlu, ışık hızında açılan, modern ve dönüşüm odaklı kurumsal web sitesi ve e-ticaret tasarımı. Markanızı dijitalde öne çıkarın.",
    seoKeywords: [
      "web sitesi tasarımı",
      "kurumsal web tasarım",
      "modern web sitesi ajansı",
      "e-ticaret sitesi yapımı",
      "next.js web tasarım",
      "getpin dijital",
    ],
    heroHeadline: "Markanıza prestij ve müşteri kazandıran web siteleri.",
    serifWord: "prestij",
    description:
      "Hazır şablonlar kullanmadan, markanızın karakterini yansıtan ferah, modern ve yüksek hızlı web siteleri tasarlıyoruz. Ziyaretçinin ilk saniyede güven duyduğu ve kolayca aksiyon aldığı bir deneyim kurguluyoruz.",
    longIntro:
      "Bir web sitesi sadece dijital bir kartvizit değil, 7/24 çalışan en güçlü satış temsilcinizdir. GETPIN Dijital olarak hazır ve yavaş temalar yerine; Next.js ve modern arayüz mühendisliğiyle saniyeler içinde açılan, Google teknik SEO kriterlerini %100 karşılayan ve ziyaretçiyi telefon/WhatsApp veya teklif formuna yönlendiren özel web siteleri geliştiriyoruz.",
    deliverables: [
      "Markaya Özel UI/UX Tasarım",
      "Next.js ile Işık Hızında Açılış",
      "Kusursuz Mobil & Tablet Uyumu",
      "SEO & Dönüşüm Altyapısı",
    ],
    statValue: "0.6 sn",
    statLabel: "Ortalama Sayfa Açılış Hızı",
    benefits: [
      {
        title: "Google Core Web Vitals & Hız Liderliği",
        detail:
          "Yavaş açılan siteler reklam bütçenizi boşa harcar. Kodladığımız siteler yüksek hız skorlarıyla hem Google sıralamasında hem reklam kalite puanında avantaj sağlar.",
      },
      {
        title: "Dönüşüm Odaklı Kullanıcı Deneyimi",
        detail:
          "Her başlık, buton ve form yerleşimi ziyaretçiyi karmaşaya sokmadan doğrudan iletişime ve satışa yönlendirecek şekilde tasarlanır.",
      },
      {
        title: "Teknik SEO & Yapısal Veri Altyapısı",
        detail:
          "Semantik HTML, otomatik sitemap, meta etiketleri ve Schema.org yapısal verileri ilk günden eksiksiz kurulur.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Sektör & Rakip Analizi",
        detail: "Hedef kitlenizin beklentilerini ve rakiplerinizin eksiklerini belirleyip içerik mimarisini çıkarıyoruz.",
      },
      {
        step: "02",
        title: "Özel Arayüz & Akış Tasarımı",
        detail: "Marka kimliğinize uygun ferah, modern ve akıcı geçişlere sahip sayfa tasarımını hazırlıyoruz.",
      },
      {
        step: "03",
        title: "Kodlama, Hız & SEO Entegrasyonu",
        detail: "Modern web teknolojileriyle geliştirme yapıyor, tüm hız, mobil ve Google SEO testlerini tamamlıyoruz.",
      },
    ],
    faqs: [
      {
        question: "Kurumsal bir web sitesi ne kadar sürede teslim edilir?",
        answer:
          "Projenin kapsamına göre ortalama 7 ile 15 iş günü içerisinde tasarım, yazılım, hız optimizasyonu ve SEO kurulumu tamamlanarak yayına alınır.",
      },
      {
        question: "Web sitem Google aramalarına uyumlu olacak mı?",
        answer:
          "Evet. Tüm web sitelerimizi teknik SEO standartlarına, mobil öncelikli indekslemeye, hızlı açılış sürelerine ve Schema.org yapısal verilerine tam uyumlu geliştiriyoruz.",
      },
      {
        question: "İleride yeni sayfa veya referans ekleyebilir miyiz?",
        answer:
          "Kesinlikle. Modüler ve temiz bir mimari kurduğumuz için yeni hizmet, referans veya içerik eklemek son derece hızlı ve kolaydır.",
      },
    ],
  },
  {
    id: "google-ads",
    slug: "google-ads-yonetimi",
    num: "02",
    title: "Google Ads Reklam Yönetimi",
    shortTitle: "Google Ads Yönetimi",
    subtitle: "Arama Ağı, Performance Max & Yeniden Pazarlama",
    seoTitle: "Google Ads Reklam Yönetimi & Danışmanlığı | GETPIN Dijital",
    seoDescription:
      "Bütçenizi boşa harcamayan, yüksek ROAS ve dönüşüm odaklı profesyonel Google Ads yönetimi. Arama ağı, PMax ve dönüşüm takibi ile hemen müşteri kazanın.",
    seoKeywords: [
      "google ads yönetimi",
      "google reklam ajansı",
      "google ads danışmanlığı",
      "arama ağı reklamları",
      "performance max reklam",
      "getpin dijital",
    ],
    heroHeadline: "Sizi tam o anda arayan hazır müşterilere ilk sırada ulaşın.",
    serifWord: "hazır",
    description:
      "Hizmetinizi veya ürününüzü Google'da tam o anda arayan hazır müşterilerin karşısına en üst sırada çıkmanızı sağlıyoruz. Gereksiz tıklamaları engelleyip bütçenizi doğrudan gerçek müşteri dönüşümüne odaklıyoruz.",
    longIntro:
      "Google Ads'te başarı sadece reklam açmak değil; doğru anahtar kelimeyi, doğru negatif kelime filtresiyle ve gerçek dönüşüm verisiyle yönetmektir. GETPIN Dijital olarak bütçenizi alakasız tıklamalardan koruyor, telefon araması, WhatsApp mesajı ve form dönüşümlerini kuruşu kuruşuna ölçerek reklam getirinizi (ROAS) düzenli olarak yükseltiyoruz.",
    deliverables: [
      "Yüksek Niyetli Anahtar Kelime Kurgusu",
      "Negatif Kelime & Bütçe Koruma",
      "Telefon, Form & WhatsApp Dönüşüm Takibi",
      "Şeffaf ROAS & Maliyet Raporlaması",
    ],
    statValue: "4.8x",
    statLabel: "Ortalama Reklam Getirisi (ROAS)",
    benefits: [
      {
        title: "Sıfır Bütçe İsrafı",
        detail:
          "Sürekli güncellenen negatif anahtar kelime listeleri ve lokasyon filtreleriyle sadece gerçek potansiyel müşterilerin reklamınıza tıklamasını sağlıyoruz.",
      },
      {
        title: "Tam Dönüşüm Ölçümlemesi",
        detail:
          "Google Tag Manager ve GA4 entegrasyonuyla hangi kelimenin kaç telefon araması veya teklif getirdiğini net olarak ölçüyoruz.",
      },
      {
        title: "Yüksek Kalite Puanı, Düşük Maliyet",
        detail:
          "Güçlü reklam metinleri ve hızlı açılış sayfaları sayesinde rakiplerinizden daha düşük tıklama başı maliyetle üst sıralarda yer alırsınız.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Hesap & Anahtar Kelime Stratejisi",
        detail: "Satın alma niyeti en yüksek arama terimlerini ve bölgesel rekabeti analiz ediyoruz.",
      },
      {
        step: "02",
        title: "Kampanya & Dönüşüm Kurulumu",
        detail: "Arama ağı, PMax ve yeniden pazarlama kampanyalarını GTM dönüşüm takibiyle yayına alıyoruz.",
      },
      {
        step: "03",
        title: "Haftalık Optimizasyon & Ölçekleme",
        detail: "Arama terimi raporları, teklif stratejisi ayarları ve A/B metin testleriyle maliyeti düşürüp dönüşümü artırıyoruz.",
      },
    ],
    faqs: [
      {
        question: "Google Ads için minimum ne kadar reklam bütçesi gerekir?",
        answer:
          "Sektörünüzün tıklama maliyetine ve hedeflediğiniz bölgeye göre değişir. Ücretsiz ön analizimizde size en verimli başlangıç bütçesini net verilerle sunuyoruz.",
      },
      {
        question: "Reklamlar ne zaman sonuç vermeye başlar?",
        answer:
          "Kampanyalar yayına alındığı ilk günden itibaren trafik ve aramalar başlar; ilk 2-4 hafta içinde veri optimizasyonuyla dönüşüm maliyetleri en verimli seviyeye oturur.",
      },
      {
        question: "Reklam hesabının mülkiyeti bizde mi oluyor?",
        answer:
          "Evet, Google Ads hesabınız tamamen sizin adınıza ve mülkiyetinizde açılır; tüm harcamaları ve verileri şeffaf biçimde dilediğiniz an görebilirsiniz.",
      },
    ],
  },
  {
    id: "google-maps",
    slug: "google-haritalar-seo",
    num: "03",
    title: "Google Haritalar & Yerel SEO",
    shortTitle: "Google Haritalar SEO",
    subtitle: "Bölgesel Liderlik & İşletme Profili Yönetimi",
    seoTitle: "Google Haritalar SEO & İşletme Profili Optimizasyonu | GETPIN Dijital",
    seoDescription:
      "Google Haritalar'da ilk 3 sıraya çıkın! Bölgesel SEO, Google İşletme Profili optimizasyonu ve itibar yönetimiyle telefon aramalarınızı ve yol tarifi trafiğinizi artırın.",
    seoKeywords: [
      "google haritalar seo",
      "google haritalar üst sıraya çıkma",
      "yerel seo ajansı",
      "google işletme profili optimizasyonu",
      "harita kaydı ve optimizasyon",
      "getpin dijital",
    ],
    heroHeadline: "Bölgenizdeki aramalarda Google Haritalar lideri olun.",
    serifWord: "lideri",
    description:
      "Bölgenizdeki potansiyel müşteriler arama yaptığında işletmenizin haritalarda ilk sıralarda yer almasını sağlıyoruz. Telefon aramalarınızı, yol tarifi tıklamalarınızı ve mağaza/ofis trafiğinizi organik olarak artırıyoruz.",
    longIntro:
      "Yerel hizmet arayan kullanıcıların büyük çoğunluğu doğrudan Google Haritalar'daki ilk 3 işletmeyi arıyor veya yol tarifi alıyor. GETPIN Dijital olarak işletme profilinizi kategori, hizmet, anahtar kelime, görsel geo-uyumu ve bölgesel SEO sinyalleriyle güçlendirerek reklam bütçesi ödemeden sürekli organik müşteri kazanmanızı sağlıyoruz.",
    deliverables: [
      "Google İşletme Profili Tam Optimizasyonu",
      "Bölgesel Anahtar Kelime Sıralama Çalışması",
      "Yorum & İtibar Stratejisi",
      "Rakip Harita Analizi ve Aylık Takip",
    ],
    statValue: "Top 3",
    statLabel: "Bölgesel Harita Paketi Hedefi",
    benefits: [
      {
        title: "Reklam Bütçesiz Organik Aramalar",
        detail:
          "Harita paketinde üst sıralara yerleştiğinizde her gün düzenli olarak doğrudan telefon araması ve yol tarifi trafiği elde edersiniz.",
      },
      {
        title: "Yüksek Yerel Güven & İtibar",
        detail:
          "Profesyonel profil yapısı, güncel görseller ve stratejik yorum yönetimiyle müşterinin ilk tercih ettiği marka olursunuz.",
      },
      {
        title: "Web Sitesi + Harita Sinerjisi",
        detail:
          "Yerel SEO uyumlu web sitenizle Google İşletme Profilinizi eşleştirerek bölgesel otoritenizi kalıcı hale getiriyoruz.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Bölgesel Sıralama Haritası",
        detail: "İlçe ve mahalle bazlı mevcut harita görünürlüğünüzü ve rakiplerinizin güçlü yönlerini analiz ediyoruz.",
      },
      {
        step: "02",
        title: "Profil & Yerel SEO Optimizasyonu",
        detail: "Doğru kategoriler, hizmet açıklamaları, NAP tutarlılığı ve yerel SEO sinyallerini eksiksiz uyguluyoruz.",
      },
      {
        step: "03",
        title: "Sürekli Güncelleme & Raporlama",
        detail: "Aylık performans verileri (arama, yol tarifi, web tıklaması) ile sıralama artışınızı takip ediyoruz.",
      },
    ],
    faqs: [
      {
        question: "Google Haritalar optimizasyonu ne kadar sürede etki gösterir?",
        answer:
          "Sektör rekabetine bağlı olarak ilk 3-6 hafta içinde görüntülenme, yol tarifi ve telefon aramalarında gözle görülür yükseliş başlar.",
      },
      {
        question: "Askıya alınmış veya doğrulanmamış işletme profillerinde destek veriyor musunuz?",
        answer:
          "Evet, profil kurulumu, doğrulama rehberliği ve politika uyumu konularında baştan sona teknik destek sağlıyoruz.",
      },
      {
        question: "Birden fazla şubemiz varsa yönetebilir misiniz?",
        answer:
          "Evet, her şube için ayrı yerel SEO ve bölgesel anahtar kelime stratejisi kurgulayarak tüm lokasyonlarınızı tek elden büyütüyoruz.",
      },
    ],
  },
  {
    id: "meta-ads",
    slug: "instagram-meta-reklamlari",
    num: "04",
    title: "Instagram & Meta Reklamları",
    shortTitle: "Instagram & Meta Reklamları",
    subtitle: "Hedef Kitle, Kreatif Kurgu & Satış Hunisi",
    seoTitle: "Instagram & Meta Reklam Yönetimi Ajansı | GETPIN Dijital",
    seoDescription:
      "Instagram ve Facebook reklamlarıyla sadece beğeni değil, gerçek müşteri ve satış kazanın. Meta Pixel, CAPI, Reels kreatifleri ve WhatsApp/DM dönüşüm hunileri.",
    seoKeywords: [
      "instagram reklam yönetimi",
      "meta reklam ajansı",
      "facebook instagram reklamları",
      "sosyal medya performans reklamları",
      "whatsapp reklam kampanyası",
      "getpin dijital",
    ],
    heroHeadline: "Instagram'da dikkat çeken ve satışa dönen reklam kurguları.",
    serifWord: "satışa",
    description:
      "Instagram ve Facebook'ta sadece beğeni değil; doğrudan mesaj, form ve satış getiren reklam kampanyaları kuruyoruz. Doğru kitleyi dikkat çekici görsel/video kurgularıyla buluşturup yeniden pazarlama ile satışı kapatıyoruz.",
    longIntro:
      "Instagram'da 'Öne Çıkar' butonuna basmak bütçenizin büyük kısmını boşa harcar. GETPIN Dijital olarak Meta Business Manager üzerinden gelişmiş hedefleme, Meta Pixel & Conversions API kurulumu, Reels/Hikaye odaklı yüksek etkileşimli reklam kreatifleri ve yeniden pazarlama (retargeting) hunileriyle sosyal medyayı öngörülebilir bir satış kanalına dönüştürüyoruz.",
    deliverables: [
      "Meta Pixel & Conversions API Kurulumu",
      "Reels & Hikaye Odaklı Reklam Kurgusu",
      "WhatsApp & DM Müşteri Kazanım Hunisi",
      "A/B Kreatif ve Kitle Optimizasyonu",
    ],
    statValue: "+%240",
    statLabel: "Nitelikli Müşteri & Mesaj Artışı",
    benefits: [
      {
        title: "Doğru Hedef Kitle & Lookalike Yapısı",
        detail:
          "İlgi alanı, lokasyon ve mevcut müşteri verilerinize dayalı benzer (Lookalike) hedef kitlelerle en yüksek dönüşüm potansiyeline ulaşıyoruz.",
      },
      {
        title: "Yeniden Pazarlama (Retargeting)",
        detail:
          "Web sitenizi veya Instagram profilinizi ziyaret edip henüz satın almayan kişilere özel tekliflerle tekrar görünerek satışı kapatıyoruz.",
      },
      {
        title: "WhatsApp, Form & E-Ticaret Satış Odaklı",
        detail:
          "İş modelinize göre ister doğrudan WhatsApp/DM mesajı, ister teklif formu, isterse web sitesi üzerinden doğrudan satış kampanyaları kuruyoruz.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Altyapı, Pixel & Kitle Analizi",
        detail: "Business Manager, Pixel/CAPI doğrulamasını yapıp hedef kitle segmentlerini oluşturuyoruz.",
      },
      {
        step: "02",
        title: "Kreatif & Huni Kurulumu",
        detail: "Soğuk kitle, sıcak kitle ve yeniden pazarlama katmanlarını A/B testleriyle yayına alıyoruz.",
      },
      {
        step: "03",
        title: "Performans Ölçekleme",
        detail: "En düşük maliyetle en yüksek dönüşümü getiren kreatifleri tespit edip bütçeyi kazanan setlere aktarıyoruz.",
      },
    ],
    faqs: [
      {
        question: "Instagram'da sadece 'Öne Çıkar' yapmak neden yetersiz?",
        answer:
          "Öne Çıkar seçeneği sınırlı hedefleme sunar ve dönüşüm optimizasyonu yapmaz. Meta Business Manager üzerinden kurulan kampanyalar çok daha düşük maliyetle gerçek müşteri getirir.",
      },
      {
        question: "Reklam görselleri ve metinleri konusunda destek oluyor musunuz?",
        answer:
          "Evet, yüksek tıklama ve dönüşüm getiren reklam metinleri, kreatif yönlendirmeleri ve A/B test kurgularını tamamen biz yönetiyoruz.",
      },
      {
        question: "E-ticaret sitemiz yoksa da Instagram reklamı verebilir miyiz?",
        answer:
          "Elbette. Hizmet sektörü ve yerel işletmeler için doğrudan WhatsApp, Instagram DM veya hızlı potansiyel müşteri (Lead) formu kampanyaları kuruyoruz.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES_SEO.find((s) => s.slug === slug);
}
