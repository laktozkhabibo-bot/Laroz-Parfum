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
    sameAs: site.instagram ? [site.instagram] : undefined,
    priceRange: "₺₺",
    currenciesAccepted: "TRY",
    paymentAccepted: "Cash, Credit Card, Bank Transfer",
    address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: site.address.district, addressRegion: site.address.city, postalCode: site.address.postalCode, addressCountry: site.address.country },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "10:00", closes: "22:00" }],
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
  const catIcon = { men: IconSparkle, women: IconFlower, unisex: IconDrop, oud: IconSparkle, oriental: IconSparkle, musk: IconDrop } as const;

  return (
    <>
      <JsonLd data={localBusiness} />

      {/* ───────── HERO ───────── */}
      <HeroStage scenes={scenes} showcase={showcase} wa={wa} />

      {/* ───────── RIBBON ───────── */}
      <Ribbon />

      {/* ───────── CATEGORIES ───────── */}
      <section id="categories" className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-10 md:px-8 md:pt-16">
        <SectionHeader eyebrow={t("categories.title")} title={t("home.categoriesSub")} href={`/${locale}/shop/`} cta={t("sections.viewAll")} />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {CATEGORY_SLUGS.map((c, i) => {
            const img = catImage(c);
            const big = i === 0;
            const Icon = catIcon[c];
            return (
              <Link
                key={c}
                href={`/${locale}/category/${c}/`}
                data-reveal="scale"
                style={{ ["--i" as string]: i }}
                className={`lift group relative isolate overflow-hidden rounded-[26px] bg-night ${big ? "col-span-2 aspect-[16/11] md:row-span-2 md:aspect-auto" : i === 5 ? "aspect-square md:col-span-2 md:aspect-[2/1]" : "aspect-square"}`}
              >
                {img && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={asset(img)}
                    srcSet={img.startsWith("/categories/") ? `${asset(img.replace(".webp", "-400.webp"))} 400w, ${asset(img)} 800w` : undefined}
                    sizes={big ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                    alt=""
                    loading="lazy"
                    className="img-fade absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-lux)] group-hover:scale-[1.06]"
                  />
                )}
                <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(26,34,56,.88),rgba(26,34,56,.15)_60%,transparent)]" />
                <div className="flex h-full flex-col justify-between p-4 md:p-6">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur md:h-11 md:w-11">
                    <Icon size={18} />
                  </span>
                  <div className="flex items-end justify-between gap-2">
                    <span className={`font-display text-white ${big ? "text-3xl md:text-5xl" : "text-xl md:text-2xl"}`}>{t(`categories.${c}`)}</span>
                    <span className="grid h-9 w-9 shrink-0 translate-y-1 place-items-center rounded-full bg-gold text-night opacity-90 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:h-11 md:w-11">
                      <IconArrow size={17} className="rtl:rotate-180" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
          <Link
            href={`/${locale}/shop/`}
            data-reveal="scale"
            style={{ ["--i" as string]: 6 }}
            className="lift on-dark group relative isolate flex aspect-square flex-col justify-between overflow-hidden rounded-[26px] bg-night p-4 text-white md:col-span-2 md:aspect-[2/1] md:p-6"
          >
            <div className="dots absolute inset-0 -z-10" />
            <div className="absolute -end-10 -top-10 -z-10 h-40 w-40 rounded-full border-[18px] border-gold/25 transition-transform duration-[1.2s] group-hover:scale-110 md:h-56 md:w-56" />
            <span className="font-display text-4xl text-gold md:text-6xl" dir="ltr">
              {products.filter((p) => p.visible).length}
            </span>
            <div className="flex items-end justify-between gap-2">
              <span className="font-display text-xl md:text-2xl">{t("nav.shop")}</span>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold text-night md:h-11 md:w-11">
                <IconArrow size={17} className="rtl:rotate-180" />
              </span>
            </div>
          </Link>
        </div>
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

      {/* ───────── VISIT US ───────── */}
      <section id="visit" className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-24 md:px-8 md:pt-32">
        <SectionHeader eyebrow={t("visit.title")} title={t("visit.subtitle")} />
        <div className="grid gap-4 md:grid-cols-5 md:gap-5">
          <div data-reveal="side" className="space-y-6 rounded-[26px] bg-card p-6 ring-1 ring-fg/[.06] md:col-span-2 md:p-9">
            {[
              { icon: <IconPin size={20} />, label: t("visit.address"), value: <span dir="ltr" className="block text-start">{site.address.street}<br />{site.address.district} / {site.address.city}</span> },
              { icon: <IconClock size={20} />, label: t("visit.hours"), value: t("visit.hoursValue") },
            ].map((r, i) => (
              <div key={i} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gold-soft text-gold-ink">{r.icon}</span>
                <div>
                  <p className="text-xs font-medium text-muted">{r.label}</p>
                  <div className="mt-1 font-medium text-fg">{r.value}</div>
                </div>
              </div>
            ))}
            <div className="flex flex-col gap-3 pt-2 sm:flex-row md:flex-col lg:flex-row">
              <a href={wa} target="_blank" rel="noopener" className="btn-night flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm">
                <IconWhatsApp size={18} /> {t("visit.whatsapp")}
              </a>
              <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapQuery)}`} target="_blank" rel="noopener" className="btn-ghost rounded-full px-6 py-3.5 text-center text-sm font-medium text-fg">
                {t("visit.directions")}
              </a>
            </div>
          </div>
          <div data-reveal="scale" className="skeleton relative min-h-[320px] overflow-hidden rounded-[26px] md:col-span-3">
            <iframe title={t("visit.title")} src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 z-[1] h-full w-full border-0 [filter:grayscale(.35)_contrast(.95)]" />
          </div>
        </div>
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
