import Link from "next/link";
import { getMessages, translate } from "@/lib/i18n";
import { CATEGORY_SLUGS } from "@/lib/catalog";
import { site } from "@/site.config";
import type { Locale } from "@/lib/types";
import { Logo } from "./Logo";

export function Footer({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const t = (k: string) => translate(m, k);
  return (
    <footer className="relative mt-24 border-t border-gold/15 bg-ink-soft">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4 md:px-8">
        <div className="md:col-span-2">
          <Logo full />
          <p className="mt-5 max-w-sm text-sm leading-7 text-muted">{t("footer.about")}</p>
        </div>
        <div>
          <h3 className="mb-4 text-xs tracking-[0.25em] text-gold">{t("footer.links")}</h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-ivory/75">
            <li>
              <Link href={`/${locale}/shop/`} className="hover:text-gold">{t("nav.shop")}</Link>
            </li>
            {CATEGORY_SLUGS.map((c) => (
              <li key={c}>
                <Link href={`/${locale}/category/${c}/`} className="hover:text-gold">{t(`categories.${c}`)}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-xs tracking-[0.25em] text-gold">{t("footer.contact")}</h3>
          <address className="space-y-2 text-sm not-italic text-ivory/75">
            <p>{site.address.street}, {site.address.district} / {site.address.city}</p>
            <p dir="ltr" className="text-start">
              <a href={`https://wa.me/${site.whatsapp}`} className="hover:text-gold">{site.phoneDisplay}</a>
            </p>
            {site.email && (
              <p dir="ltr" className="text-start">
                <a href={`mailto:${site.email}`} className="hover:text-gold">{site.email}</a>
              </p>
            )}
            {site.instagram && (
              <p dir="ltr" className="text-start">
                <a href={site.instagram} target="_blank" rel="noopener" className="hover:text-gold">Instagram · @larozparfum</a>
              </p>
            )}
          </address>
        </div>
      </div>
      <div className="border-t border-ivory/5 py-5 text-center text-xs text-muted">
        © {new Date().getFullYear()} {site.name} — {t("footer.rights")}
        {site.isDemo && <span className="ms-2 rounded-full border border-gold/30 px-2 py-0.5 text-gold/80">{t("footer.demo")}</span>}
      </div>
    </footer>
  );
}
