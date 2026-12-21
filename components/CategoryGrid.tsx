import Link from "next/link";
import fs from "node:fs";
import path from "node:path";
import { getMessages, translate } from "@/lib/i18n";
import { asset, CATEGORY_SLUGS } from "@/lib/catalog";
import { products } from "@/data/products";
import type { Locale } from "@/lib/types";
import { IconArrow, IconDrop, IconFlower, IconGift, IconSparkle, IconFlame } from "./Icons";

const catIcon = { oriental: IconSparkle, families: IconFlower, unisex: IconDrop, men: IconSparkle, women: IconFlower, oud: IconFlame, musk: IconDrop, gifts: IconGift } as const;

/** Bento grid: the first category large (2×2), the other seven + an "all products" tile fill 4 columns evenly. */
export function CategoryGrid({ locale, showCount = false }: { locale: Locale; showCount?: boolean }) {
  const m = getMessages(locale);
  const t = (k: string, v?: Record<string, string | number>) => translate(m, k, v);
  // the shop's own category images (public/categories/*.webp, from the import) → else a product photo
  const catImage = (c: string) =>
    fs.existsSync(path.join(process.cwd(), "public", "categories", `${c}.webp`)) ? `/categories/${c}.webp` : products.find((p) => p.visible && p.categories.includes(c as never))?.images[0];
  const count = (c: string) => products.filter((p) => p.visible && p.categories.includes(c as never)).length;
  return (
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
            className={`lift group relative isolate overflow-hidden rounded-[26px] bg-night ${big ? "col-span-2 aspect-[16/11] md:row-span-2 md:aspect-auto" : "aspect-square"}`}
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
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(35,35,35,.88),rgba(35,35,35,.15)_60%,transparent)]" />
            <div className="flex h-full flex-col justify-between p-4 md:p-6">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur md:h-11 md:w-11">
                <Icon size={18} />
              </span>
              <div className="flex items-end justify-between gap-2">
                <span>
                  <span className={`font-display block text-white ${big ? "text-3xl md:text-5xl" : "text-[15px] leading-snug sm:text-lg md:text-[1.35rem]"}`}>{t(`categories.${c}`)}</span>
                  {showCount && <span className="mt-1 block text-xs text-white/75 md:text-sm">{count(c) ? t("cats.count", { n: count(c) }) : t("cats.soon")}</span>}
                </span>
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
        style={{ ["--i" as string]: CATEGORY_SLUGS.length }}
        className="lift on-dark group relative isolate flex aspect-square flex-col justify-between overflow-hidden rounded-[26px] bg-night p-4 text-white md:p-6"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset("/photos/oil-800.webp")}
          alt=""
          loading="lazy"
          className="img-fade absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-out)] group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(24,24,24,.92),rgba(24,24,24,.6)_55%,rgba(24,24,24,.62))]" />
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
  );
}
