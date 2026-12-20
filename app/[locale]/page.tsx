import Link from "next/link";
import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { getMessages, translate, isLocale } from "@/lib/i18n";
import { asset, CATEGORY_SLUGS } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";
import { products } from "@/data/products";
import { site } from "@/site.config";
import { theme } from "@/theme";
import type { Locale } from "@/lib/types";
import { GoldDust, Parallax } from "@/components/HeroFx";
import { SectionHeader } from "@/components/SectionHeader";
import { ProductRail } from "@/components/ProductRail";
import { ProductImage } from "@/components/ProductImage";
import { JsonLd } from "@/components/JsonLd";
import { IconCash, IconClock, IconPin, IconTruck, IconWhatsApp } from "@/components/Icons";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const l = (isLocale(locale) ? locale : "ar") as Locale;
  const m = getMessages(l);
  return pageMeta({ locale: l, path: "", title: m.meta.homeTitle, description: m.meta.homeDesc, absoluteTitle: true });
}

export default async function Home({ params }: Props) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const m = getMessages(locale);
  const t = (k: string, v?: Record<string, string | number>) => translate(m, k, v);
  const wa = `https://wa.me/${site.whatsapp}`;
  // the shop's own category images (public/categories/*.webp, from the import) → else a product photo
  const catImage = (c: string) =>
    fs.existsSync(path.join(process.cwd(), "public", "categories", `${c}.webp`)) ? `/categories/${c}.webp` : products.find((p) => p.visible && p.categories.includes(c as never))?.images[0];
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&hl=${locale}&z=16&output=embed`;

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "Store",
    "@id": `${site.url}/#store`,
    name: site.name,
    alternateName: site.nameAr,
    url: `${site.url}/${locale}/`,
    image: `${site.url}/og/home.jpg`,
    telephone: `+${site.whatsapp}`,
    email: site.email,
    sameAs: site.instagram ? [site.instagram] : undefined,
    priceRange: "₺₺",
    currenciesAccepted: "TRY",
    paymentAccepted: "Cash, Credit Card, Bank Transfer",
    address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: site.address.district, addressRegion: site.address.city, postalCode: site.address.postalCode, addressCountry: site.address.country },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "10:00", closes: "22:00" }],
  };

  return (
    <>
      <JsonLd data={localBusiness} />

      {/* ───────── HERO ───────── */}
      <section className="grain relative -mt-16 overflow-hidden pt-16 md:-mt-20 md:pt-20">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute start-1/2 top-[38%] h-[120vw] w-[120vw] max-h-[900px] max-w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--c-gold)_22%,transparent),transparent_62%)] rtl:translate-x-1/2 md:start-[70%] md:top-1/2" />
          <GoldDust />
        </div>
        <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-5 pt-8 pb-14 md:min-h-[calc(100svh-7rem)] md:grid-cols-2 md:gap-12 md:px-8 md:pt-6">
          <div className="text-center md:text-start">
            <p className="enter mb-4 inline-flex items-center gap-2 text-[12px] tracking-[0.3em] text-gold md:text-sm" style={{ ["--d" as string]: 0 }}>
              <span className="h-px w-6 bg-gold" /> {t("hero.eyebrow")} <span className="h-px w-6 bg-gold md:hidden" />
            </p>
            <h1 className="enter font-display text-[2.6rem] leading-[1.15] whitespace-pre-line text-ivory md:text-7xl md:leading-[1.1]" style={{ ["--d" as string]: 1 }}>
              {t("hero.title").split("\n").map((line, i) => (
                <span key={i} className={i === 1 ? "gold-text block" : "block"}>
                  {line}
                </span>
              ))}
            </h1>
            <p className="enter mx-auto mt-5 max-w-md text-[15px] leading-7 text-ivory/70 md:mx-0 md:text-lg md:leading-8" style={{ ["--d" as string]: 2 }}>
              {t("hero.subtitle")}
            </p>
            <div className="enter mt-8 hidden flex-wrap items-center gap-3 md:flex" style={{ ["--d" as string]: 4 }}>
              <Link href={`/${locale}/shop/`} className="btn-gold rounded-full px-9 py-4 text-base font-semibold">
                {t("hero.cta")}
              </Link>
              <a href={wa} target="_blank" rel="noopener" className="btn-ghost flex items-center gap-2 rounded-full px-7 py-4 text-sm text-ivory">
                <IconWhatsApp size={18} className="text-[#25D366]" /> {t("hero.secondary")}
              </a>
            </div>
          </div>

          <div className="enter-fade relative mx-auto w-[78%] max-w-[460px] md:w-full" style={{ ["--d" as string]: 3 }}>
            <Parallax>
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full border border-gold/40 bg-gradient-to-b from-ivory to-ivory-soft p-1.5 shadow-[0_40px_120px_-40px_color-mix(in_srgb,var(--c-gold)_70%,transparent)]">
                <div className="relative h-full overflow-hidden rounded-t-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset(theme.heroImage)}
                    srcSet={`${asset(theme.heroImageSmall)} 700w, ${asset(theme.heroImage)} 1200w`}
                    sizes="(min-width: 768px) 460px, 78vw"
                    alt={site.name}
                    width={1200}
                    height={1200}
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </Parallax>
            <div className="absolute -bottom-3 start-1/2 h-6 w-[70%] -translate-x-1/2 rounded-full bg-black/60 blur-xl rtl:translate-x-1/2" />
          </div>

          <div className="enter flex flex-col items-center gap-3 md:hidden" style={{ ["--d" as string]: 4 }}>
            <Link href={`/${locale}/shop/`} className="btn-gold w-full max-w-xs rounded-full py-4 text-center text-base font-semibold">
              {t("hero.cta")}
            </Link>
            <a href={wa} target="_blank" rel="noopener" className="flex items-center gap-2 py-2 text-sm text-ivory/80">
              <IconWhatsApp size={18} className="text-[#25D366]" /> {t("hero.secondary")}
            </a>
          </div>
        </div>
      </section>

      {/* ───────── CATEGORIES ───────── */}
      <section className="mx-auto max-w-7xl px-5 pt-6 md:px-8 md:pt-10">
        <h2 data-reveal className="mb-5 text-center text-xs tracking-[0.35em] text-gold md:mb-8">
          {t("categories.title")}
        </h2>
        <div className="no-scrollbar -mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-6 md:gap-5 md:px-0">
          {CATEGORY_SLUGS.map((c, i) => {
            const img = catImage(c);
            return (
              <Link
                key={c}
                href={`/${locale}/category/${c}/`}
                data-reveal
                style={{ ["--i" as string]: i }}
                className="group w-[27vw] max-w-[150px] shrink-0 snap-start text-center md:w-auto md:max-w-none"
              >
                <div className="relative overflow-hidden rounded-t-full border border-gold/25 bg-ink-soft p-1 transition-colors group-hover:border-gold">
                  {img ? (
                    <ProductImage src={img} alt="" sizes="150px" className="rounded-t-full" imgClassName="transition-transform duration-700 group-hover:scale-110" />
                  ) : (
                    <div className="aspect-square rounded-t-full bg-ivory/5" />
                  )}
                </div>
                <span className="font-display mt-2.5 block text-lg text-ivory group-hover:text-gold md:text-xl">{t(`categories.${c}`)}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ───────── BEST SELLERS ───────── */}
      <section className="mx-auto max-w-7xl px-5 pt-20 md:px-8 md:pt-28">
        <SectionHeader title={t("sections.bestsellers")} sub={t("sections.bestsellersSub")} href={`/${locale}/shop/`} cta={t("sections.viewAll")} />
        <ProductRail kind="bestsellers" />
      </section>

      {/* ───────── FEATURES ───────── */}
      <section className="mx-auto mt-20 max-w-7xl px-5 md:mt-28 md:px-8">
        <div className="grid gap-3 rounded-[28px] border border-gold/20 bg-gradient-to-br from-ink-soft to-ink p-4 md:grid-cols-3 md:gap-0 md:p-2">
          {[
            { icon: <IconTruck size={26} />, title: t("features.shipping"), sub: t("features.shippingSub") },
            { icon: <IconCash size={26} />, title: t("features.cod"), sub: t("features.codSub") },
            { icon: <IconWhatsApp size={24} />, title: t("features.whatsapp"), sub: t("features.whatsappSub") },
          ].map((f, i) => (
            <div key={i} data-reveal style={{ ["--i" as string]: i }} className="flex items-center gap-4 rounded-2xl p-3 md:justify-center md:border-e md:border-ivory/10 md:p-6 md:last:border-e-0">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold/10 text-gold ring-1 ring-gold/30">{f.icon}</span>
              <div>
                <p className="font-semibold text-ivory">{f.title}</p>
                <p className="text-sm text-muted">{f.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ───────── NEW ───────── */}
      <section className="mx-auto max-w-7xl px-5 pt-20 md:px-8 md:pt-28">
        <SectionHeader title={t("sections.new")} sub={t("sections.newSub")} href={`/${locale}/shop/?sort=new`} cta={t("sections.viewAll")} />
        <ProductRail kind="new" />
      </section>

      {/* ───────── OFFERS ───────── */}
      <section className="relative mt-20 overflow-hidden py-16 md:mt-28 md:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,color-mix(in_srgb,var(--c-rose)_18%,transparent),transparent_60%)]" />
        <div className="gold-line absolute inset-x-0 top-0" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeader title={t("sections.offers")} sub={t("sections.offersSub")} href={`/${locale}/shop/?sale=1`} cta={t("sections.viewAll")} />
          <ProductRail kind="offers" />
        </div>
      </section>

      {/* ───────── REVIEWS (empty until real reviews exist) ───────── */}
      <section className="mx-auto max-w-7xl px-5 pt-8 md:px-8">
        <div data-reveal className="rounded-[28px] border border-dashed border-ivory/15 px-6 py-10 text-center">
          <h2 className="font-display text-2xl text-ivory md:text-3xl">{t("sections.reviews")}</h2>
          <p className="mt-2 text-sm tracking-[0.3em] text-gold">{t("sections.reviewsSoon")}</p>
        </div>
      </section>

      {/* ───────── VISIT US ───────── */}
      <section id="visit" className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-20 md:px-8 md:pt-28">
        <SectionHeader title={t("visit.title")} sub={t("visit.subtitle")} />
        <div className="grid overflow-hidden rounded-[28px] border border-gold/20 bg-ink-soft md:grid-cols-5">
          <div data-reveal className="space-y-6 p-6 md:col-span-2 md:p-10">
            <div className="flex gap-4">
              <IconPin className="mt-0.5 shrink-0 text-gold" />
              <div>
                <p className="text-xs tracking-widest text-muted">{t("visit.address")}</p>
                <p className="mt-1 text-ivory" dir="ltr" style={{ textAlign: "start" }}>
                  {site.address.street}
                  <br />
                  {site.address.district} / {site.address.city}
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <IconClock className="mt-0.5 shrink-0 text-gold" />
              <div>
                <p className="text-xs tracking-widest text-muted">{t("visit.hours")}</p>
                <p className="mt-1 text-ivory">{t("visit.hoursValue")}</p>
              </div>
            </div>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row md:flex-col lg:flex-row">
              <a href={wa} target="_blank" rel="noopener" className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white">
                <IconWhatsApp size={18} /> {t("visit.whatsapp")}
              </a>
              <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapQuery)}`} target="_blank" rel="noopener" className="btn-ghost rounded-full px-6 py-3.5 text-center text-sm text-ivory">
                {t("visit.directions")}
              </a>
            </div>
          </div>
          <div className="skeleton relative min-h-[300px] md:col-span-3">
            <iframe
              title={t("visit.title")}
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 z-[1] h-full w-full border-0 [filter:grayscale(1)_invert(.92)_contrast(.85)_sepia(.25)]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
