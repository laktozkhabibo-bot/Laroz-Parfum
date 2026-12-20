import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { locales } from "@/lib/i18n";
import { CATEGORY_SLUGS } from "@/lib/catalog";
import { POLICY_SLUGS } from "@/data/pages";
import { site } from "@/site.config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "shop/", "categories/", "about/", ...POLICY_SLUGS.map((s) => `page/${s}/`), ...CATEGORY_SLUGS.map((c) => `category/${c}/`), ...products.filter((p) => p.visible).map((p) => `product/${p.slug}/`)];
  const now = new Date();
  return paths.flatMap((p) =>
    locales.map((l) => ({
      url: `${site.url}/${l}/${p}`,
      lastModified: now,
      changeFrequency: p.startsWith("product") ? ("weekly" as const) : ("daily" as const),
      priority: p === "" ? 1 : p.startsWith("product") ? 0.8 : 0.7,
      alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${site.url}/${x}/${p}`])) },
    })),
  );
}
