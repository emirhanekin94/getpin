import type { RegionProfile, RegionArchetype } from "./types";

export interface BuiltRegionContent {
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  heroHeadline: string;
  serifWord: string;
  marketSectionTitle: string;
  marketParagraphs: string[];
  serviceEssays: {
    num: string;
    slug: string;
    title: string;
    highlight: string;
    paragraphs: string[];
    bullets: string[];
  }[];
  geoSectionTitle: string;
  geoParagraphs: string[];
  roadmapSteps: {
    period: string;
    title: string;
    detail: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

function hashSlug(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) {
    h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return h;
}

function pick<T>(arr: T[], seed: number): T {
  return arr[seed % arr.length];
}

const ARCHETYPE_TONE: Record<
  RegionArchetype,
  {
    heroTemplates: ((name: string) => { headline: string; serif: string })[];
    marketTitles: ((name: string) => string)[];
    buyerBehavior: (r: RegionProfile) => string;
    webAngle: (r: RegionProfile) => string;
    adsAngle: (r: RegionProfile) => string;
    mapsAngle: (r: RegionProfile) => string;
    metaAngle: (r: RegionProfile) => string;
  }
> = {
  "corporate-luxury": {
    heroTemplates: [
      (n) => ({
        headline: `${n} markaları için prestijli web tasarım ve performans reklamcılığı.`,
        serif: "prestijli",
      }),
      (n) => ({
        headline: `${n} iş dünyasında dijital otorite ve ölçülebilir büyüme.`,
        serif: "otorite",
      }),
    ],
    marketTitles: [
      (n) => `${n} Kurumsal Pazarında Dijital Kalite Neden Belirleyici?`,
      (n) => `${n} Bölgesinde Yüksek Segment Müşteriye Ulaşmanın Yolları`,
    ],
    buyerBehavior: (r) =>
      `${r.displayName} bölgesinde özellikle ${r.neighborhoods.slice(0, 3).join(", ")} aksındaki karar vericiler ve yüksek alım gücüne sahip tüketiciler, bir firmayı aramadan önce mutlaka web sitesini, mobil açılış hızını ve Google üzerindeki itibarını inceler. ${r.keySectors[0]} ve ${r.keySectors[1]} gibi rekabetin yüksek olduğu alanlarda sıradan bir tasarım, potansiyel müşterinin ilk 5 saniyede rakibe yönelmesine sebep olur.`,
    webAngle: (r) =>
      `${r.displayName} merkezli ${r.keySectors.slice(0, 2).join(" ve ")} markaları için hazırladığımız Next.js web siteleri, ortalama 0.6 saniyelik açılış hızıyla kurumsal prestiji ilk temasta hissettirir. ${r.neighborhoods[0]} ve ${r.neighborhoods[1]} çevresinden gelen mobil ziyaretçiler, karmaşık formlar yerine sade tipografi, net hizmet kurgusu ve tek tıkla WhatsApp/telefon akışıyla kolayca teklif talebi bırakır.`,
    adsAngle: (r) =>
      `${r.displayName} gibi tıklama rekabetinin ${r.competitionLevel.toLowerCase()} olduğu bir pazarda rastgele açılan reklamlar bütçeyi hızla tüketir. "${r.sampleQueries[0]}" ve "${r.sampleQueries[1]}" gibi satın alma niyeti yüksek aramaları hedefleyip alakasız sorguları negatif kelime listeleriyle filtreleyerek tıklama maliyetini düşürüyor, sadece nitelikli kurumsal talepleri yakalıyoruz.`,
    mapsAngle: (r) =>
      `${r.neighborhoods.join(", ")} lokasyonlarında yapılan "yakınımdaki" ve semt bazlı aramalarda Google Haritalar ilk 3 (Local Pack) içerisinde görünmek, reklam bütçesi harcamadan prestijli müşteri akışı sağlar. İşletme profilinizin kategori mimarisi, hizmet açıklamaları, görsel güncelliği ve yerel SEO sinyallerini ${r.displayName} özelinde optimize ediyoruz.`,
    metaAngle: (r) =>
      `${r.displayName} hedef kitlesi Instagram'da sıradan stok görsellere tepki vermez. ${r.keySectors[0]} ve ${r.keySectors[2] || r.keySectors[1]} alanlarına özel editoryal Reels kurguları, Meta Conversions API (CAPI) veri doğruluğu ve web sitenizi ziyaret eden karar vericilere yönelik akıllı yeniden pazarlama (retargeting) katmanlarıyla marka bilinirliğini doğrudan randevuya çeviriyoruz.`,
  },
  "industrial-b2b": {
    heroTemplates: [
      (n) => ({
        headline: `${n} sanayi ve ticaret firmaları için güçlü dijital büyüme.`,
        serif: "güçlü",
      }),
      (n) => ({
        headline: `${n} üreticilerini Türkiye ve dünya pazarlarına bağlayan dijital sistemler.`,
        serif: "dünya",
      }),
    ],
    marketTitles: [
      (n) => `${n} Sanayi ve B2B Ekosisteminde Dijital Müşteri Kazanımı`,
      (n) => `${n} Üretici ve Toptancıları Google'da Nasıl Öne Çıkar?`,
    ],
    buyerBehavior: (r) =>
      `${r.displayName} bölgesinde ${r.neighborhoods.slice(0, 3).join(", ")} ekseninde faaliyet gösteren ${r.keySectors[0]} ve ${r.keySectors[1]} şirketleri için yeni müşteri kazanımı artık sadece fuar ve referanslarla sınırlı değil. Satın alma müdürleri, tedarikçilerini doğrudan Google üzerinden teknik anahtar kelimelerle araştırıyor ve kurumsal web sitesi güçlü olmayan üreticileri ilk aşamada eliyor.`,
    webAngle: (r) =>
      `${r.displayName} üreticileri ve B2B tedarikçileri için Türkçe, İngilizce ve İspanyolca çok dilli kurumsal web siteleri ile ürün katalog altyapıları kuruyoruz. Teknik şartname, ürün grupları ve hızlı teklif modülleri sayesinde ${r.neighborhoods[0]} ve ${r.neighborhoods[1]} merkezli firmanız 7/24 yurt içi ve ihracat teklifi toplayan bir dijital satış merkezine dönüşür.`,
    adsAngle: (r) =>
      `B2B aramalarda hacim daha niş ama sipariş tutarı çok yüksektir. "${r.sampleQueries[0]}" ve "${r.sampleQueries[2] || r.sampleQueries[1]}" gibi doğrudan tedarikçi arayan kurumsal sorgularda en üst sırada yer alarak, toptan alıcıları ve proje yöneticilerini doğrudan satış ekibinize bağlıyoruz.`,
    mapsAngle: (r) =>
      `${r.displayName} sanayi siteleri, ticaret merkezleri ve ${r.neighborhoods.slice(0, 3).join(", ")} bölgelerinde lojistik sevkiyat, showroom ziyareti ve doğrudan telefon aramaları için Google Haritalar doğruluğu hayati önem taşır. Doğru pin konumu, sektörel kategoriler ve güncel tesis görselleriyle bölgenizdeki ilk aranan tedarikçi olmanızı sağlıyoruz.`,
    metaAngle: (r) =>
      `B2B ve toptan ticarette Instagram & Meta reklamları yalnızca perakende için değil; üretim tesisinizi, makine parkurunuzu ve referans projelerinizi sektör profesyonellerine göstermek için olağanüstü bir güven aracıdır. Web sitenizi ziyaret eden alıcılara yönelik yeniden pazarlama kampanyalarıyla teklif geri dönüş oranını belirgin şekilde artırıyoruz.`,
  },
  "health-clinic-hub": {
    heroTemplates: [
      (n) => ({
        headline: `${n} klinikleri ve markaları için yüksek dönüşümlü dijital strateji.`,
        serif: "dönüşümlü",
      }),
      (n) => ({
        headline: `${n} bölgesinde güven veren tasarım ve sürdürülebilir hasta-müşteri akışı.`,
        serif: "güven",
      }),
    ],
    marketTitles: [
      (n) => `${n} Bölgesinde Sağlık ve Hizmet Aramalarında Güven İnşası`,
      (n) => `${n} Pazarında Randevu ve Müşteri Dönüşümünü Artırma Rehberi`,
    ],
    buyerBehavior: (r) =>
      `${r.displayName} ilçesinde ${r.neighborhoods.slice(0, 4).join(", ")} gibi merkezi noktalarda ${r.keySectors[0]} ve ${r.keySectors[1]} alanında hizmet arayan kullanıcılar karar vermeden önce ortalama 3 ila 5 farklı işletmeyi karşılaştırır. İlk açılan, estetik güven veren, şeffaf bilgi sunan ve Google Haritalar'da güçlü yorum profiline sahip markalar randevuların aslan payını alır.`,
    webAngle: (r) =>
      `${r.displayName} bölgesindeki klinikler, uzmanlık merkezleri ve seçkin işletmeler için mobil öncelikli, 90+ PageSpeed skorlu ve anında WhatsApp randevu entegrasyonlu web siteleri kuruyoruz. Özellikle ${r.neighborhoods[0]} ve ${r.neighborhoods[1]} çevresinde mobil arama yapan kullanıcılar tek dokunuşla uzman ekibinize ulaşır.`,
    adsAngle: (r) =>
      `Sağlık ve hizmet aramalarında reklam politikalarına tam uyum ve yüksek Kalite Puanı şarttır. "${r.sampleQueries[0]}" gibi yüksek dönüşümlü kelimelerde doğru açılış sayfası eşleştirmesi ve GTM telefon/WhatsApp dönüşüm takibi kurarak bütçenizin her kuruşunu gerçek randevuya dönüştürüyoruz.`,
    mapsAngle: (r) =>
      `${r.displayName} sakinleri doktor, diş kliniği, estetik merkezi veya yerel hizmet ararken ilk olarak Google Haritalar'daki yıldız puanına, mesafeye ve güncel fotoğraflara bakar. ${r.neighborhoods.slice(0, 3).join(", ")} odaklı yerel SEO optimizasyonuyla harita paketinde ilk 3 sırada kalıcı olmanızı hedefliyoruz.`,
    metaAngle: (r) =>
      `Instagram Reels ve hikaye akışında bilgilendirici, güven veren ve görsel kalitesi yüksek içeriklerle ${r.displayName} ve çevre ilçelerdeki hedef kitlenize ulaşıyoruz. Meta Pixel + Conversions API altyapısıyla DM ve WhatsApp üzerinden sürekli randevu ve bilgi talebi oluşturan huniler kuruyoruz.`,
  },
  "commerce-retail": {
    heroTemplates: [
      (n) => ({
        headline: `${n} işletmeleri için satış odaklı web sitesi ve dijital reklamlar.`,
        serif: "satış",
      }),
      (n) => ({
        headline: `${n} ticaretini dijitalde büyüten modern web ve harita çözümleri.`,
        serif: "büyüten",
      }),
    ],
    marketTitles: [
      (n) => `${n} Cadde ve Perakende Ticaretinde Dijital Dönüşüm`,
      (n) => `${n} Bölgesinde Yerel Talebi Doğrudan Satışa Çevirmek`,
    ],
    buyerBehavior: (r) =>
      `${r.displayName} genelinde ${r.neighborhoods.slice(0, 4).join(", ")} gibi ticari yoğunluğu yüksek akslarda tüketiciler, mağazaya gitmeden veya hizmet almadan önce telefonlarından hızlıca araştırma yapar. ${r.keySectors[0]} ve ${r.keySectors[1]} kategorilerinde Google'da ilk sayfada görünmeyen işletmeler günlük talebin büyük kısmını kaçırır.`,
    webAngle: (r) =>
      `${r.displayName} işletmeleri için hem hızlı açılan kurumsal web siteleri hem de sepet dönüşümü yüksek e-ticaret vitrinleri geliştiriyoruz. Mobil kullanıcıların saniyeler içinde ürün veya hizmetinizi inceleyip telefon ya da WhatsApp üzerinden sipariş/bilgi verebildiği pürüzsüz arayüzler sunuyoruz.`,
    adsAngle: (r) =>
      `Bölgesel arama niyetini yakalamak için "${r.sampleQueries[0]}" ve "${r.sampleQueries[1]}" gibi doğrudan aksiyon odaklı sorgularda nokta atışı Google Arama Ağı ve Performance Max kampanyaları kuruyoruz. Sadece ${r.displayName} ve belirlediğiniz çevre yarıçapına reklam göstererek bütçe kaybını sıfıra indiriyoruz.`,
    mapsAngle: (r) =>
      `Fiziksel mağazası, ofisi veya servisi bulunan ${r.displayName} işletmeleri için Google Haritalar en yüksek getirili ücretsiz müşteri kanalıdır. ${r.neighborhoods.slice(0, 3).join(", ")} mahallelerinde yol tarifi ve telefon tıklamalarını artıran tam kapsamlı yerel SEO çalışması yürütüyoruz.`,
    metaAngle: (r) =>
      `Instagram ve Facebook'ta ${r.displayName} merkezli lokasyon hedeflemesi yaparak vitrininizi binlerce potansiyel müşterinin ekranına taşıyoruz. Katalog reklamları, dinamik yeniden pazarlama ve doğrudan WhatsApp mesaj kampanyalarıyla sosyal medya bütçenizi somut ciroya dönüştürüyoruz.`,
  },
  "coastal-tourism": {
    heroTemplates: [
      (n) => ({
        headline: `${n} turizm ve yaşam markaları için çok dilli dijital deneyim.`,
        serif: "çok dilli",
      }),
      (n) => ({
        headline: `${n} destinasyonunda komisyonsuz rezervasyon ve harita liderliği.`,
        serif: "liderliği",
      }),
    ],
    marketTitles: [
      (n) => `${n} Turizm, Gastronomi ve Yaşam Sektöründe Dijital Görünürlük`,
      (n) => `${n} Bölgesinde Yerli ve Yabancı Ziyaretçileri Doğrudan Çekmek`,
    ],
    buyerBehavior: (r) =>
      `${r.displayName} bölgesinde ${r.neighborhoods.slice(0, 4).join(", ")} noktalarını ziyaret eden yerli ve yabancı misafirlerin neredeyse tamamı konaklama, yeme-içme, gayrimenkul ve deneyim seçimlerini anlık mobil aramalarla yapar. ${r.keySectors[0]} ve ${r.keySectors[1]} alanında yüksek görsel kalite ve çok dilli erişim doğrudan rezervasyon oranını belirler.`,
    webAngle: (r) =>
      `${r.displayName} otelleri, restoranları, villaları ve turizm markaları için Türkçe, İngilizce ve İspanyolca destekli, ultra hızlı ve estetik web siteleri kuruyoruz. Ziyaretçiyi aracı portallara yüksek komisyon ödemeden doğrudan WhatsApp veya rezervasyon formunuza yönlendiriyoruz.`,
    adsAngle: (r) =>
      `Sezon içi ve sezon dışı doluluğu korumak için "${r.sampleQueries[0]}" ve "${r.sampleQueries[1]}" gibi yüksek niyetli aramalarda hem Türkiye içi hem de Avrupa/uluslararası hedefli Google Ads kampanyaları yönetiyoruz.`,
    mapsAngle: (r) =>
      `Turistlerin ve hafta sonu ziyaretçilerinin %80'inden fazlası ${r.neighborhoods.slice(0, 3).join(", ")} çevresinde gideceği yeri doğrudan Google Haritalar'dan seçer. Çok dilli işletme profili, doğru kategori yapısı ve yorum stratejisiyle haritalarda ilk sırada yer almanızı sağlıyoruz.`,
    metaAngle: (r) =>
      `Görsel cazibenin satın alma kararını doğrudan tetiklediği ${r.displayName} pazarında, yüksek etkileşimli Instagram Reels reklamları ve hafta sonu/tatil planlayıcılarına özel hedefleme stratejileriyle doğrudan mesaj ve rezervasyon trafiği oluşturuyoruz.`,
  },
  "residential-growth": {
    heroTemplates: [
      (n) => ({
        headline: `${n} bölgesinin büyüyen ekonomisinde dijital liderliği erken alın.`,
        serif: "liderliği",
      }),
      (n) => ({
        headline: `${n} yeni nesil işletmeleri için hızlı web sitesi ve yerel SEO.`,
        serif: "hızlı",
      }),
    ],
    marketTitles: [
      (n) => `${n} Hızla Büyüyen Pazarında Erken Dijital Konumlanmanın Gücü`,
      (n) => `${n} Yerleşim ve İş Havzasında Sürekli Müşteri Kazanımı`,
    ],
    buyerBehavior: (r) =>
      `${r.displayName} ilçesinde ${r.neighborhoods.slice(0, 4).join(", ")} bölgelerindeki yeni konut projeleri, genç aile nüfusu ve gelişen iş merkezleri her yıl dijital arama hacmini katlayarak büyütüyor. ${r.keySectors[0]} ve ${r.keySectors[1]} alanlarında bugün doğru SEO ve harita temelini atan işletmeler, gelecek yıllarda bölgenin tartışmasız lideri oluyor.`,
    webAngle: (r) =>
      `${r.displayName} bölgesindeki büyüyen markalar için modern, mobil hızı 90+ PageSpeed skorunda ve gelecekte yeni hizmet/şube eklemeye hazır ölçeklenebilir web siteleri geliştiriyoruz. Bölge sakinlerine ilk saniyeden profesyonel ve güvenilir bir marka algısı sunuyoruz.`,
    adsAngle: (r) =>
      `${r.displayName} aramalarında tıklama maliyetleri İstanbul'un aşırı doygun merkezlerine kıyasla hâlâ çok verimlidir. "${r.sampleQueries[0]}" ve "${r.sampleQueries[1]}" sorgularında akıllı Google Ads kurulumuyla yüksek ROAS ve hızlı müşteri geri dönüşü sağlıyoruz.`,
    mapsAngle: (r) =>
      `${r.neighborhoods.slice(0, 3).join(", ")} gibi hızla gelişen mahallelerde yeni taşınan aileler ve şirketler tüm ihtiyaçlarını Google Haritalar üzerinden arar. İşletmenizi harita paketinde ilk 3 sıraya taşıyarak organik ve kesintisiz telefon araması kazandırıyoruz.`,
    metaAngle: (r) =>
      `${r.displayName} ve çevresindeki genç, aktif sosyal medya kullanıcılarına yönelik lokasyon hedefli Instagram & Meta reklamlarıyla marka bilinirliğinizi hızla büyütüyor, WhatsApp ve lead formları üzerinden doğrudan satış görüşmeleri başlatıyoruz.`,
  },
};

export function buildRegionContent(region: RegionProfile): BuiltRegionContent {
  const seed = hashSlug(region.slug);
  const tone = ARCHETYPE_TONE[region.archetype];
  const heroObj = pick(tone.heroTemplates, seed)(region.displayName);
  const marketTitle = pick(tone.marketTitles, seed + 1)(region.displayName);

  const locationFull =
    region.district && region.district !== region.city
      ? `${region.displayName}, ${region.city}`
      : region.displayName;

  const seoTitle = `${region.displayName} Dijital Ajans | Web Tasarım, Ads & SEO — GETPIN`;
  const seoDescription = `${locationFull} dijital ajans: hızlı web sitesi, Google Ads, Haritalar SEO ve Meta reklamları. ${region.neighborhoods.slice(0, 2).join(", ")} odaklı büyüme — GETPIN.`;

  const seoKeywords = [
    `${region.displayName} dijital ajans`,
    `${region.displayName} web tasarım`,
    `${region.displayName} web sitesi kurulumu`,
    `${region.displayName} google ads yönetimi`,
    `${region.displayName} google haritalar seo`,
    `${region.displayName} instagram reklam ajansı`,
    `${region.displayName} yerel seo`,
    ...region.sampleQueries,
    "GETPIN Dijital",
  ];

  const marketParagraphs = [
    region.uniqueLeadEssay,
    tone.buyerBehavior(region),
    `${region.uniqueLocalOpportunity} GETPIN Dijital olarak ${region.displayName} pazarında tek kanala bağlı kalmadan; teknik SEO ve GEO uyumlu hızlı bir web sitesini, Google Haritalar yerel liderliği ve performans odaklı Google/Meta reklamlarıyla bütünleşik bir büyüme motoruna dönüştürüyoruz.`,
  ];

  const serviceEssays = [
    {
      num: "01",
      slug: "web-sitesi-tasarimi",
      title: `${region.displayName} Web Sitesi Kurulumu & Modern UI/UX`,
      highlight: "0.6 sn Açılış • 90+ PageSpeed • SEO & GEO Altyapı",
      paragraphs: [
        tone.webAngle(region),
        `Hazır ve ağır WordPress temaları yerine Next.js tabanlı statik/hibrit mimari kullandığımız için siteniz Google Core Web Vitals testlerinde yüksek performans alır. Bu hız avantajı yalnızca ziyaretçi deneyimini iyileştirmekle kalmaz; ${region.displayName} odaklı organik SEO sıralamalarınızı ve Google Ads kalite puanınızı doğrudan yukarı taşır.`,
      ],
      bullets: [
        `${region.keySectors[0]} ve ${region.keySectors[1]} için sektöre özel arayüz`,
        "Mobil öncelikli, 90+ Google PageSpeed uyumlu yazılım",
        "Türkçe, İngilizce ve İspanyolca çok dilli genişleme imkanı",
        "Schema.org yapısal veri, sitemap ve yapay zeka (GEO) uyumu",
      ],
    },
    {
      num: "02",
      slug: "google-ads-yonetimi",
      title: `${region.displayName} Google Ads Reklam Yönetimi`,
      highlight: "4.8x Hedef ROAS • Negatif Kelime Koruması",
      paragraphs: [
        tone.adsAngle(region),
        `Tüm kampanyalarda Google Tag Manager (GTM) ve GA4 dönüşüm ölçümlemesi kurarak hangi anahtar kelimenin, hangi saatte ve ${region.displayName} içinde hangi noktadan telefon araması veya WhatsApp talebi getirdiğini şeffaf biçimde raporluyoruz. Reklam hesabının tam mülkiyeti her zaman sizin adınıza kalır.`,
      ],
      bullets: [
        `${region.neighborhoods.slice(0, 3).join(", ")} hassas lokasyon hedeflemesi`,
        "Haftalık arama terimi denetimi ve negatif kelime koruması",
        "Telefon, WhatsApp ve teklif formu dönüşüm takibi",
        "Şeffaf bütçe kontrolü ve sürekli A/B reklam metni testi",
      ],
    },
    {
      num: "03",
      slug: "google-haritalar-seo",
      title: `${region.displayName} Google Haritalar & Yerel SEO`,
      highlight: "Haritalar İlk 3 (Local Pack) • Organik Aramalar",
      paragraphs: [
        tone.mapsAngle(region),
        `Google İşletme Profili tek başına açılıp bırakıldığında sıralama üretmez. ${region.displayName} özelinde birincil ve ikincil kategori optimizasyonu, hizmet menüleri, yerel anahtar kelime yoğunluğu, NAP tutarlılığı ve web sitenizle çift yönlü yerel otorite bağlantısı kurarak kalıcı harita yükselişi elde ediyoruz.`,
      ],
      bullets: [
        `${region.displayName} ve çevresi için yerel anahtar kelime haritalaması`,
        "Google İşletme Profili tam kurulum & optimizasyon",
        "Organik yorum, puanlama ve itibar stratejisi",
        "Aylık telefon, yol tarifi ve web tıklama artış raporu",
      ],
    },
    {
      num: "04",
      slug: "instagram-meta-reklamlari",
      title: `${region.displayName} Instagram & Meta Reklamları`,
      highlight: "Meta Pixel + CAPI • WhatsApp & Lead Hunisi",
      paragraphs: [
        tone.metaAngle(region),
        `Instagram'da "Öne Çıkar" butonu yerine profesyonel Meta Business Manager mimarisi kullanıyoruz. Soğuk kitleye marka tanıtımı, ilgili kullanıcılara Reels/katalog kreatifleri ve web sitenizi ziyaret edenlere özel yeniden pazarlama (retargeting) akışlarıyla ${region.displayName} pazarında öngörülebilir müşteri kazanımı sağlıyoruz.`,
      ],
      bullets: [
        "Meta Pixel ve sunucu taraflı Conversions API (CAPI) kurulumu",
        "Reels, Hikaye ve Katalog odaklı yüksek etkileşimli kreatif kurgu",
        "Doğrudan WhatsApp, Instagram DM ve hızlı Lead Form hunileri",
        "Hedef kitle kırılımı, Lookalike (Benzer) kitle ve ROAS optimizasyonu",
      ],
    },
  ];

  const geoSectionTitle = `${region.displayName} İşletmeleri İçin Yeni Nesil SEO ve GEO (Yapay Zeka Arama) Avantajı`;
  const geoParagraphs = [
    `Artık müşteriler yalnızca klasik Google aramalarına değil; ChatGPT, Google Gemini, Perplexity ve AI Overviews gibi yapay zeka arama motorlarına da "${region.sampleQueries[0]} önerisi" veya "${region.displayName} en iyi ${region.keySectors[0].toLowerCase()} firması" şeklinde doğrudan sorular soruyor. GEO (Generative Engine Optimization), markanızın bu yapay zeka yanıtlarında güvenilir kaynak olarak önerilmesini sağlayan yeni nesil optimizasyon disiplinidir.`,
    `GETPIN Dijital, ${region.displayName} merkezli işletmeniz için kurduğu web sitelerinde semantik HTML5 hiyerarşisi, JSON-LD Knowledge Graph (@graph) şemaları, yapısal SSS blokları ve llms.txt standartlarını eksiksiz uygular. Böylece hem klasik organik Google aramalarında hem de yapay zeka tabanlı aramalarda ${region.neighborhoods.slice(0, 3).join(", ")} bölgesinin otorite markası olarak konumlanırsınız.`,
  ];

  const roadmapSteps = [
    {
      period: "1. Hafta",
      title: `${region.displayName} Dijital Röntgen & Rakip Analizi`,
      detail: `${region.neighborhoods.slice(0, 3).join(", ")} bölgesindeki ilk 10 rakibinizin web hızı, harita otoritesi, reklam kelimeleri ve sosyal medya hunileri analiz edilerek büyüme planı çıkarılır.`,
    },
    {
      period: "2–3. Hafta",
      title: "Hızlı Web Sitesi & Teknik SEO/GEO Kurulumu",
      detail: `Next.js ile 90+ PageSpeed skorlu modern web siteniz yayına alınır; Schema.org yapısal verileri, Google Tag Manager, GA4 ve Meta Pixel/CAPI altyapısı eksiksiz bağlanır.`,
    },
    {
      period: "4–6. Hafta",
      title: "Google Haritalar, Google Ads & Meta Aktivasyonu",
      detail: `${region.displayName} hedefli arama kampanyaları, Google Haritalar yerel SEO çalışması ve Instagram Reels dönüşüm hunileri canlıya alınarak ilk müşteri akışı başlatılır.`,
    },
    {
      period: "2. Ay ve Sonrası",
      title: "Veri Optimizasyonu, A/B Testi & Ölçekleme",
      detail: `Gerçek telefon, WhatsApp ve form dönüşüm verilerine göre tıklama maliyetleri düşürülür, kazandıran kampanyalar ölçeklenir ve organik sıralamalar kalıcı hale getirilir.`,
    },
  ];

  const faqs = [
    {
      question: `${region.displayName} bölgesindeki işletmem için tüm dijital hizmetleri tek yerden alabilir miyim?`,
      answer: `Evet. GETPIN Dijital olarak ${region.displayName} (${region.neighborhoods.slice(0, 3).join(", ")} ve tüm mahalleler) için web sitesi kurulumu, Google Ads yönetimi, Google Haritalar yerel SEO ve Instagram & Meta reklamlarını birbirine entegre tek bir strateji altında yönetiyoruz.`,
    },
    {
      question: `${region.displayName} web sitesi kurulumu ne kadar sürer ve Google PageSpeed skoru yüksek olur mu?`,
      answer: `Projenin kapsamına göre ortalama 7–15 iş günü içerisinde teslim edilir. Hazır ağır temalar yerine Next.js mimarisi kullandığımız için mobil ve masaüstünde 90+ PageSpeed hız skorları, teknik SEO ve GEO uyumu standart olarak sunulur.`,
    },
    {
      question: `${region.displayName} Google Haritalar SEO çalışması ne kadar sürede telefon araması getirir?`,
      answer: `${region.displayName} bölgesindeki rekabet düzeyi (${region.competitionLevel}) göz önüne alındığında, Google İşletme Profili optimizasyonu ve yerel SEO sinyalleri devreye alındıktan sonra genellikle ilk 3 ila 6 hafta içinde harita görüntülenmesi, yol tarifi ve telefon aramalarında net artış gözlemlenir.`,
    },
    {
      question: `${region.keySectors[0]} sektörü için Google Ads mi yoksa Instagram reklamları mı daha verimli?`,
      answer: `Google Ads sizi tam o anda aktif olarak arayan hazır müşterileri ("${region.sampleQueries[0]}" gibi) yakalar; Instagram & Meta reklamları ise ${region.displayName} çevresindeki potansiyel müşterilerde ihtiyaç ve marka güveni oluşturur. İkisini hızlı bir web sitesiyle birlikte çalıştırmak en yüksek ROAS'ı üretir.`,
    },
    {
      question: `${region.displayName} dışındaki müşterilere veya yurt dışına da ulaşabilir miyiz?`,
      answer: `Elbette. Yerel harita liderliğinizin yanında Türkçe, İngilizce ve İspanyolca çok dilli web mimarisi ve ulusal/uluslararası Google Ads & Meta hedeflemesiyle yalnızca ${region.displayName} içine değil tüm Türkiye'ye ve yurt dışına satış yapmanızı sağlıyoruz.`,
    },
  ];

  return {
    seoTitle,
    seoDescription,
    seoKeywords,
    heroHeadline: heroObj.headline,
    serifWord: heroObj.serif,
    marketSectionTitle: marketTitle,
    marketParagraphs,
    serviceEssays,
    geoSectionTitle,
    geoParagraphs,
    roadmapSteps,
    faqs,
  };
}
