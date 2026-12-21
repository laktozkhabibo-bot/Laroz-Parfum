import Link from "next/link";
import type { Metadata } from "next";
import { getMessages, translate } from "@/lib/i18n";
import { asset } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";
import { theme } from "@/theme";
import type { Locale } from "@/lib/types";
import { PageHero } from "@/components/PageHero";
import { VisitSection } from "@/components/VisitSection";
import { IconArrow, IconShield, IconSparkle, IconGift } from "@/components/Icons";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const m = getMessages(locale as Locale);
  return pageMeta({ locale: locale as Locale, path: "about", title: m.meta.aboutTitle, description: m.meta.aboutDesc });
}

export default async function AboutPage({ params }: Props) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const m = getMessages(locale);
  const t = (k: string) => translate(m, k);
  const values = [
    { icon: <IconShield size={22} />, label: t("about.v1") },
    { icon: <IconGift size={22} />, label: t("about.v2") },
    { icon: <IconSparkle size={22} />, label: t("about.v3") },
  ];
  return (
    <>
      <PageHero locale={locale} title={t("nav.about")} image="/photos/gold.webp" />

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 pt-14 md:grid-cols-[1.15fr_1fr] md:gap-16 md:px-8 md:pt-20">
        <div data-reveal>
          <p className="eyebrow">{t("about.title")}</p>
          <h2 className="font-display mt-4 text-[1.9rem] leading-tight md:text-[2.7rem]">{t("about.tagline")}</h2>
          <div className="mt-6 space-y-5 text-[15px] leading-8 text-fg/80 md:text-base md:leading-8">
            <p>{t("about.p1")}</p>
            <p>{t("about.p2")}</p>
            <p>{t("about.p3")}</p>
          </div>
          <p className="font-display mt-8 border-s-[3px] border-gold ps-4 text-lg leading-relaxed text-fg md:text-xl">{t("about.closing")}</p>
          <Link href={`/${locale}/shop/`} className="btn-night mt-9 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[15px]">
            {t("hero.cta")}
            <IconArrow size={18} className="rtl:rotate-180" />
          </Link>
        </div>

        {/* photo with the shop's own logo on a card */}
        <div data-reveal="scale" className="relative mx-auto w-[min(84vw,460px)]">
          <div className="aspect-[4/5] overflow-hidden rounded-[36px] bg-night shadow-[0_40px_80px_-40px_rgba(35,35,35,.7)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/photos/amber.webp")}
              srcSet={`${asset("/photos/amber-800.webp")} 800w, ${asset("/photos/amber.webp")} 1600w`}
              sizes="(min-width: 768px) 460px, 84vw"
              alt=""
              loading="lazy"
              className="img-fade h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-8 start-6 grid h-32 w-32 place-items-center rounded-[28px] bg-white p-4 shadow-[0_24px_50px_-24px_rgba(35,35,35,.55)] ring-1 ring-fg/[.06] md:h-36 md:w-36">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(theme.logo.full)} alt="Laroz Parfum" width={300} height={300} className="h-full w-full object-contain" />
          </div>
        </div>
      </section>

      {/* values (the three words their own text stands on) */}
      <section className="mx-auto max-w-7xl px-5 pt-20 md:px-8">
        <div className="grid gap-3 sm:grid-cols-3 md:gap-5">
          {values.map((v, i) => (
            <div key={i} data-reveal style={{ ["--i" as string]: i }} className={`lift flex items-center gap-4 rounded-[24px] p-5 md:p-6 ${i === 1 ? "on-dark bg-night text-white" : "bg-card ring-1 ring-fg/[.06]"}`}>
              <span className={`grid h-12 w-12 place-items-center rounded-2xl ${i === 1 ? "bg-gold text-night" : "bg-gold-soft text-gold-ink"}`}>{v.icon}</span>
              <span className="font-display text-xl">{v.label}</span>
            </div>
          ))}
        </div>
      </section>

      <VisitSection locale={locale} />
    </>
  );
}
