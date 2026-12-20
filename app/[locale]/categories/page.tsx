import type { Metadata } from "next";
import { getMessages, translate } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import type { Locale } from "@/lib/types";
import { PageHero } from "@/components/PageHero";
import { CategoryGrid } from "@/components/CategoryGrid";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const m = getMessages(locale as Locale);
  return pageMeta({ locale: locale as Locale, path: "categories", title: m.meta.categoriesTitle, description: m.meta.categoriesDesc });
}

export default async function CategoriesPage({ params }: Props) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const t = (k: string) => translate(getMessages(locale), k);
  return (
    <>
      <PageHero locale={locale} title={t("cats.title")} sub={t("cats.sub")} />
      <section className="mx-auto max-w-7xl px-5 pt-12 md:px-8 md:pt-16">
        <CategoryGrid locale={locale} showCount />
      </section>
    </>
  );
}
