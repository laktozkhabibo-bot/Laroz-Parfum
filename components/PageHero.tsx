import Link from "next/link";
import { getMessages, translate } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { IconChevron } from "./Icons";

/** Charcoal banner at the top of inner pages: title + breadcrumb, with quiet geometry. */
export function PageHero({ locale, title, sub }: { locale: Locale; title: string; sub?: string }) {
  const t = (k: string) => translate(getMessages(locale), k);
  return (
    <section className="on-dark relative isolate overflow-hidden bg-night text-white">
      <div className="lines absolute inset-0 -z-10" />
      <div className="absolute -end-24 -top-24 -z-10 h-72 w-72 rounded-full border border-white/10 md:h-96 md:w-96" />
      <div className="orbit-dashed absolute -end-10 -top-10 -z-10 h-44 w-44 rounded-full md:h-64 md:w-64" />
      <div className="absolute -bottom-16 start-[30%] -z-10 h-32 w-32 rotate-45 rounded-[28px] border border-gold/25" />
      <div className="mx-auto max-w-7xl px-5 pt-12 pb-20 md:px-8 md:pt-16 md:pb-24">
        <nav aria-label="breadcrumb" className="enter flex items-center gap-1.5 text-xs text-white/60">
          <Link href={`/${locale}/`} className="hover:text-gold">{t("nav.home")}</Link>
          <IconChevron size={14} className="rtl:rotate-180" />
          <span className="text-gold">{title}</span>
        </nav>
        <h1 className="font-display enter mt-4 text-[2.1rem] leading-tight md:text-[3.2rem]" style={{ ["--d" as string]: 1 }}>{title}</h1>
        {sub && <p className="enter mt-3 max-w-xl text-[15px] leading-7 text-white/70" style={{ ["--d" as string]: 2 }}>{sub}</p>}
      </div>
      <svg className="absolute inset-x-0 -bottom-px h-8 w-full text-paper md:h-12" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
        <path fill="currentColor" d="M0 80V46c160-34 360-46 560-30s360 40 560 34c140-4 240-22 320-38v68z" />
      </svg>
    </section>
  );
}
