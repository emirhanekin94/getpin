import { ImageResponse } from "next/og";
import { SERVICES_SEO, getServiceBySlug } from "@/data/services";

export const alt = "GETPIN Dijital Hizmet Detayı";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export function generateStaticParams() {
  return SERVICES_SEO.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServiceOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  const title = service?.title ?? "GETPIN Dijital Hizmetleri";
  const headline =
    service?.heroHeadline ??
    "Markanızı dijitalde estetik ve performansla büyütüyoruz.";
  const statValue = service?.statValue ?? "4.8x";
  const statLabel = service?.statLabel ?? "Ortalama Performans";
  const num = service?.num ?? "01";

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
            {num} / HİZMET REHBERİ
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 40,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 18,
              maxWidth: 740,
            }}
          >
            <span
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: "#2563EB",
              }}
            >
              {title}
            </span>
            <span
              style={{
                fontSize: 54,
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: -1.8,
              }}
            >
              {headline}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              background: "#FFFFFF",
              border: "1px solid #E4E1D9",
              borderRadius: 28,
              padding: "32px 36px",
              minWidth: 260,
            }}
          >
            <span
              style={{
                fontSize: 56,
                fontWeight: 800,
                color: "#2563EB",
                letterSpacing: -2,
              }}
            >
              {statValue}
            </span>
            <span
              style={{
                fontSize: 18,
                color: "#5B616E",
                marginTop: 8,
                textAlign: "center",
              }}
            >
              {statLabel}
            </span>
          </div>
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
          <span>getpindijital.com/hizmetler/{slug}</span>
          <span style={{ color: "#5B616E" }}>+90 551 367 67 70</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
