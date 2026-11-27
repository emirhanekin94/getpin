import { ISTANBUL_AVRUPA_REGIONS } from "./istanbul-avrupa";
import { ISTANBUL_ANADOLU_REGIONS } from "./istanbul-anadolu";
import { TURKEY_PROVINCES_REGIONS } from "./provinces";
import type { RegionProfile } from "./types";

export type { RegionProfile, RegionArchetype } from "./types";
export { buildRegionContent } from "./content-builder";
export type { BuiltRegionContent } from "./content-builder";

/**
 * 39 İstanbul İlçesi (25 Avrupa + 14 Anadolu) + 10 Büyükşehir = 49 Özgün SEO Bölge Sayfası
 * Ana sayfada, üst menüde ve footer'da GÖZÜKMEZ; yalnızca /bolgeler/[slug] ve /sitemap.xml üzerinden taranır.
 */
export const SEO_REGIONS: RegionProfile[] = [
  ...TURKEY_PROVINCES_REGIONS,
  ...ISTANBUL_AVRUPA_REGIONS,
  ...ISTANBUL_ANADOLU_REGIONS,
];

export function getRegionBySlug(slug: string): RegionProfile | undefined {
  return SEO_REGIONS.find((r) => r.slug === slug);
}

export function getNeighborRegions(region: RegionProfile): RegionProfile[] {
  return region.neighbors
    .map((slug) => getRegionBySlug(slug))
    .filter((r): r is RegionProfile => Boolean(r));
}
