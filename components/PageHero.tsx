import Link from "next/link";
import { getMessages, translate } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { asset } from "@/lib/catalog";
import { IconChevron } from "./Icons";

/** Banner at the top of inner pages: title + breadcrumb over a darkened photo. `image` is a path under /public with a "-800" twin. */
export function PageHero({ locale, title, sub, image = "/photos/amber.webp" }: { locale: Locale; title: string; sub?: string; image?: string }) {
  const t = (k: string) => translate(getMessages(locale), k);
  return (
    <section className="on-dark relative isolate overflow-hidden bg-night text-white">
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(image)}
          srcSet={`${asset(image.replace(/\.webp$/, "-800.webp"))} 800w, ${asset(image)} 1600w`}
          sizes="100vw"
          alt=""
          fetchPriority="high"
          className="photo-settle h-full w-full object-cover object-[50%_45%]"
        />
        <div className="hero-shade absolute inset-0" />
      </div>
      <div className="mx-auto max-w-7xl px-5 pt-14 pb-24 md:px-8 md:pt-24 md:pb-32">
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
