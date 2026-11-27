import { ImageResponse } from "next/og";
import { SEO_REGIONS, getRegionBySlug } from "@/data/regions";

export const alt = "GETPIN Dijital Bölgesel SEO & Performans Ajansı";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export function generateStaticParams() {
  return SEO_REGIONS.map((region) => ({
    slug: region.slug,
  }));
}

export default async function RegionOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const region = getRegionBySlug(slug);

  const displayName = region?.displayName ?? "Türkiye";
  const regionGroup = region?.regionGroup ?? "Dijital Performans Ajansı";
  const neighborhoods = region?.neighborhoods.slice(0, 4).join(" • ") ?? "";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F7F6F2",
          color: "#0F1115",
          padding: "56px 68px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #E4E1D9",
            paddingBottom: 24,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: 8,
                background: "#0F1115",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 999,
                  background: "#2563EB",
                }}
              />
            </div>
            <span style={{ fontSize: 26, fontWeight: 800, letterSpacing: -1 }}>
              GETPIN <span style={{ color: "#2563EB" }}>Dijital</span>
            </span>
          </div>
          <span
            style={{
              fontSize: 18,
              color: "#2563EB",
              fontWeight: 700,
              background: "#EFF4FF",
              padding: "8px 18px",
              borderRadius: 999,
            }}
          >
            {regionGroup}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <span
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: -2,
            }}
          >
            {displayName} Dijital Ajans
          </span>
          <span style={{ fontSize: 26, color: "#2563EB", fontWeight: 700 }}>
            Web Sitesi Kurulumu • Google Ads • Haritalar SEO • Meta Reklamları
          </span>
          {neighborhoods && (
            <span style={{ fontSize: 20, color: "#5B616E" }}>
              Odak Bölgeler: {neighborhoods}
            </span>
          )}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #E4E1D9",
            paddingTop: 22,
            fontSize: 18,
            color: "#0F1115",
            fontWeight: 600,
          }}
        >
          <span>getpindijital.com/bolgeler/{slug}</span>
          <span style={{ color: "#5B616E" }}>+90 551 367 67 70</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
