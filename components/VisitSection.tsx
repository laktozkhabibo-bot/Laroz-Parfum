import { getMessages, translate } from "@/lib/i18n";
import { site } from "@/site.config";
import type { Locale } from "@/lib/types";
import { SectionHeader } from "./SectionHeader";
import { IconMail, IconPhone, IconPin, IconWhatsApp } from "./Icons";

/** "Visit us": address, contact and an embedded Google map. */
export function VisitSection({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const t = (k: string) => translate(m, k);
  const wa = `https://wa.me/${site.whatsapp}`;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&hl=${locale}&z=16&output=embed`;
  const rows = [
    {
      icon: <IconPin size={20} />,
      label: t("visit.address"),
      value: (
        <>
          <span dir="rtl" className="block text-start">{site.address.street}</span>
          <span dir="ltr" className="mt-1 block text-start text-muted">{site.address.latin}</span>
        </>
      ),
    },
    { icon: <IconPhone size={20} />, label: "WhatsApp", value: <a href={wa} dir="ltr" className="block text-start hover:text-gold-ink">{site.phoneDisplay}</a> },
    { icon: <IconMail size={20} />, label: "E-mail", value: <a href={`mailto:${site.email}`} dir="ltr" className="block text-start hover:text-gold-ink">{site.email}</a> },
  ];
  return (
    <section id="visit" className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-24 md:px-8 md:pt-28">
      <SectionHeader eyebrow={t("visit.title")} title={t("visit.subtitle")} />
      <div className="grid gap-4 md:grid-cols-5 md:gap-5">
        <div data-reveal="side" className="space-y-6 rounded-[26px] bg-card p-6 ring-1 ring-fg/[.06] md:col-span-2 md:p-9">
          {rows.map((r, i) => (
            <div key={i} className="flex gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gold-soft text-gold-ink">{r.icon}</span>
              <div className="min-w-0">
                <p className="text-xs font-medium text-muted">{r.label}</p>
                <div className="mt-1 font-medium text-fg">{r.value}</div>
              </div>
            </div>
          ))}
          <div className="flex flex-col gap-3 pt-2 sm:flex-row md:flex-col lg:flex-row">
            <a href={wa} target="_blank" rel="noopener" className="btn-night flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm">
              <IconWhatsApp size={18} /> {t("visit.whatsapp")}
            </a>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`} target="_blank" rel="noopener" className="btn-ghost rounded-full px-6 py-3.5 text-center text-sm font-medium text-fg">
              {t("visit.directions")}
            </a>
          </div>
        </div>
        <div data-reveal="scale" className="skeleton relative min-h-[340px] overflow-hidden rounded-[26px] md:col-span-3">
          <iframe title={t("visit.title")} src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 z-[1] h-full w-full border-0 [filter:grayscale(.35)_contrast(.95)]" />
        </div>
      </div>
    </section>
  );
}
