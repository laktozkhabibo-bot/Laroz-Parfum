import type { Metadata } from "next";
import { locales, ogLocale } from "./i18n";
import { site } from "@/site.config";
import type { Locale } from "./types";

/** Builds unique per-page metadata with hreflang alternates and Open Graph. */
export function pageMeta(opts: { locale: Locale; path: string; title: string; description: string; image?: string; absoluteTitle?: boolean; type?: "website" | "article" }): Metadata {
  const { locale, path, title, description } = opts;
  const clean = path.replace(/^\/+|\/+$/g, "");
  const url = (l: Locale) => `/${l}/${clean ? clean + "/" : ""}`;
  const image = opts.image || "/og/home.jpg";
  return {
    title: opts.absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url(locale),
      languages: Object.fromEntries([...locales.map((l) => [l, url(l)]), ["x-default", url("ar")]]),
    },
    openGraph: {
      title,
      description,
      url: url(locale),
      siteName: locale === "ar" ? site.nameAr : site.name,
      locale: ogLocale[locale],
      type: opts.type || "website",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

