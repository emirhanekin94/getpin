import { ImageResponse } from "next/og";

export const alt = "GETPIN Dijital — Web Tasarım, Google Ads, Haritalar & Meta Reklam Ajansı";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #E4E1D9",
            paddingBottom: 28,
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
            <span style={{ fontSize: 28, fontWeight: 800, letterSpacing: -1 }}>
              GETPIN <span style={{ color: "#2563EB" }}>Dijital</span>
            </span>
          </div>
          <span style={{ fontSize: 18, color: "#5B616E" }}>
            getpindijital.com
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <span
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: -2,
            }}
          >
            Markanızı dijitalde estetik ve performansla büyütüyoruz.
          </span>
          <span style={{ fontSize: 24, color: "#5B616E" }}>
            Web Sitesi Kurulumu • Google Ads • Google Haritalar SEO • Instagram & Meta Reklamları
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #E4E1D9",
            paddingTop: 24,
            fontSize: 18,
            color: "#0F1115",
            fontWeight: 600,
          }}
        >
          <span>+90 551 367 67 70  |  +90 551 217 70 67</span>
          <span style={{ color: "#2563EB" }}>TR • EN • ES</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
