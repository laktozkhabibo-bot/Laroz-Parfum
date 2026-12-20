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
      <PageHero locale={locale} title={t("nav.about")} />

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

        {/* geometric composition: their own logo inside slowly turning rings */}
        <div data-reveal="scale" className="relative mx-auto aspect-square w-[min(84vw,460px)]">
          <div className="absolute inset-0 rounded-[48px] bg-night" />
          <div className="dots-light absolute inset-0 rounded-[48px]" />
          <div className="absolute inset-[12%] rounded-full border border-white/10" />
          <div className="orbit-dashed absolute inset-[18%] rounded-full">
            <span className="orbit-dot" />
          </div>
          <div className="absolute inset-[28%] grid place-items-center rounded-full bg-white shadow-[0_30px_70px_-30px_rgba(0,0,0,.8)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(theme.logo.full)} alt="Laroz Parfum" width={300} height={300} className="h-[72%] w-[72%] object-contain" />
          </div>
          <div className="absolute -bottom-5 -start-3 h-24 w-24 rotate-12 rounded-[26px] bg-gold md:h-28 md:w-28" />
          <div className="absolute -end-4 top-10 h-14 w-14 rounded-full border-[10px] border-gold-soft" />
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
