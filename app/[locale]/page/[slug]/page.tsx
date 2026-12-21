import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getMessages, translate, locales } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { policies, POLICY_SLUGS, type PolicySlug } from "@/data/pages";
import type { Locale } from "@/lib/types";
import { PageHero } from "@/components/PageHero";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => POLICY_SLUGS.map((slug) => ({ locale, slug })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const m = getMessages(locale as Locale);
  const title = translate(m, `pages.${slug}`);
  return pageMeta({ locale: locale as Locale, path: `page/${slug}`, title, description: `${title} — ${locale === "ar" ? "لاروز للعطور" : "Laroz Parfum"}` });
}

export default async function PolicyPage({ params }: Props) {
  const { locale: raw, slug } = await params;
  const locale = raw as Locale;
  if (!POLICY_SLUGS.includes(slug as PolicySlug)) notFound();
  const t = (k: string) => translate(getMessages(locale), k);
  const blocks = policies[slug as PolicySlug];
  return (
    <>
      <PageHero locale={locale} title={t(`pages.${slug}`)} image="/photos/oil.webp" />
      <section className="mx-auto max-w-3xl px-5 pt-12 md:px-8 md:pt-16">
        {locale !== "ar" && <p className="mb-6 rounded-2xl bg-gold-soft/60 px-4 py-3 text-sm text-fg/80">{t("pages.arabicOnly")}</p>}
        {slug === "returns" && <p className="mb-6 rounded-2xl border border-fg/10 bg-card px-4 py-3 text-sm leading-7 text-muted">{t("pages.returnNote")}</p>}
        <article dir="rtl" lang="ar" data-reveal className="rounded-[26px] bg-card p-6 text-[15px] leading-8 text-fg/85 ring-1 ring-fg/[.06] md:p-10">
          {blocks.map((b, i) =>
            b.t === "h" ? (
              <h2 key={i} className="font-display mt-8 mb-3 flex items-center gap-3 text-lg text-fg first:mt-0 md:text-xl">
                <span className="h-5 w-1 rounded-full bg-gold" />
                {b.x}
              </h2>
            ) : b.t === "li" ? (
              <p key={i} className="relative ps-5 before:absolute before:start-0 before:top-[0.8em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-gold">{b.x}</p>
            ) : b.t === "sub" ? (
              <p key={i} className="relative ps-10 text-fg/75 before:absolute before:start-5 before:top-[0.85em] before:h-1 before:w-1 before:rounded-full before:bg-fg/40">{b.x}</p>
            ) : (
              <p key={i} className="my-2">{b.x}</p>
            ),
          )}
        </article>
      </section>
    </>
  );
}
