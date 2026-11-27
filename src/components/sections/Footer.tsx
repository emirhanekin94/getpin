"use client";

import Link from "next/link";
import { ArrowUp, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ScrollReveal } from "@/components/ui/MotionPrimitives";

export function Footer() {
  const { t } = useLanguage();

  const menuLinks = [
    { label: t.nav.services, href: "/#hizmetler" },
    { label: t.nav.portfolio, href: "/#referanslar" },
    { label: t.nav.process, href: "/#surec" },
    { label: t.nav.contact, href: "/#iletisim" },
  ];

  return (
    <footer className="relative bg-ink text-white pt-16 pb-10 px-5 sm:px-8 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-4 space-y-3">
            <BrandLogo dark />
            <p className="max-w-sm text-sm text-white/60 leading-relaxed">
              {t.footer.desc}
            </p>
            <p className="font-mono text-xs text-white/40">getpindijital.com</p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-widest text-white/45">
              {t.footer.servicesHeading}
            </p>
            <ul className="space-y-2 text-sm text-white/75">
              {t.nav.dropdown.map((srv) => (
                <li key={srv.href}>
                  <Link
                    href={srv.href}
                    className="hover:text-white transition-colors"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-widest text-white/45">
              {t.footer.menuHeading}
            </p>
            <ul className="space-y-2 text-sm text-white/75">
              {menuLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/bolgeler"
                  className="hover:text-white transition-colors"
                >
                  Hizmet Bölgeleri
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-widest text-white/45">
              {t.footer.contactHeading}
            </p>
            <div className="flex flex-col gap-2.5">
              {SITE_CONFIG.phones.map((phone) => (
                <a
                  key={phone.raw}
                  href={phone.tel}
                  className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-white/85 hover:text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-cobalt-bright" />
                  {phone.display}
                </a>
              ))}
            </div>
          </div>
        </div>

        <ScrollReveal distance={40}>
          <div className="py-10 sm:py-14 flex items-center justify-center overflow-hidden select-none">
            <div className="font-display text-[12vw] sm:text-[10vw] lg:text-[7.5rem] font-extrabold leading-none tracking-[-0.04em] text-white/95 text-center">
              GETPIN DİJİTAL
            </div>
          </div>
        </ScrollReveal>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10 text-xs font-mono text-white/50">
          <span>
            © {new Date().getFullYear()} {t.footer.rights}
          </span>
          <a
            href="#ust"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-white/80 hover:border-white hover:text-white transition-colors"
          >
            {t.footer.backToTop}
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
