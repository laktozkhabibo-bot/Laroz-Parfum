"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { asset } from "@/lib/catalog";
import { useI18n } from "../I18nProvider";
import { Parallax } from "../HeroFx";
import { IconArrow, IconChevron, IconDrop, IconFlame, IconPin, IconSparkle, IconTruck, IconCash, IconWhatsApp } from "../Icons";

export type Scene = { key: string; label: string; href: string };
export type Showcase = { id: string; name: string; price: string; image: string; href: string };

const SCENE_MS = 7000;
const PRODUCT_MS = 3800;

/** Rotates through items while the tab is visible. */
function useTicker(length: number, ms: number) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (length < 2) return;
    let t: ReturnType<typeof setInterval> | undefined;
    const start = () => (t = setInterval(() => setI((x) => (x + 1) % length), ms));
    const stop = () => t && clearInterval(t);
    const vis = () => (document.hidden ? stop() : (stop(), start()));
    start();
    document.addEventListener("visibilitychange", vis);
    return () => (stop(), document.removeEventListener("visibilitychange", vis));
  }, [length, ms]);
  return [i, setI] as const;
}

export function HeroStage({ scenes, showcase, wa }: { scenes: Scene[]; showcase: Showcase[]; wa: string }) {
  const { t, locale } = useI18n();
  const [scene, setScene] = useTicker(scenes.length, SCENE_MS);
  const [prod] = useTicker(showcase.length, PRODUCT_MS);
  // load the other background photos only after the first paint has settled
  const [more, setMore] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setMore(true), 1500);
    return () => clearTimeout(id);
  }, []);
  const cur = showcase[prod];
  const title = t("hero.title").split("\n");

  return (
    <section className="on-dark relative isolate overflow-hidden bg-night text-white">
      {/* background photos (the shop's own category images) */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        {scenes.map((s, i) =>
          i === 0 || more ? (
            <div key={s.key} className="scene" data-on={i === scene ? "" : undefined}>
              <picture>
                <source media="(max-width: 767px)" srcSet={asset(`/scenes/${s.key}-m.webp`)} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(`/scenes/${s.key}.webp`)} alt="" fetchPriority={i === 0 ? "high" : "low"} />
              </picture>
            </div>
          ) : null,
        )}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(35,35,35,.86)_0%,rgba(35,35,35,.78)_45%,rgba(35,35,35,.94)_100%)]" />
        <div className="lines absolute inset-0" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pt-10 pb-40 md:min-h-[calc(100svh-6.5rem)] md:grid-cols-[1.08fr_1fr] md:gap-8 md:px-8 md:pt-6 md:pb-32">
        {/* text */}
        <div>
          <p className="eyebrow enter" style={{ ["--d" as string]: 0 }}>
            {t("hero.eyebrow")}
          </p>
          <h1 className="font-display enter mt-5 text-[2.55rem] leading-[1.2] md:text-[3.7rem] md:leading-[1.15]" style={{ ["--d" as string]: 1 }}>
            <span className="block">{title[0]}</span>
            {title[1] && <span className="block text-gold">{title[1]}</span>}
          </h1>
          <p className="enter mt-5 max-w-lg text-[15px] leading-8 text-white/70 md:text-[17px]" style={{ ["--d" as string]: 2 }}>
            {t("hero.subtitle")}
          </p>
          <div className="enter mt-8 flex flex-wrap items-center gap-3" style={{ ["--d" as string]: 3 }}>
            <Link href={`/${locale}/shop/`} className="btn-gold flex items-center gap-2 rounded-full px-7 py-3.5 text-[15px]">
              {t("hero.cta")}
              <IconArrow size={18} className="rtl:rotate-180" />
            </Link>
            <a href={wa} target="_blank" rel="noopener" className="btn-ghost flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px]">
              <IconWhatsApp size={18} className="text-[#25D366]" /> {t("hero.secondary")}
            </a>
          </div>
          <div className="enter mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] text-white/65" style={{ ["--d" as string]: 4 }}>
            <span className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white/8 text-gold ring-1 ring-white/10">
                <IconTruck size={16} />
              </span>
              {t("features.shipping")}
            </span>
            <span className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white/8 text-gold ring-1 ring-white/10">
                <IconCash size={16} />
              </span>
              {t("features.cod")}
            </span>
          </div>
        </div>

        {/* orbit showcase */}
        <div className="enter-fade" style={{ ["--d" as string]: 2 }}>
          <Parallax>
            <div className="relative mx-auto aspect-square w-[min(82vw,460px)]">
              <div className="orbit" />
              <div className="orbit orbit-dashed" style={{ inset: "7%" }}>
                <span className="orbit-dot" />
              </div>
              <div className="orbit border-white/8" style={{ inset: "16%" }} />
              {/* product disc */}
              <Link
                href={cur?.href ?? `/${locale}/shop/`}
                className="absolute overflow-hidden rounded-full bg-well shadow-[0_30px_80px_-30px_rgba(0,0,0,.7)] ring-[10px] ring-white/6"
                style={{ inset: "22%" }}
                aria-label={cur?.name}
              >
                {showcase.map((p, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={p.id}
                    src={asset(p.image.replace(/\.webp$/, "-400.webp"))}
                    alt=""
                    loading={i < 2 ? "eager" : "lazy"}
                    className="absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1200ms] ease-[var(--ease-lux)]"
                    style={{ opacity: i === prod ? 1 : 0, transform: i === prod ? "scale(1)" : "scale(1.08)" }}
                  />
                ))}
              </Link>

              {/* floating chips */}
              <Link href={`/${locale}/category/oud/`} className="float absolute start-[2%] top-[14%] flex items-center gap-2 rounded-full bg-white py-1.5 ps-1.5 pe-3.5 text-[13px] font-semibold text-night shadow-[0_14px_30px_-14px_rgba(0,0,0,.6)]" style={{ ["--f" as string]: 0 }}>
                <span className="grid h-7 w-7 place-items-center rounded-full bg-gold-soft text-gold-ink">
                  <IconFlame size={15} />
                </span>
                {t("categories.oud")}
              </Link>
              <Link href={`/${locale}/category/musk/`} className="float absolute end-[0%] top-[30%] flex items-center gap-2 rounded-full bg-white py-1.5 ps-1.5 pe-3.5 text-[13px] font-semibold text-night shadow-[0_14px_30px_-14px_rgba(0,0,0,.6)]" style={{ ["--f" as string]: 1 }}>
                <span className="grid h-7 w-7 place-items-center rounded-full bg-gold-soft text-gold-ink">
                  <IconDrop size={15} />
                </span>
                {t("categories.musk")}
              </Link>
              <Link href={`/${locale}/category/oriental/`} className="float absolute start-[4%] bottom-[16%] flex items-center gap-2 rounded-full bg-white py-1.5 ps-1.5 pe-3.5 text-[13px] font-semibold text-night shadow-[0_14px_30px_-14px_rgba(0,0,0,.6)]" style={{ ["--f" as string]: 2 }}>
                <span className="grid h-7 w-7 place-items-center rounded-full bg-gold-soft text-gold-ink">
                  <IconSparkle size={15} />
                </span>
                {t("categories.oriental")}
              </Link>
              {cur && (
                <div className="float absolute end-[2%] bottom-[6%] max-w-[58%] rounded-2xl bg-night-soft/95 px-4 py-2.5 shadow-[0_14px_30px_-14px_rgba(0,0,0,.7)] ring-1 ring-white/10 backdrop-blur" style={{ ["--f" as string]: 1.5 }}>
                  <p key={cur.id + "n"} dir="auto" className="enter truncate text-[13px] font-semibold text-white">
                    {cur.name}
                  </p>
                  <p key={cur.id + "p"} dir="ltr" className="enter text-start text-[13px] font-semibold text-gold" style={{ ["--d" as string]: 0.6 }}>
                    {cur.price}
                  </p>
                </div>
              )}
            </div>
          </Parallax>
        </div>
      </div>

      {/* bottom bar: scene dots · discover · scene caption */}
      <div className="absolute inset-x-0 bottom-16 z-10 mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 md:bottom-20 md:px-8">
        <div className="flex items-center gap-1.5" role="tablist" aria-label="slides">
          {scenes.map((s, i) => (
            <button
              key={s.key}
              role="tab"
              aria-selected={i === scene}
              aria-label={s.label}
              onClick={() => setScene(i)}
              className={`h-1.5 rounded-full transition-all duration-500 ${i === scene ? "w-8 bg-gold" : "w-1.5 bg-white/35 hover:bg-white/60"}`}
            />
          ))}
        </div>
        <a href="#categories" className="hidden flex-col items-center gap-1 text-[11px] text-white/60 hover:text-white md:flex">
          {t("home.discover")}
          <IconChevron size={16} className="float rotate-90" />
        </a>
        <Link href={scenes[scene]?.href ?? "#"} className="hidden items-center gap-2 rounded-full bg-white/8 px-3 py-1.5 text-[12px] md:flex text-white/80 ring-1 ring-white/10 backdrop-blur transition-colors hover:bg-white/15">
          <IconPin size={14} className="text-gold" />
          <span key={scene} className="enter">
            {scenes[scene]?.label}
          </span>
        </Link>
      </div>

      {/* wave into the page */}
      <svg className="absolute inset-x-0 -bottom-px h-12 w-full text-paper md:h-20" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
        <path fill="currentColor" d="M0 80V46c160-34 360-46 560-30s360 40 560 34c140-4 240-22 320-38v68z" />
      </svg>
    </section>
  );
}
