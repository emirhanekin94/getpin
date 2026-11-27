"use client";

import { useState } from "react";
import { MessageCircle, X, Phone } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";

export function FloatingWhatsApp() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-72 rounded-3xl bg-white border border-line p-4 shadow-[0_20px_60px_rgba(15,17,21,0.14)] space-y-2.5 animate-[fadeSlideUp_0.2s_ease-out]">
          <p className="font-mono text-[10px] uppercase tracking-wider text-cobalt-bright font-semibold px-1">
            {t.whatsappWidget.title}
          </p>
          {SITE_CONFIG.phones.map((phone, idx) => (
            <a
              key={phone.raw}
              href={buildWhatsAppUrl(phone.raw, t.whatsappWidget.defaultMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl border border-line bg-canvas px-3.5 py-3 hover:border-ink transition-colors"
            >
              <div>
                <p className="text-[11px] text-slate">
                  {t.contact.lineLabels[idx] || phone.label}
                </p>
                <p className="text-sm font-bold text-ink">{phone.display}</p>
              </div>
              <Phone className="w-4 h-4 text-cobalt-bright" />
            </a>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="WhatsApp İletişim Menüsü"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-ink text-white shadow-[0_12px_30px_rgba(15,17,21,0.22)] hover:bg-cobalt-bright hover:scale-105 transition-all"
      >
        {open ? (
          <X className="w-5 h-5" />
        ) : (
          <MessageCircle className="w-5 h-5" />
        )}
      </button>
    </div>
  );
}
