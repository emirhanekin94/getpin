export type RegionArchetype =
  | "corporate-luxury"
  | "industrial-b2b"
  | "health-clinic-hub"
  | "commerce-retail"
  | "coastal-tourism"
  | "residential-growth";

export interface RegionProfile {
  slug: string;
  city: string;
  district?: string;
  displayName: string;
  regionGroup: "Avrupa Yakası" | "Anadolu Yakası" | "Büyükşehir";
  archetype: RegionArchetype;
  competitionLevel: "Çok Yüksek" | "Yüksek" | "Orta-Yüksek" | "Hızla Büyüyen";
  neighborhoods: string[];
  keySectors: string[];
  sampleQueries: string[];
  uniqueLeadEssay: string;
  uniqueLocalOpportunity: string;
  neighbors: string[];
}
