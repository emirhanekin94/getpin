import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "GETPIN Dijital — Dijital Tasarım & Performans Ajansı",
    short_name: "GETPIN Dijital",
    description:
      "Web sitesi kurulumu, Google Ads, Google Haritalar SEO ve Instagram & Meta reklam yönetimi.",
    start_url: "/",
    display: "standalone",
    background_color: "#F7F6F2",
    theme_color: "#0F1115",
    lang: "tr",
    icons: [
      {
        src: "/icon",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
