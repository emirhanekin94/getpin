"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Menu,
  X,
  Phone,
  ChevronDown,
  Globe,
  TrendingUp,
  MapPin,
  Instagram,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { LOCALES } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn } from "@/lib/utils";

const SERVICE_ICONS = [Globe, TrendingUp, MapPin, Instagram];

export function Navbar() {
  const { locale, setLocale, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 32;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: t.nav.portfolio, href: "/#referanslar" },
    { label: t.nav.process, href: "/#surec" },
    { label: t.nav.contact, href: "/#iletisim" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 sm:px-8 pt-4">
        <nav
          aria-label="Ana navigasyon"
          className={cn(
            "relative flex items-center justify-between gap-3 transition-all duration-300 ease-out",
            scrolled
              ? "w-full max-w-6xl rounded-full bg-white/95 backdrop-blur-md border border-line px-5 py-2.5 shadow-[0_10px_36px_rgba(15,17,21,0.07)]"
              : "w-full max-w-7xl rounded-2xl bg-transparent px-2 py-3"
          )}
        >
          <Link href="/" aria-label="GETPIN Dijital Ana Sayfa">
            <BrandLogo />
          </Link>

          {/* Desktop Navigation */}
          <div
            onMouseLeave={() => setServicesOpen(false)}
            className="hidden lg:flex items-center gap-1 rounded-full bg-stone/80 border border-line/80 p-1"
          >
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={cn(
                  "px-4 py-1.5 text-sm font-medium rounded-full transition-colors inline-flex items-center gap-1.5",
                  servicesOpen
                    ? "bg-white text-ink shadow-sm"
                    : "text-slate hover:text-ink hover:bg-white/70"
                )}
              >
                <span>{t.nav.services}</span>
                <ChevronDown
                  className={cn(
                    "w-3.5 h-3.5 transition-transform duration-200",
                    servicesOpen && "rotate-180 text-cobalt-bright"
                  )}
                />
              </button>

              {servicesOpen && (
                <div className="absolute left-0 top-full pt-3 w-[440px] animate-[fadeSlideDown_0.2s_ease-out]">
                  <div className="rounded-3xl bg-white border border-line p-3 shadow-[0_24px_65px_rgba(15,17,21,0.12)]">
                    <div className="grid grid-cols-1 gap-1">
                      {t.nav.dropdown.map((item, i) => {
                        const Icon = SERVICE_ICONS[i] || Globe;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setServicesOpen(false)}
                            className="group flex items-start gap-3.5 rounded-2xl p-3 transition-colors hover:bg-canvas"
                          >
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cobalt-soft text-cobalt-bright group-hover:bg-cobalt-bright group-hover:text-white transition-colors">
                              <Icon className="w-4 h-4" />
                            </span>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <p className="text-sm font-bold text-ink group-hover:text-cobalt-bright transition-colors">
                                  {item.title}
                                </p>
                                <ArrowUpRight className="w-3.5 h-3.5 text-slate opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-cobalt-bright" />
                              </div>
                              <p className="text-xs text-slate mt-0.5 line-clamp-1">
                                {item.desc}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>

                    <div className="mt-2 pt-2 border-t border-line flex items-center justify-between px-3 py-1.5">
                      <a
                        href="/#hizmetler"
                        onClick={() => setServicesOpen(false)}
                        className="text-xs font-medium text-slate hover:text-ink transition-colors"
                      >
                        {t.nav.viewOnHome}
                      </a>
                      <Link
                        href="/hizmetler"
                        onClick={() => setServicesOpen(false)}
                        className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-cobalt-bright hover:underline"
                      >
                        {t.nav.allServices}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {navItems.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onMouseEnter={() => setServicesOpen(false)}
                className="px-4 py-1.5 text-sm font-medium text-slate hover:text-ink hover:bg-white/80 rounded-full transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right: Language Switcher + CTA */}
          <div className="hidden md:flex items-center gap-2.5">
            <div
              role="group"
              aria-label="Language selector"
              className="flex items-center rounded-full bg-stone/80 border border-line p-1"
            >
              {LOCALES.map((item) => {
                const active = locale === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLocale(item.code)}
                    className={cn(
                      "px-2.5 py-1 text-xs font-mono font-semibold rounded-full transition-all inline-flex items-center gap-1",
                      active
                        ? "bg-white text-ink shadow-sm"
                        : "text-slate hover:text-ink"
                    )}
                  >
                    <span className="text-[11px] leading-none">{item.flag}</span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <a
              href="/#iletisim"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-cobalt-bright"
            >
              <span>{t.nav.cta}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <div className="flex items-center rounded-full bg-white border border-line p-0.5">
              {LOCALES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLocale(item.code)}
                  className={cn(
                    "px-2 py-1 text-[11px] font-mono font-semibold rounded-full transition-colors",
                    locale === item.code
                      ? "bg-ink text-white"
                      : "text-slate hover:text-ink"
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Menu"
              className="w-10 h-10 rounded-full bg-white border border-line flex items-center justify-center text-ink"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-canvas flex flex-col justify-between px-6 pt-24 pb-8 overflow-y-auto md:hidden">
          <div className="space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-cobalt-bright mb-3">
                {t.nav.services}
              </p>
              <div className="grid grid-cols-1 gap-2">
                {t.nav.dropdown.map((item, idx) => {
                  const Icon = SERVICE_ICONS[idx] || Globe;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-2xl bg-white border border-line px-4 py-3"
                    >
                      <span className="flex items-center gap-3 text-sm font-bold text-ink">
                        <Icon className="w-4 h-4 text-cobalt-bright" />
                        {item.title}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-slate" />
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {navItems.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-2xl font-bold text-ink hover:text-cobalt-bright transition-colors flex items-center justify-between border-b border-line pb-3"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-5 h-5 text-cobalt-bright" />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 pt-6">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-slate">
              {t.nav.directContact}
            </p>
            <div className="grid grid-cols-1 gap-2">
              {SITE_CONFIG.phones.map((phone) => (
                <a
                  key={phone.raw}
                  href={phone.tel}
                  className="flex items-center justify-between rounded-2xl bg-white border border-line px-4 py-3 text-sm font-semibold text-ink"
                >
                  <span className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-cobalt-bright" />
                    {phone.display}
                  </span>
                  <span className="font-mono text-xs text-cobalt-bright">
                    {t.nav.call}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
