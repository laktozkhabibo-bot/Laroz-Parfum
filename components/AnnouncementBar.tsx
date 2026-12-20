import { getMessages, formatPrice } from "@/lib/i18n";
import { site } from "@/site.config";
import type { Locale } from "@/lib/types";

export function AnnouncementBar({ locale }: { locale: Locale }) {
  const msgs = getMessages(locale).announce.map((s) => s.replace("{amount}", formatPrice(site.freeShippingThreshold, locale)));
  const row = [...msgs, ...msgs];
  return (
    <div className="relative overflow-hidden border-b border-ivory/10 bg-ink-soft text-[12px] text-muted">
      <div className="marquee py-2" aria-hidden>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0">
            {row.map((m, i) => (
              <span key={i} className="flex items-center gap-6 px-6 whitespace-nowrap">
                {m}
                <span className="text-gold/50">·</span>
              </span>
            ))}
          </div>
        ))}
      </div>
      <p className="sr-only">{msgs.join(" · ")}</p>
    </div>
  );
}
