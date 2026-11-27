import type { RegionProfile } from "./types";

export const TURKEY_PROVINCES_REGIONS: RegionProfile[] = [
  {
    slug: "istanbul-dijital-ajans",
    city: "İstanbul",
    displayName: "İstanbul",
    regionGroup: "Büyükşehir",
    archetype: "corporate-luxury",
    competitionLevel: "Çok Yüksek",
    neighborhoods: ["Levent & Maslak", "Kadıköy & Bağdat Caddesi", "Nişantaşı & Şişli", "Ataşehir Finans Merkezi", "İkitelli & Tuzla OSB"],
    keySectors: ["Kurumsal & Finans", "Sağlık Turizmi & Klinikler", "E-Ticaret & Moda", "Sanayi, Lojistik & Teknoloji"],
    sampleQueries: ["İstanbul dijital ajans", "İstanbul web sitesi kurulumu", "İstanbul Google Ads ve Haritalar SEO"],
    uniqueLeadEssay:
      "39 ilçesi ve Türkiye ekonomisinin kalbi olan ticari hacmiyle İstanbul, dijital pazarlamada en yüksek rekabetin ve en büyük fırsatların yaşandığı metropoldür. Avrupa ve Anadolu yakasının her semtinde farklı müşteri davranışları hakimdir ve tek tip stratejiler burada bütçe kaybına yol açar.",
    uniqueLocalOpportunity:
      "GETPIN Dijital olarak İstanbul'un 39 ilçesinin tamamında ilçe bazlı Google Haritalar SEO, yüksek dönüşümlü Next.js web sitesi kurulumu, negatif kelime kontrollü Google Ads ve Instagram & Meta performans kampanyalarıyla markanızı rakiplerinizin önüne taşıyoruz.",
    neighbors: ["kadikoy-dijital-ajans", "besiktas-dijital-ajans", "sisli-dijital-ajans", "atasehir-dijital-ajans"],
  },
  {
    slug: "ankara-dijital-ajans",
    city: "Ankara",
    displayName: "Ankara",
    regionGroup: "Büyükşehir",
    archetype: "corporate-luxury",
    competitionLevel: "Çok Yüksek",
    neighborhoods: ["Çankaya", "Çukurambar", "Söğütözü", "Ümitköy & Çayyolu", "OSTİM & İvedik OSB", "Yenimahalle"],
    keySectors: ["Savunma, Teknoloji & Mühendislik", "Hukuk, Danışmanlık & Kurumsal", "OSTİM Üretim & Makine", "Özel Klinikler & Eğitim"],
    sampleQueries: ["Ankara dijital ajans", "Çankaya kurumsal web sitesi", "OSTİM Google Ads yönetimi"],
    uniqueLeadEssay:
      "Çukurambar ve Söğütözü'nün kurumsal ofis kültürü, Çankaya ve Çayyolu'nun yüksek nitelikli sağlık-hizmet talebi ve OSTİM-İvedik OSB'nin dev üretim gücüyle Ankara, kurumsal ciddiyetin ve teknik güvenin ön planda olduğu stratejik bir pazardır.",
    uniqueLocalOpportunity:
      "Ankara'daki kurumsal firmalar, mühendislik şirketleri ve klinikler için abartıdan uzak, klas, ışık hızında açılan web siteleri ve veri odaklı Google Ads + Haritalar SEO çalışmaları doğrudan nitelikli B2B ve randevu dönüşümü üretir.",
    neighbors: ["istanbul-dijital-ajans", "eskisehir-dijital-ajans", "konya-dijital-ajans"],
  },
  {
    slug: "izmir-dijital-ajans",
    city: "İzmir",
    displayName: "İzmir",
    regionGroup: "Büyükşehir",
    archetype: "coastal-tourism",
    competitionLevel: "Yüksek",
    neighborhoods: ["Konak & Alsancak", "Karşıyaka & Bostanlı", "Bornova & Bayraklı", "Urla & Çeşme", "Atatürk OSB"],
    keySectors: ["Dış Ticaret & Liman Lojistiği", "Estetik, Diş & Sağlık Turizmi", "Turizm, Gastronomi & Otelcilik", "E-Ticaret & Yazılım"],
    sampleQueries: ["İzmir dijital ajans", "Alsancak web sitesi tasarımı", "İzmir Google Haritalar SEO"],
    uniqueLeadEssay:
      "Bayraklı ve Alsancak'ın modern iş kuleleri, Karşıyaka-Bostanlı'nın yüksek sosyal yaşam dinamizmi, Urla-Çeşme turizm hattı ve Atatürk OSB'nin ihracat gücüyle İzmir, estetik tasarım diline en çok değer veren şehirlerin başında gelir.",
    uniqueLocalOpportunity:
      "İzmir'de markaların ferah, modern arayüzlü web siteleriyle güven kazanması; yerel Google Haritalar liderliği ve Reels odaklı Instagram reklamlarıyla birleştiğinde hem şehir içi hem de Ege geneli yüksek müşteri akışı yakalanır.",
    neighbors: ["istanbul-dijital-ajans", "bursa-dijital-ajans", "antalya-dijital-ajans"],
  },
  {
    slug: "bursa-dijital-ajans",
    city: "Bursa",
    displayName: "Bursa",
    regionGroup: "Büyükşehir",
    archetype: "industrial-b2b",
    competitionLevel: "Yüksek",
    neighborhoods: ["Nilüfer & FSM Bulvarı", "Osmangazi", "Bursa OSB & NOSAB", "İnegöl Mobilya Havzası", "Mudanya"],
    keySectors: ["Otomotiv & Yan Sanayi", "Tekstil & İnegöl Mobilya İhracatı", "Makine & Endüstriyel Üretim", "Özel Sağlık & Gayrimenkul"],
    sampleQueries: ["Bursa dijital ajans", "Nilüfer web tasarım", "İnegöl mobilya Google Ads ve Instagram"],
    uniqueLeadEssay:
      "Otomotiv, makine, tekstil ve İnegöl mobilya sanayisiyle Türkiye'nin üretim lokomotiflerinden olan Bursa; Nilüfer'in modern ticari yaşamıyla birleşerek hem güçlü B2B ihracat hem de yoğun yerel hizmet ekonomisi sunar.",
    uniqueLocalOpportunity:
      "Bursa'daki üretici ve mobilya markaları için Türkçe-İngilizce-İspanyolca çok dilli web siteleri ile Google Arama Ağı ve Meta katalog reklamları, doğrudan aracı olmadan Türkiye geneli ve yurt dışı satış kanalları açar.",
    neighbors: ["istanbul-dijital-ajans", "kocaeli-dijital-ajans", "eskisehir-dijital-ajans"],
  },
  {
    slug: "antalya-dijital-ajans",
    city: "Antalya",
    displayName: "Antalya",
    regionGroup: "Büyükşehir",
    archetype: "coastal-tourism",
    competitionLevel: "Çok Yüksek",
    neighborhoods: ["Muratpaşa & Lara", "Konyaaltı", "Belek & Kemer", "Alanya", "Kaş & Kalkan"],
    keySectors: ["Sağlık Turizmi & Estetik/Diş", "Otelcilik, Villa Kiralama & Turizm", "Uluslararası Gayrimenkul", "Gastronomi & Deneyim Turizmi"],
    sampleQueries: ["Antalya sağlık turizmi web sitesi", "Lara klinik Google Ads", "Antalya dijital ajans"],
    uniqueLeadEssay:
      "Yılda milyonlarca uluslararası ziyaretçiyi ağırlayan Antalya; sağlık turizmi, lüks otelcilik, villa kiralama ve yabancıya gayrimenkul satışında küresel ölçekte rekabet eden benzersiz bir dijital pazardır.",
    uniqueLocalOpportunity:
      "Antalya işletmeleri için Türkçe, İngilizce ve İspanyolca destekli yüksek hızlı web siteleri, yurt dışı hedefli Google Ads kampanyaları ve çok dilli Google Haritalar optimizasyonu, döviz bazlı doğrudan müşteri kazanımını katlar.",
    neighbors: ["izmir-dijital-ajans", "konya-dijital-ajans", "adana-dijital-ajans"],
  },
  {
    slug: "kocaeli-dijital-ajans",
    city: "Kocaeli",
    displayName: "Kocaeli",
    regionGroup: "Büyükşehir",
    archetype: "industrial-b2b",
    competitionLevel: "Yüksek",
    neighborhoods: ["İzmit", "Gebze & GOSB", "Başiskele", "Çayırova", "Kartepe", "Gölcük"],
    keySectors: ["Gebze OSB & Ağır Sanayi", "Lojistik, Liman & Kimya", "Bilişim Vadisi & Teknoloji", "Özel Sağlık & Gayrimenkul"],
    sampleQueries: ["Gebze OSB kurumsal web sitesi", "İzmit dijital ajans", "Kocaeli Google Ads ve SEO"],
    uniqueLeadEssay:
      "Gebze Organize Sanayi Bölgesi, Bilişim Vadisi, limanlar ve İzmit ticaret merkeziyle Kocaeli, İstanbul Anadolu Yakası'nın hemen bitişiğinde Türkiye'nin en yoğun sanayi ve B2B üretim hacmini barındırır.",
    uniqueLocalOpportunity:
      "Gebze ve İzmit'teki sanayi kuruluşları, mühendislik firmaları ve yerel sağlık/hizmet işletmeleri için teknik SEO uyumlu kurumsal web siteleri ve yüksek niyetli Google Ads yönetimi doğrudan yeni B2B müşteriler getirir.",
    neighbors: ["tuzla-dijital-ajans", "istanbul-dijital-ajans", "bursa-dijital-ajans"],
  },
  {
    slug: "adana-dijital-ajans",
    city: "Adana",
    displayName: "Adana",
    regionGroup: "Büyükşehir",
    archetype: "commerce-retail",
    competitionLevel: "Orta-Yüksek",
    neighborhoods: ["Seyhan", "Çukurova & Turgut Özal Bulvarı", "Yüreğir", "Hacı Sabancı OSB", "Ziyapaşa"],
    keySectors: ["Tarım, Gıda & Tekstil Sanayisi", "Özel Klinikler & Sağlık", "Gastronomi & Perakende", "İnşaat & Gayrimenkul"],
    sampleQueries: ["Adana dijital ajans", "Çukurova web tasarım", "Adana Google Haritalar ve Instagram reklam"],
    uniqueLeadEssay:
      "Çukurova'nın ticaret başkenti Adana; Ziyapaşa ve Turgut Özal Bulvarı'nın hareketli marka yaşamı ile Hacı Sabancı OSB'nin üretim gücünü birleştirerek tüm Güney Anadolu'ya hitap eden canlı bir pazar sunar.",
    uniqueLocalOpportunity:
      "Adana'da Instagram ve Google Haritalar etkileşim oranları Türkiye ortalamasının üzerindedir; hızlı açılan modern bir web sitesiyle bu iki kanalı birleştiren markalar bölgede hızla ilk tercih haline gelir.",
    neighbors: ["gaziantep-dijital-ajans", "antalya-dijital-ajans", "konya-dijital-ajans"],
  },
  {
    slug: "konya-dijital-ajans",
    city: "Konya",
    displayName: "Konya",
    regionGroup: "Büyükşehir",
    archetype: "industrial-b2b",
    competitionLevel: "Orta-Yüksek",
    neighborhoods: ["Selçuklu", "Meram", "Karatay", "Konya OSB", "Büsan Sanayi"],
    keySectors: ["Makine, Tarım Ekipmanları & Yedek Parça", "Gıda & İhracat Sanayisi", "Ayakkabı & Otomotiv", "İnşaat & Özel Sağlık"],
    sampleQueries: ["Konya OSB web tasarım", "Konya makine ihracat Google Ads", "Selçuklu dijital ajans"],
    uniqueLeadEssay:
      "Türkiye'nin en güçlü makine, tarım teknolojileri ve yedek parça üretim merkezlerinden biri olan Konya; Büsan ve Konya OSB'den 100'den fazla ülkeye ihracat yapan binlerce dinamik işletmeye ev sahipliği yapar.",
    uniqueLocalOpportunity:
      "Konya'daki sanayi ve ticaret firmaları için çok dilli ürün vitrinine sahip hızlı web siteleri ve yurt içi/yurt dışı Google Arama Ağı kampanyaları, fuar dönemleri dışında da yıl boyu sürekli müşteri talebi oluşturur.",
    neighbors: ["ankara-dijital-ajans", "antalya-dijital-ajans", "eskisehir-dijital-ajans"],
  },
  {
    slug: "gaziantep-dijital-ajans",
    city: "Gaziantep",
    displayName: "Gaziantep",
    regionGroup: "Büyükşehir",
    archetype: "industrial-b2b",
    competitionLevel: "Yüksek",
    neighborhoods: ["Şehitkamil", "Şahinbey", "Gaziantep OSB (1-5. Bölge)", "İbrahimli", "Karataş"],
    keySectors: ["Halı, Tekstil & Gıda İhracatı", "Gastronomi & Online E-Ticaret", "Ambalaj & Plastik Sanayisi", "Sağlık & İnşaat"],
    sampleQueries: ["Gaziantep dijital ajans", "Gaziantep OSB kurumsal web sitesi", "Gaziantep e-ticaret reklam"],
    uniqueLeadEssay:
      "5 büyük organize sanayi bölgesiyle Türkiye'nin ihracat devlerinden olan Gaziantep, aynı zamanda dünya çapında tanınan gastronomisiyle e-ticaret ve online sipariş hacminde rekor büyüme gösteren bir iş merkezidir.",
    uniqueLocalOpportunity:
      "Gaziantep'teki ihracatçı fabrikalar için çok dilli B2B web siteleri ve Google Ads; gastronomi, gıda ve perakende markaları içinse yüksek hızlı e-ticaret siteleri + Instagram/Meta reklamları olağanüstü satış artışı sağlar.",
    neighbors: ["adana-dijital-ajans", "konya-dijital-ajans", "ankara-dijital-ajans"],
  },
  {
    slug: "eskisehir-dijital-ajans",
    city: "Eskişehir",
    displayName: "Eskişehir",
    regionGroup: "Büyükşehir",
    archetype: "commerce-retail",
    competitionLevel: "Orta-Yüksek",
    neighborhoods: ["Tepebaşı", "Odunpazarı", "Bağlar", "Vişnelik", "Eskişehir OSB"],
    keySectors: ["Havacılık, Raylı Sistemler & Sanayi", "Üniversite, Eğitim & Gençlik Markaları", "Kafe, Gastronomi & Tasarım", "Özel Klinikler & Teknoloji"],
    sampleQueries: ["Eskişehir dijital ajans", "Tepebaşı web sitesi kurulumu", "Eskişehir Google Haritalar SEO"],
    uniqueLeadEssay:
      "Genç, dinamik ve dijital adaptasyonu çok yüksek nüfusu, Eskişehir OSB'nin ileri teknoloji üretimi ve canlı şehir kültürüyle Eskişehir, modern tasarım ve sosyal medya iletişiminin en hızlı karşılık bulduğu şehirlerden biridir.",
    uniqueLocalOpportunity:
      "Eskişehir'deki yerel işletmeler, klinikler, eğitim kurumları ve OSB firmaları için estetik bir web sitesi ile Google Haritalar + Instagram reklam entegrasyonu, çok verimli maliyetlerle yüksek marka bilinirliği ve müşteri dönüşümü üretir.",
    neighbors: ["ankara-dijital-ajans", "bursa-dijital-ajans", "istanbul-dijital-ajans"],
  },
];
