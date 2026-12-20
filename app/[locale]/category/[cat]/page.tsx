import type { Metadata } from "next";
import { getMessages, locales, translate } from "@/lib/i18n";
import { CATEGORY_SLUGS } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";
import type { CategorySlug, Locale } from "@/lib/types";
import { ShopView } from "@/components/ShopView";

type Props = { params: Promise<{ locale: string; cat: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => CATEGORY_SLUGS.map((cat) => ({ locale, cat })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, cat } = await params;
  const m = getMessages(locale as Locale);
  const name = translate(m, `categories.${cat}`);
  return pageMeta({
    locale: locale as Locale,
    path: `category/${cat}`,
    title: { ar: `عطور ${name}`, tr: `${name} Parfümler`, en: `${name} Perfumes` }[locale as Locale],
    description: translate(m, "meta.categoryDesc", { name }),
  });
}

export default async function CategoryPage({ params }: Props) {
  const { locale, cat } = await params;
  const m = getMessages(locale as Locale);
  const name = translate(m, `categories.${cat}`);
  const title = { ar: `عطور ${name}`, tr: `${name} Parfümler`, en: `${name} Perfumes` }[locale as Locale];
  return <ShopView category={cat as CategorySlug} title={title} />;
}
