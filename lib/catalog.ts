import type { Product, Variant, CategorySlug, FamilySlug, Locale } from "./types";

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Same order and names as the categories on larozparfum.com */
export const CATEGORY_SLUGS: CategorySlug[] = ["oriental", "families", "unisex", "men", "women", "oud", "musk", "gifts"];
export const FAMILY_SLUGS: FamilySlug[] = ["woody", "floral", "oriental", "fresh", "sweet"];

/** Prefix a /public path with the basePath (GitHub Pages sub-folder). Leaves data: and http(s): URLs alone. */
export function asset(p: string) {
  if (!p) return p;
  if (/^(data:|blob:|https?:)/.test(p)) return p;
  return `${BASE_PATH}${p.startsWith("/") ? p : `/${p}`}`;
}

/** Smaller copy generated next to each product image (name-400.webp). */
export function thumb(p: string) {
  if (!p || !p.startsWith("/products/") || !p.endsWith(".webp")) return asset(p);
  return asset(p.replace(/\.webp$/, "-400.webp"));
}
export function srcSet(p: string) {
  if (!p || !p.startsWith("/products/") || !p.endsWith(".webp")) return undefined;
  return `${thumb(p)} 400w, ${asset(p)} 900w`;
}

/** "عتيج ـ Ateej" → Arabic part for ar, Latin part for tr/en */
export function brandLabel(brand: string | null | undefined, locale: Locale) {
  if (!brand) return "";
  const parts = brand.split(/\s+ـ\s+/).map((s) => s.trim()).filter(Boolean);
  if (parts.length < 2) return brand.trim();
  const latin = parts.find((s) => /[A-Za-z]/.test(s) && !/[\u0600-\u06FF]/.test(s)) ?? parts[1];
  const arabic = parts.find((s) => /[\u0600-\u06FF]/.test(s)) ?? parts[0];
  return locale === "ar" ? arabic : latin;
}

/** size_ml = 0 means "size not specified" (not available from the shop's site) */
export const sizeLabel = (ml: number) => (ml > 0 ? `${ml} ml` : "");

export function variantPrice(p: Pick<Product, "discount_percent">, v: Variant) {
  if (p.discount_percent && p.discount_percent > 0) {
    return { price: Math.round(v.price * (1 - p.discount_percent / 100)), compare: v.price };
  }
  return { price: v.price, compare: v.compare_at_price && v.compare_at_price > v.price ? v.compare_at_price : null };
}

export function minPrice(p: Product) {
  const prices = p.variants.map((v) => variantPrice(p, v));
  if (!prices.length) return { price: 0, compare: null as number | null };
  return prices.reduce((a, b) => (b.price < a.price ? b : a));
}

export function discountOf(p: Product): number | null {
  const { price, compare } = minPrice(p);
  if (!compare) return null;
  return Math.round((1 - price / compare) * 100);
}

export function isOnSale(p: Product) {
  return discountOf(p) !== null;
}

/** Static product pages exist for build-time products; products added in the admin use /p/?id= */
export function productHref(locale: Locale, p: Pick<Product, "slug" | "id">, staticSlugs?: Set<string>) {
  if (staticSlugs && !staticSlugs.has(p.slug)) return `/${locale}/p/?id=${encodeURIComponent(p.id)}`;
  return `/${locale}/product/${p.slug}/`;
}

export function similarProducts(all: Product[], p: Product, n = 4) {
  return all
    .filter((x) => x.id !== p.id && x.visible)
    .map((x) => ({
      x,
      score: x.categories.filter((c) => p.categories.includes(c)).length * 2 + (x.family && x.family === p.family ? 3 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map((s) => s.x);
}
