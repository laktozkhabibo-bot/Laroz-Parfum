import Link from "next/link";
import { getMessages, translate } from "@/lib/i18n";
import { site } from "@/site.config";
import type { Locale } from "@/lib/types";
import { Logo } from "./Logo";
import { IconFacebook, IconInstagram, IconMail, IconPhone, IconPin, IconTiktok, IconWhatsApp } from "./Icons";

/** Same three columns and details as the footer on larozparfum.com, in the demo's look. */
export function Footer({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const t = (k: string) => translate(m, k);
  const head = "font-display relative mb-7 pb-3 text-lg font-bold text-white after:absolute after:bottom-0 after:start-0 after:h-[3px] after:w-10 after:rounded-full after:bg-gold";
  const link = "group inline-flex items-center gap-2.5 text-white/70 transition-colors hover:text-gold";
  const dot = <span className="h-1.5 w-1.5 rotate-45 bg-gold/60 transition-colors group-hover:bg-gold" />;

  const policies = [
    { href: `/${locale}/page/privacy/`, label: t("pages.privacy") },
    { href: `/${locale}/page/terms/`, label: t("pages.terms") },
    { href: `/${locale}/page/returns/`, label: t("pages.returns") },
  ];
  const main = [
    { href: `/${locale}/`, label: t("nav.home") },
    { href: `/${locale}/shop/`, label: t("nav.shop") },
    { href: `/${locale}/categories/`, label: t("nav.categories") },
    { href: `/${locale}/about/`, label: t("nav.about") },
  ];
  const social = [
    { href: site.instagram, label: "Instagram", icon: <IconInstagram size={19} /> },
    { href: site.facebook, label: "Facebook", icon: <IconFacebook size={19} /> },
    { href: site.tiktok, label: "TikTok", icon: <IconTiktok size={18} /> },
    { href: `https://wa.me/${site.whatsapp}`, label: "WhatsApp", icon: <IconWhatsApp size={19} /> },
  ].filter((s) => s.href);

  return (
    <footer className="on-dark relative mt-28 overflow-hidden bg-night text-white">
      <div className="lines pointer-events-none absolute inset-0 opacity-60" />
      <div className="absolute inset-x-0 top-0 h-1 bg-gold" />
      <div className="pointer-events-none absolute -bottom-24 -end-24 h-72 w-72 rounded-full border-[28px] border-white/[.03]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-12 px-5 py-16 md:px-8 md:py-20 lg:grid-cols-[1.25fr_1fr_1fr_1.35fr] lg:gap-10">
        <div className="col-span-2 lg:col-span-1">
          <Logo light />
          <p className="mt-6 max-w-sm text-sm leading-7 text-white/60">{t("about.closing")}</p>
          {site.isDemo && <span className="mt-6 inline-block rounded-full border border-gold/40 px-3 py-1 text-xs text-gold">{t("footer.demo")}</span>}
        </div>

        <nav aria-label={t("footer.policies")}>
          <h3 className={head}>{t("footer.policies")}</h3>
          <ul className="space-y-4 text-sm sm:text-[15px]">
            {policies.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>
                  {dot}
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t("footer.mainLinks")}>
          <h3 className={head}>{t("footer.mainLinks")}</h3>
          <ul className="space-y-4 text-sm sm:text-[15px]">
            {main.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>
                  {dot}
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 lg:col-span-1">
          <h3 className={head}>{t("footer.stayInTouch")}</h3>
          <address className="space-y-4 text-[15px] not-italic text-white/70">
            <p className="flex gap-3">
              <IconPin size={19} className="mt-1 shrink-0 text-gold" />
              <span className="leading-7">{locale === "ar" ? site.address.street : site.address.latin}</span>
            </p>
            {site.email && (
              <p className="flex items-center gap-3">
                <IconMail size={19} className="shrink-0 text-gold" />
                <a href={`mailto:${site.email}`} dir="ltr" className="hover:text-gold">{site.email}</a>
              </p>
            )}
            <p className="flex items-center gap-3">
              <IconPhone size={19} className="shrink-0 text-gold" />
              <a href={`tel:+${site.whatsapp}`} dir="ltr" className="hover:text-gold">+{site.whatsapp}</a>
            </p>
          </address>
          <ul className="mt-7 flex gap-2.5">
            {social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={s.label}
                  className="grid h-11 w-11 place-items-center rounded-full bg-white/[.07] text-white ring-1 ring-white/10 transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:bg-gold hover:text-night"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-xs text-white/50 md:px-8">
          <span>© {new Date().getFullYear()} {site.name} — {t("footer.rights")}</span>
          <span dir="ltr">Şanlıurfa · Türkiye</span>
        </div>
      </div>
    </footer>
  );
}
