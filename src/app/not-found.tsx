import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Sayfa Bulunamadı (404) | GETPIN Dijital",
  description:
    "Aradığınız sayfa bulunamadı. GETPIN Dijital ana sayfasına veya hizmetlerimize geri dönebilirsiniz.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-canvas text-ink flex flex-col justify-between">
      <Navbar />

      <section className="flex-1 flex items-center justify-center px-5 sm:px-8 pt-36 pb-24 editorial-grid">
        <div className="mx-auto max-w-2xl text-center space-y-6">
          <span className="inline-block rounded-full bg-cobalt-soft px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cobalt-bright">
            404 — SAYFA BULUNAMADI
          </span>

          <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-[-0.03em] text-ink leading-[1.06]">
            Aradığınız sayfa taşınmış veya kaldırılmış olabilir.
          </h1>

          <p className="text-base sm:text-lg text-slate leading-relaxed">
            Ana sayfaya dönebilir, dijital ajans hizmetlerimizi inceleyebilir
            veya hizmet bölgelerimize göz atabilirsiniz.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-ink hover:bg-cobalt-bright px-6 py-3.5 text-sm font-semibold text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Ana Sayfaya Dön</span>
            </Link>

            <Link
              href="/hizmetler"
              className="inline-flex items-center gap-2 rounded-full bg-white border border-line hover:border-ink px-6 py-3.5 text-sm font-semibold text-ink transition-colors"
            >
              <span>Hizmetlerimiz</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <Link
              href="/bolgeler"
              className="inline-flex items-center gap-2 rounded-full bg-white border border-line hover:border-ink px-6 py-3.5 text-sm font-semibold text-ink transition-colors"
            >
              <span>Hizmet Bölgeleri</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
