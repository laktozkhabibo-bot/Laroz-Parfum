import { getMessages, formatPrice } from "@/lib/i18n";
import { site } from "@/site.config";
import type { Locale } from "@/lib/types";

export function AnnouncementBar({ locale }: { locale: Locale }) {
  const msgs = getMessages(locale).announce.map((s) => s.replace("{amount}", formatPrice(site.freeShippingThreshold, locale)));
  const row = [...msgs, ...msgs];
  return (
    <div className="relative overflow-hidden border-b border-white/10 bg-night text-[12px] text-white/75">
      <div className="marquee py-2" style={{ ["--speed" as string]: "70s" }} aria-hidden>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0">
            {row.map((m, i) => (
              <span key={i} className="flex items-center gap-7 px-7 whitespace-nowrap">
                {m}
                <span className="h-1 w-1 rotate-45 bg-gold" />
              </span>
            ))}
          </div>
        ))}
      </div>
      <p className="sr-only">{msgs.join(" · ")}</p>
    </div>
  );
}
