import Link from "next/link";
import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { getMessages, translate, isLocale, loc, formatPrice } from "@/lib/i18n";
import { asset, brandLabel, CATEGORY_SLUGS, minPrice, productHref } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";
import { products } from "@/data/products";
import { site } from "@/site.config";
import type { Locale } from "@/lib/types";
import { SectionHeader } from "@/components/SectionHeader";
import { ProductRail } from "@/components/ProductRail";
import { JsonLd } from "@/components/JsonLd";
import { CategoryGrid } from "@/components/CategoryGrid";
import { HeroStage, type Scene, type Showcase } from "@/components/home/HeroStage";
import { Ribbon } from "@/components/home/Ribbon";
import { CountUp } from "@/components/home/CountUp";
import { IconArrow, IconCash, IconClock, IconGift, IconPin, IconTruck, IconWhatsApp, IconSparkle, IconDrop, IconFlower } from "@/components/Icons";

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
    sameAs: [site.instagram, site.facebook, site.tiktok].filter(Boolean),
    priceRange: "₺₺",
    currenciesAccepted: "TRY",
    paymentAccepted: "Cash, Credit Card, Bank Transfer",
    address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: site.address.district, addressRegion: site.address.city, postalCode: site.address.postalCode, addressCountry: site.address.country },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  };

  const visible = products.filter((p) => p.visible && p.images.length);
  const slugs = new Set(products.map((p) => p.slug));
  const showcase: Showcase[] = [...visible.filter((p) => p.is_bestseller), ...visible.filter((p) => !p.is_bestseller)].slice(0, 6).map((p) => ({
    id: p.id,
    name: loc(p.name, locale),
    price: formatPrice(minPrice(p).price, locale),
    image: p.images[0],
    href: productHref(locale, p, slugs),
  }));
  const sceneKeys = ["men", "oud", "world", "women"].filter((k) => fs.existsSync(path.join(process.cwd(), "public", "scenes", `${k}.webp`)));
  const scenes: Scene[] = sceneKeys.map((k) => ({
    key: k,
    label: k === "world" ? t("home.world") : t(`categories.${k}`),
    href: k === "world" ? `/${locale}/shop/` : `/${locale}/category/${k}/`,
  }));
  const brands = [...new Set(products.filter((p) => p.visible && p.brand).map((p) => brandLabel(p.brand, locale)))];

  return (
    <>
      <JsonLd data={localBusiness} />

      {/* ───────── HERO ───────── */}
      <HeroStage scenes={scenes} showcase={showcase} wa={wa} />

      {/* ───────── RIBBON ───────── */}
      <Ribbon />

      {/* ───────── CATEGORIES ───────── */}
      <section id="categories" className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-10 md:px-8 md:pt-16">
        <SectionHeader eyebrow={t("categories.title")} title={t("home.categoriesSub")} href={`/${locale}/categories/`} cta={t("sections.viewAll")} />
        <CategoryGrid locale={locale} />
      </section>

      {/* ───────── BEST SELLERS ───────── */}
      <section className="mx-auto max-w-7xl px-5 pt-24 md:px-8 md:pt-32">
        <SectionHeader eyebrow={t("sections.bestsellers")} title={t("sections.bestsellersSub")} href={`/${locale}/shop/`} cta={t("sections.viewAll")} />
        <ProductRail kind="bestsellers" />
      </section>

      {/* ───────── WHY LAROZ (bento) ───────── */}
      <section className="relative mt-24 overflow-hidden bg-sand/60 py-20 md:mt-32 md:py-28">
        <div className="dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-[1fr_1.15fr] md:gap-16 md:px-8">
          <div data-reveal>
            <p className="eyebrow">{t("home.aboutEyebrow")}</p>
            <h2 className="font-display mt-4 text-[1.9rem] leading-tight md:text-[2.8rem]">{t("home.aboutTitle")}</h2>
            <p className="mt-5 max-w-md text-[15px] leading-8 text-muted md:text-base">{t("home.aboutText")}</p>
            <Link href={`/${locale}/shop/`} className="btn-night mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[15px]">
              {t("hero.cta")}
              <IconArrow size={18} className="rtl:rotate-180" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 md:gap-5">
            <div className="space-y-3 md:space-y-5">
              <div data-reveal style={{ ["--i" as string]: 0 }} className="lift on-dark rounded-[26px] bg-night p-5 text-white md:p-7">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold text-night">
                  <IconGift size={22} />
                </span>
                <h3 className="font-display mt-5 text-lg md:text-xl">{t("home.brandsTitle")}</h3>
                <p className="mt-2 text-[13px] leading-6 text-white/65 md:text-sm" dir="auto">
                  {brands.slice(0, 5).join(" · ")} {brands.length > 5 ? t("home.brandsMore") : ""}
                </p>
              </div>
              <div data-reveal style={{ ["--i" as string]: 2 }} className="lift rounded-[26px] bg-gold-soft p-5 md:p-7">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-night text-gold">
                  <IconCash size={22} />
                </span>
                <h3 className="font-display mt-5 text-lg md:text-xl">{t("features.cod")}</h3>
                <p className="mt-2 text-[13px] leading-6 text-fg/70 md:text-sm">{t("features.codSub")}</p>
              </div>
            </div>
            <div className="mt-10 space-y-3 md:mt-16 md:space-y-5">
              <div data-reveal style={{ ["--i" as string]: 1 }} className="lift rounded-[26px] bg-card p-5 ring-1 ring-fg/[.06] md:p-7">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold-soft text-gold-ink">
                  <IconTruck size={22} />
                </span>
                <h3 className="font-display mt-5 text-lg md:text-xl">{t("features.shipping")}</h3>
                <p className="mt-2 text-[13px] leading-6 text-muted md:text-sm">{t("features.shippingSub")}</p>
              </div>
              <a href={wa} target="_blank" rel="noopener" data-reveal style={{ ["--i" as string]: 3 }} className="lift block rounded-[26px] bg-card p-5 ring-1 ring-fg/[.06] md:p-7">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#25D366]/12 text-[#1a9e4b]">
                  <IconWhatsApp size={22} />
                </span>
                <h3 className="font-display mt-5 text-lg md:text-xl">{t("features.whatsapp")}</h3>
                <p className="mt-2 text-[13px] leading-6 text-muted md:text-sm">{t("features.whatsappSub")}</p>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── NEW ───────── */}
      <section className="mx-auto max-w-7xl px-5 pt-24 md:px-8 md:pt-32">
        <SectionHeader eyebrow={t("sections.new")} title={t("sections.newSub")} href={`/${locale}/shop/?sort=new`} cta={t("sections.viewAll")} />
        <ProductRail kind="new" />
      </section>

      {/* ───────── NUMBERS ───────── */}
      <section className="on-dark relative isolate mt-24 overflow-hidden bg-night py-16 text-white md:mt-32 md:py-24">
        {fs.existsSync(path.join(process.cwd(), "public", "scenes", "oud.webp")) && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={asset("/scenes/oud.webp")} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25" />
        )}
        <div className="lines absolute inset-0 -z-10" />
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-12 px-5 md:grid-cols-4 md:px-8">
          {[
            { n: products.filter((p) => p.visible).length, label: t("home.statPerfumes"), icon: <IconDrop size={22} /> },
            { n: brands.length, label: t("home.statBrands"), icon: <IconGift size={22} /> },
            { n: 81, label: t("home.statProvinces"), icon: <IconTruck size={22} /> },
            { n: CATEGORY_SLUGS.length, label: t("home.statCategories"), icon: <IconSparkle size={22} /> },
          ].map((s, i) => (
            <div key={i} data-reveal style={{ ["--i" as string]: i }} className="flex flex-col items-center text-center">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/8 text-gold ring-1 ring-white/12">{s.icon}</span>
              <span className="font-display mt-5 text-5xl text-gold md:text-6xl" dir="ltr">
                <CountUp to={s.n} locale={locale} />
              </span>
              <span className="mt-2 text-sm text-white/75 md:text-[15px]">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ───────── OFFERS ───────── */}
      <section className="mx-auto max-w-7xl px-5 pt-24 md:px-8 md:pt-32">
        <SectionHeader eyebrow={t("sections.offers")} title={t("sections.offersSub")} href={`/${locale}/shop/?sale=1`} cta={t("sections.viewAll")} />
        <ProductRail kind="offers" />
      </section>

      {/* ───────── REVIEWS (empty until real reviews exist) ───────── */}
      <section className="mx-auto max-w-7xl px-5 pt-8 md:px-8">
        <div data-reveal className="flex items-center justify-center gap-3 rounded-[26px] border border-dashed border-fg/15 px-6 py-6 text-center">
          <h2 className="font-display text-lg text-fg">{t("sections.reviews")}</h2>
          <span className="rounded-full bg-gold-soft px-3 py-1 text-xs font-medium text-gold-ink">{t("sections.reviewsSoon")}</span>
        </div>
      </section>

      {/* ───────── CTA ───────── */}
      <section className="mx-auto max-w-7xl px-5 pt-24 md:px-8 md:pt-32">
        <div data-reveal="scale" className="relative isolate overflow-hidden rounded-[32px] bg-gold px-6 py-12 md:px-14 md:py-16">
          <div className="dots absolute inset-0 -z-10 opacity-60" />
          <div className="absolute -end-16 -top-16 -z-10 h-64 w-64 rounded-full border-[28px] border-white/15 md:h-80 md:w-80" />
          <div className="absolute -bottom-20 end-40 -z-10 h-40 w-40 rounded-full border-[18px] border-night/10" />
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-[1.9rem] leading-tight text-night md:text-[2.7rem]">{t("home.ctaTitle")}</h2>
              <p className="mt-3 text-[15px] leading-7 text-night/75 md:text-base">{t("home.ctaText")}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href={`/${locale}/shop/`} className="btn-night flex items-center gap-2 rounded-full px-7 py-3.5 text-[15px]">
                {t("hero.cta")}
                <IconArrow size={18} className="rtl:rotate-180" />
              </Link>
              <a href={wa} target="_blank" rel="noopener" className="flex items-center gap-2 rounded-full border-[1.5px] border-night/80 px-6 py-3.5 text-[15px] font-semibold text-night transition-colors hover:bg-night hover:text-white">
                <IconWhatsApp size={18} /> {t("hero.secondary")}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
