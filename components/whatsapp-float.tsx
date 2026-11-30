"use client";

import { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";
import { buildWhatsAppLink, siteConfig } from "@/config/site.config";

// The button is part of the first paint (no pop-in). The pulse and the "Fragen?" bubble only start once the
// visitor scrolls, so nothing moves or keeps animating while the page is loading.
export function WhatsAppFloat() {
  const [active, setActive] = useState(false);
  const [bubble, setBubble] = useState(false);

  useEffect(() => {
    let t: ReturnType<typeof setTimeout> | undefined;
    const start = () => {
      window.removeEventListener("scroll", start);
      setActive(true);
      t = setTimeout(() => setBubble(true), 1500);
    };
    window.addEventListener("scroll", start, { passive: true, once: true });
    return () => {
      window.removeEventListener("scroll", start);
      if (t) clearTimeout(t);
    };
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {bubble && (
        <div className="glass-strong absolute bottom-full right-0 mb-3 w-[220px] rounded-2xl rounded-br-sm p-4 pr-8 text-sm text-slate-200 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <button
            onClick={() => setBubble(false)}
            className="absolute right-2 top-2 text-slate-400 hover:text-white"
            aria-label="Schließen"
          >
            <X className="h-3.5 w-3.5" />
          </button>
          <p className="font-medium text-white">Fragen zum IPTV kaufen?</p>
          <p className="mt-1 text-slate-400">Schreib uns – wir antworten sofort. 🇩🇪</p>
        </div>
      )}

      <a
        href={buildWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`WhatsApp Chat mit ${siteConfig.brand.name}`}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-emerald-gradient shadow-glow-emerald transition-transform duration-200 hover:scale-110 active:scale-95"
      >
        {active && <span className="absolute inset-0 animate-ping rounded-full bg-emerald/40" />}
        <MessageCircle className="relative h-7 w-7 text-white" fill="currentColor" />
      </a>
    </div>
  );
}
