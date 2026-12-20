"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { m } from "motion/react";
import type { Product } from "@/lib/types";
import { loc } from "@/lib/i18n";
import { asset, BASE_PATH, brandLabel, discountOf, productHref, similarProducts, sizeLabel, srcSet, thumb, variantPrice } from "@/lib/catalog";
import { cart, drawer, getCatalog, useCatalog, useMounted, staticSlugs } from "@/lib/store";
import { flyToCart } from "@/lib/fly";
import { useTransitionReady } from "@/lib/transition";
import { useI18n } from "./I18nProvider";
import { Price } from "./Price";
import { ProductCard } from "./ProductCard";
import { IconBag, IconWhatsApp } from "./Icons";
import { waLink } from "./WhatsAppFab";

function Meter({ value, label }: { value: number; label: string }) {
  return (
    <div data-reveal>
      <div className="mb-2 flex justify-between text-sm">
        <span className="text-ivory/80">{label}</span>
        <span className="text-gold tabular-nums" dir="ltr">{value}/5</span>
      </div>
      <div className="flex gap-1.5" dir="ltr">
        {[1, 2, 3, 4, 5].map((i) => (
          <span key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-ivory/10">
            <span style={{ ["--i" as string]: i }} className={`bar-fill block h-full rounded-full ${i <= value ? "bg-gradient-to-r from-gold-deep to-gold-light" : ""}`} />
          </span>
        ))}
      </div>
    </div>
  );
}

function Pyramid({ notes }: { notes: NonNullable<Product["notes"]> }) {
  const { t } = useI18n();
  const layers = [
    { key: "top", label: t("product.top"), items: notes.top, w: "w-[62%]" },
    { key: "heart", label: t("product.heart"), items: notes.heart, w: "w-[81%]" },
    { key: "base", label: t("product.base"), items: notes.base, w: "w-full" },
  ].filter((l) => l.items.length);
  if (!layers.length) return null;
  return (
    <section className="mt-12">
      <h2 className="font-display mb-6 text-2xl md:text-3xl">{t("product.pyramid")}</h2>
      <div className="flex flex-col items-center gap-2">
        {layers.map((l, i) => (
          <div
            key={l.key}
            data-reveal
            style={{ ["--i" as string]: i * 2 }}
            className={`${l.w} relative overflow-hidden rounded-2xl border border-gold/25 bg-gradient-to-b from-gold/[.12] to-transparent px-4 py-4 text-center`}
          >
            <p className="mb-2 text-[11px] tracking-[0.3em] text-gold">{l.label}</p>
            <div className="flex flex-wrap justify-center gap-1.5">
              {l.items.map((n) => (
                <span key={n} className="rounded-full bg-ink/60 px-3 py-1 text-sm text-ivory/90 ring-1 ring-ivory/10">
                  {n}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ProductDetail({ product: initial }: { product: Product }) {
  const { locale, t } = useI18n();
  const mounted = useMounted();
  const catalog = useCatalog();
  useTransitionReady();
  // admin edits (stored on this device) override the built-in data after mount
  const p = useMemo(() => (mounted ? getCatalog().find((x) => x.id === initial.id) ?? initial : initial), [mounted, initial, catalog]); // eslint-disable-line react-hooks/exhaustive-deps
  const [sizeIdx, setSizeIdx] = useState(() => Math.min(1, Math.max(0, initial.variants.length - 1)));
  const v = p.variants[Math.min(sizeIdx, p.variants.length - 1)];
  const { price, compare } = v ? variantPrice(p, v) : { price: 0, compare: null };
  const disc = discountOf(p);
  const name = loc(p.name, locale);
  const desc = loc(p.description, locale);
  const [active, setActive] = useState(0);
  const galleryRef = useRef<HTMLDivElement>(null);
  const buyRef = useRef<HTMLDivElement>(null);
  const [showBar, setShowBar] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const el = buyRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setShowBar(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onScroll = () => {
    const g = galleryRef.current;
    if (!g) return;
    setActive(Math.round(Math.abs(g.scrollLeft) / g.clientWidth));
  };
  const goTo = (i: number) => {
    const g = galleryRef.current;
    if (!g) return;
    g.scrollTo({ left: (locale === "ar" ? -1 : 1) * i * g.clientWidth, behavior: "smooth" });
  };

  const add = () => {
    if (!v) return;
    cart.add({ product_id: p.id, slug: p.slug, name: p.name, image: p.images[0], size_ml: v.size_ml, unit_price: price });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
    const img = galleryRef.current?.children[active]?.querySelector("img") ?? null;
    flyToCart(img).then(() => setTimeout(() => drawer.open(), 150));
  };
  const whatsapp = () => {
    const url = `${window.location.origin}${BASE_PATH}${productHref(locale, p, staticSlugs)}`;
    const msg = t("product.waMessage", { name, size: v && v.size_ml > 0 ? ` — ${v.size_ml}ml` : "", price: `${price} ₺`, url });
    window.open(waLink(msg), "_blank", "noopener");
  };

  const similar = similarProducts(catalog, p, 4);
  const cats = p.categories;

  const buttons = (compact = false) => (
    <div className={`flex gap-2.5 ${compact ? "" : "flex-col sm:flex-row"}`}>
      <button onClick={add} disabled={!v} className={`btn-gold flex flex-1 items-center justify-center gap-2 rounded-full font-semibold ${compact ? "h-12 text-sm" : "h-14 text-base"}`}>
        <IconBag size={20} />
        {added ? t("product.added") : t("product.addToCart")}
      </button>
      <button onClick={whatsapp} className={`flex items-center justify-center gap-2 rounded-full bg-[#25D366] font-semibold text-white transition-transform active:scale-[.97] ${compact ? "h-12 w-12 shrink-0" : "h-14 flex-1 text-base"}`} aria-label={t("product.orderWhatsapp")}>
        <IconWhatsApp size={compact ? 22 : 20} />
        {!compact && t("product.orderWhatsapp")}
      </button>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-0 pb-10 md:px-8 md:pt-6">
      <div className="grid gap-6 md:grid-cols-2 md:gap-12">
        {/* ── Gallery ── */}
        <div className="md:sticky md:top-24 md:self-start">
          <div className="relative overflow-hidden bg-ivory-soft md:rounded-[28px]">
            <div ref={galleryRef} onScroll={onScroll} className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto">
              {p.images.map((src, i) => (
                <div key={src + i} className="w-full shrink-0 snap-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset(src)}
                    srcSet={srcSet(src)}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    alt={i === 0 ? name : ""}
                    width={900}
                    height={900}
                    loading={i === 0 ? "eager" : "lazy"}
                    fetchPriority={i === 0 ? "high" : undefined}
                    className="aspect-square w-full object-cover"
                    style={i === 0 ? { viewTransitionName: "product-hero" } : undefined}
                  />
                </div>
              ))}
            </div>
            {disc ? <span dir="ltr" className="absolute start-4 top-4 rounded-full bg-rose px-3 py-1.5 text-xs font-semibold text-white">-{disc}% {t("product.off")}</span> : null}
            {p.images.length > 1 && (
              <div className="absolute inset-x-0 bottom-4 flex justify-center gap-1.5 md:hidden">
                {p.images.map((_, i) => (
                  <span key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-6 bg-ink" : "w-1.5 bg-ink/30"}`} />
                ))}
              </div>
            )}
          </div>
          {p.images.length > 1 && (
            <div className="mt-3 hidden gap-3 md:flex">
              {p.images.map((src, i) => (
                <button key={src + i} onClick={() => goTo(i)} className={`overflow-hidden rounded-xl ring-2 transition ${i === active ? "ring-gold" : "ring-transparent opacity-70 hover:opacity-100"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={thumb(src)} alt="" width={80} height={80} className="h-20 w-20 object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ── Info ── */}
        <div className="px-5 md:px-0">
          <nav className="mb-3 flex flex-wrap gap-2 text-xs">
            {cats.map((c) => (
              <Link key={c} href={`/${locale}/category/${c}/`} className="rounded-full border border-gold/30 px-3 py-1 text-gold hover:bg-gold/10">
                {t(`categories.${c}`)}
              </Link>
            ))}
            {p.family && <span className="rounded-full border border-ivory/15 px-3 py-1 text-ivory/70">{t(`families.${p.family}`)}</span>}
          </nav>
          <h1 dir="auto" className="font-display text-start text-4xl leading-tight text-ivory md:text-6xl">{name}</h1>
          {p.brand && <p className="mt-2 text-sm tracking-wider text-muted">{brandLabel(p.brand, locale)}</p>}

          <div className="mt-5">
            <Price price={price} compare={compare} size="lg" animate />
          </div>

          {p.variants.some((x) => x.size_ml > 0) && (
            <div className="mt-7">
              <p className="mb-3 text-sm text-ivory/70">{t("product.size")}</p>
              <div className="flex flex-wrap gap-2.5" role="radiogroup" aria-label={t("product.size")}>
                {p.variants.map((vv, i) => (
                  <button
                    key={vv.size_ml}
                    role="radio"
                    aria-checked={i === sizeIdx}
                    onClick={() => setSizeIdx(i)}
                    className={`relative min-w-[86px] rounded-2xl border px-4 py-3 text-center transition-colors ${i === sizeIdx ? "border-gold text-ink" : "border-ivory/15 text-ivory hover:border-gold/50"}`}
                  >
                    {i === sizeIdx && <m.span layoutId="size-pill" className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold-light to-gold" transition={{ type: "spring", stiffness: 500, damping: 36 }} />}
                    <span className="relative block text-base font-semibold" dir="ltr">
                      {vv.size_ml} ml
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div ref={buyRef} className="mt-8">
            {buttons()}
          </div>

          {desc && (
            <section className="mt-10">
              <h2 className="mb-3 text-xs tracking-[0.3em] text-gold">{t("product.description")}</h2>
              <p dir="auto" className="text-start leading-8 whitespace-pre-line text-ivory/80">{desc}</p>
            </section>
          )}

          {(p.longevity || p.sillage || p.occasions.length > 0) && (
            <section className="mt-10 grid gap-6 rounded-3xl border border-ivory/10 bg-ink-soft p-5 md:p-6">
              {p.longevity ? <Meter value={p.longevity} label={t("product.longevity")} /> : null}
              {p.sillage ? <Meter value={p.sillage} label={t("product.sillage")} /> : null}
              {p.occasions.length > 0 && (
                <div>
                  <p className="mb-2 text-sm text-ivory/80">{t("product.occasion")}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.occasions.map((o) => (
                      <span key={o} className="rounded-full bg-gold/10 px-3.5 py-1.5 text-sm text-gold-light ring-1 ring-gold/25">
                        {t(`product.${o}`)}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}

          {p.notes && <Pyramid notes={p.notes} />}
        </div>
      </div>

      {similar.length > 0 && (
        <section className="mt-20 px-5 md:px-0">
          <h2 data-reveal className="font-display mb-7 text-3xl md:text-4xl">{t("product.similar")}</h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {similar.map((s, i) => (
              <ProductCard key={s.id} product={s} index={i} />
            ))}
          </div>
        </section>
      )}

      {/* sticky buy bar (mobile) */}
      <div
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-gold/20 bg-ink/90 px-4 pt-3 pb-[max(.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl transition-transform duration-300 md:hidden ${showBar ? "translate-y-0" : "translate-y-full"}`}
      >
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm text-ivory/80">
              {name}
              {v && v.size_ml > 0 ? <> · <span dir="ltr">{sizeLabel(v.size_ml)}</span></> : null}
            </p>
            <Price price={price} size="sm" animate />
          </div>
          <div className="w-[58%]">{buttons(true)}</div>
        </div>
      </div>
    </div>
  );
}
