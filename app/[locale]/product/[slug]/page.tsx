import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { getMessages, translate, loc, locales, formatPrice } from "@/lib/i18n";
import { minPrice, variantPrice } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";
import { site } from "@/site.config";
import type { Locale } from "@/lib/types";
import { ProductDetail } from "@/components/ProductDetail";
import { JsonLd } from "@/components/JsonLd";

type Props = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => products.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: l, slug } = await params;
  const locale = l as Locale;
  const p = products.find((x) => x.slug === slug);
  if (!p) return {};
  const m = getMessages(locale);
  const name = loc(p.name, locale);
  const cat = p.categories[0] ? translate(m, `categories.${p.categories[0]}`) : "";
  const sizes = p.variants.filter((v) => v.size_ml > 0).map((v) => `${v.size_ml}ml`).join(" / ") || (p.brand ?? "").split(/\s+ـ\s+/)[0] || "Laroz";
  const price = formatPrice(minPrice(p).price, locale);
  return pageMeta({
    locale,
    path: `product/${slug}`,
    title: `${name}${cat ? ` — ${cat}` : ""} · ${price}`,
    description: translate(m, "meta.productDesc", { name, sizes, price }),
    image: `/og/${p.slug}.jpg`,
    type: "website",
  });
}

export default async function ProductPage({ params }: Props) {
  const { locale: l, slug } = await params;
  const locale = l as Locale;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  const name = loc(p.name, locale);
  const url = `${site.url}/${locale}/product/${p.slug}/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    image: p.images.filter((i) => i.startsWith("/")).map((i) => `${site.url}${i}`),
    description: loc(p.description, locale) || name,
    sku: p.id,
    brand: { "@type": "Brand", name: p.brand || site.name },
    category: p.categories.join(", "),
    url,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "TRY",
      lowPrice: Math.min(...p.variants.map((v) => variantPrice(p, v).price)),
      highPrice: Math.max(...p.variants.map((v) => variantPrice(p, v).price)),
      offerCount: p.variants.length,
      availability: "https://schema.org/InStock",
      seller: { "@type": "Store", name: site.name, "@id": `${site.url}/#store` },
      offers: p.variants.map((v) => ({
        "@type": "Offer",
        name: v.size_ml > 0 ? `${name} ${v.size_ml}ml` : name,
        price: variantPrice(p, v).price,
        priceCurrency: "TRY",
        availability: "https://schema.org/InStock",
        url,
      })),
    },
  };
  return (
    <>
      <JsonLd data={jsonLd} />
      <ProductDetail product={p} />
    </>
  );
}
