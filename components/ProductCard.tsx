"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import type { Product } from "@/lib/types";
import { loc } from "@/lib/i18n";
import { brandLabel, discountOf, minPrice, productHref, variantPrice } from "@/lib/catalog";
import { cart, drawer, staticSlugs } from "@/lib/store";
import { flyToCart } from "@/lib/fly";
import { navigateWithTransition } from "@/lib/transition";
import { useI18n } from "./I18nProvider";
import { ProductImage } from "./ProductImage";
import { Price } from "./Price";
import { IconBag } from "./Icons";

export function ProductCard({ product: p, index = 0, priority = false }: { product: Product; index?: number; priority?: boolean }) {
  const { locale, t } = useI18n();
  const router = useRouter();
  const imgRef = useRef<HTMLDivElement>(null);
  const href = productHref(locale, p, staticSlugs);
  const name = loc(p.name, locale);
  const { price, compare } = minPrice(p);
  const disc = discountOf(p);
  const multi = p.variants.length > 1;
  const cat = p.categories[0];
  const brand = brandLabel(p.brand, locale);

  const quickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const v = p.variants[0];
    if (!v) return;
    cart.add({ product_id: p.id, slug: p.slug, name: p.name, image: p.images[0], size_ml: v.size_ml, unit_price: variantPrice(p, v).price });
    flyToCart(imgRef.current?.querySelector("img") ?? null).then(() => setTimeout(() => drawer.open(), 120));
  };

  return (
    <article data-reveal style={{ ["--i" as string]: index % 4 }} className="card group relative flex h-full flex-col overflow-hidden rounded-[var(--radius)] bg-card ring-1 ring-fg/[.06]">
      <Link
        href={href}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
          e.preventDefault();
          navigateWithTransition(router.push, href, imgRef.current?.querySelector("img"));
        }}
        className="flex flex-1 flex-col"
      >
        <div ref={imgRef} className="relative overflow-hidden bg-well">
          <ProductImage src={p.images[0]} alt={name} priority={priority} imgClassName="card-img" />
          <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] flex justify-between p-3">
            {disc ? <span dir="ltr" className="rounded-full bg-rose px-2.5 py-1 text-[11px] font-semibold text-white">-{disc}%</span> : <span />}
            {p.is_new ? <span className="rounded-full bg-night px-2.5 py-1 text-[11px] font-medium text-white">{t("product.new")}</span> : null}
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-1 border-t border-fg/[.06] p-3.5 pe-[3.75rem] md:p-4 md:pe-16">
          {brand ? <span className="line-clamp-1 text-[11px] font-medium text-gold-ink">{brand}</span> : cat ? <span className="text-[11px] font-medium text-gold-ink">{t(`categories.${cat}`)}</span> : null}
          <h3 dir="auto" className="font-display text-start line-clamp-2 text-[15px] leading-snug font-semibold text-fg md:text-base">{name}</h3>
          <div className="mt-auto flex flex-wrap items-baseline gap-x-1.5 pt-1.5">
            {multi && <span className="text-[11px] text-muted">{t("product.from")}</span>}
            <Price price={price} compare={compare} size="sm" />
          </div>
        </div>
      </Link>
      <button
        onClick={quickAdd}
        className="btn-night absolute bottom-3.5 end-3.5 grid h-10 w-10 place-items-center rounded-full md:bottom-4 md:end-4 md:h-11 md:w-11"
        aria-label={`${t("product.quickAdd")}: ${name}`}
        title={t("product.quickAdd")}
      >
        <IconBag size={18} />
      </button>
    </article>
  );
}
