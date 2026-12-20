import Link from "next/link";
import { getMessages, translate } from "@/lib/i18n";
import { CATEGORY_SLUGS } from "@/lib/catalog";
import { site } from "@/site.config";
import type { Locale } from "@/lib/types";
import { Logo } from "./Logo";
import { IconInstagram, IconMail, IconPhone, IconPin, IconWhatsApp } from "./Icons";

export function Footer({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const t = (k: string) => translate(m, k);
  const head = "mb-5 flex items-center gap-2.5 text-sm font-semibold text-gold before:h-[1.5px] before:w-5 before:rounded before:bg-gold";
  return (
    <footer className="on-dark relative mt-28 overflow-hidden bg-night text-white">
      <div className="lines pointer-events-none absolute inset-0" />
      <div className="absolute inset-x-0 top-0 h-1 bg-gold" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-12 md:gap-8 md:px-8 md:py-20">
        <div className="md:col-span-4">
          <Logo light />
          <p className="mt-6 max-w-sm text-sm leading-7 text-white/65">{t("footer.about")}</p>
          {site.instagram && (
            <a href={site.instagram} target="_blank" rel="noopener" aria-label="Instagram" className="mt-6 grid h-11 w-11 place-items-center rounded-full bg-white/8 text-white ring-1 ring-white/10 transition-colors hover:bg-gold hover:text-night">
              <IconInstagram size={20} />
            </a>
          )}
        </div>
        <div className="md:col-span-2">
          <h3 className={head}>{t("footer.links")}</h3>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-white/70 md:grid-cols-1">
            <li>
              <Link href={`/${locale}/shop/`} className="transition-colors hover:text-gold">{t("nav.shop")}</Link>
            </li>
            {CATEGORY_SLUGS.map((c) => (
              <li key={c}>
                <Link href={`/${locale}/category/${c}/`} className="transition-colors hover:text-gold">{t(`categories.${c}`)}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h3 className={head}>{t("footer.contact")}</h3>
          <address className="space-y-4 text-sm not-italic text-white/70">
            <p className="flex gap-3">
              <IconPin size={18} className="mt-0.5 shrink-0 text-gold" />
              <span>{site.address.street}, {site.address.district} / {site.address.city}</span>
            </p>
            <p className="flex gap-3">
              <IconPhone size={18} className="shrink-0 text-gold" />
              <a href={`https://wa.me/${site.whatsapp}`} dir="ltr" className="hover:text-gold">{site.phoneDisplay}</a>
            </p>
            {site.email && (
              <p className="flex gap-3">
                <IconMail size={18} className="shrink-0 text-gold" />
                <a href={`mailto:${site.email}`} dir="ltr" className="hover:text-gold">{site.email}</a>
              </p>
            )}
          </address>
        </div>
        <div className="md:col-span-3">
          <div className="rounded-[24px] bg-night-soft p-6 ring-1 ring-white/10">
            <p className="font-display text-lg">{t("home.helpTitle")}</p>
            <p className="mt-2 text-sm leading-6 text-white/65">{t("home.helpText")}</p>
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener" className="btn-gold mt-5 flex items-center justify-center gap-2 rounded-full py-3 text-sm">
              <IconWhatsApp size={18} /> {t("hero.secondary")}
            </a>
          </div>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-xs text-white/55 md:px-8">
          <span>© {new Date().getFullYear()} {site.name} — {t("footer.rights")}</span>
          {site.isDemo && <span className="rounded-full border border-gold/40 px-2.5 py-1 text-gold">{t("footer.demo")}</span>}
        </div>
      </div>
    </footer>
  );
}
