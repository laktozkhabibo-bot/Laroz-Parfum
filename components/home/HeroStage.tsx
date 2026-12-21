"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { m, useScroll, useTransform } from "motion/react";
import { asset } from "@/lib/catalog";
import { useI18n } from "../I18nProvider";
import { IconArrow, IconChevron, IconPin, IconTruck, IconCash, IconWhatsApp } from "../Icons";

export type Scene = { key: string; label: string; href: string };

const SCENE_MS = 7000;

/** Rotates through the scenes while the tab is visible; a manual pick restarts the timer. */
function useScenes(length: number) {
  const [i, setI] = useState(0);
  const [run, setRun] = useState(0); // bumps on every change → restarts the progress bar
  useEffect(() => {
    if (length < 2) return;
    let t: ReturnType<typeof setTimeout> | undefined;
    const next = () => {
      t = setTimeout(() => {
        setI((x) => (x + 1) % length);
        setRun((r) => r + 1);
      }, SCENE_MS);
    };
    const vis = () => {
      clearTimeout(t);
      if (!document.hidden) next();
    };
    next();
    document.addEventListener("visibilitychange", vis);
    return () => {
      clearTimeout(t);
      document.removeEventListener("visibilitychange", vis);
    };
  }, [length, run]);
  const pick = (k: number) => {
    setI(k);
    setRun((r) => r + 1);
  };
  return [i, pick, run] as const;
}

export function HeroStage({ scenes, wa }: { scenes: Scene[]; wa: string }) {
  const { t, locale } = useI18n();
  const [scene, pick, run] = useScenes(scenes.length);
  // load the other background photos only after the first paint has settled
  const [more, setMore] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setMore(true), 1200);
    return () => clearTimeout(id);
  }, []);
  const title = t("hero.title").split("\n");

  // scroll: the photo drifts slower than the page, the text lifts and fades out
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const textO = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} className="on-dark relative isolate overflow-hidden bg-night text-white">
      {/* background photos (the shop's own category images) */}
      <m.div className="absolute inset-0 -z-10" style={{ y: bgY }} aria-hidden>
        {scenes.map((s, i) =>
          i === 0 || more ? (
            <div key={s.key} className="scene" data-on={i === scene ? "" : undefined}>
              <picture>
                <source media="(max-width: 767px)" srcSet={asset(`/scenes/${s.key}-m.webp`)} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(`/scenes/${s.key}.webp`)} alt="" decoding="async" fetchPriority={i === 0 ? "high" : "low"} />
              </picture>
            </div>
          ) : null,
        )}
      </m.div>
      <div className="hero-shade absolute inset-0 -z-10" aria-hidden />

      <m.div style={{ y: textY, opacity: textO }} className="mx-auto flex max-w-7xl items-center px-5 pt-14 pb-44 md:min-h-[calc(100svh-6.5rem)] md:px-8 md:pt-10 md:pb-36">
        <div className="max-w-2xl">
          <p className="eyebrow enter" style={{ ["--d" as string]: 0 }}>
            {t("hero.eyebrow")}
          </p>
          <h1 className="font-display mt-5 text-[2.7rem] leading-[1.2] md:text-[4.4rem] md:leading-[1.12]">
            <span className="line-mask" style={{ ["--d" as string]: 1 }}>
              <span>{title[0]}</span>
            </span>
            {title[1] && (
              <span className="line-mask" style={{ ["--d" as string]: 2 }}>
                <span className="text-gold">{title[1]}</span>
              </span>
            )}
          </h1>
          <p className="enter mt-6 max-w-xl text-[15px] leading-8 text-white/75 md:text-[18px]" style={{ ["--d" as string]: 3 }}>
            {t("hero.subtitle")}
          </p>
          <div className="enter mt-9 flex flex-wrap items-center gap-3" style={{ ["--d" as string]: 4 }}>
            <Link href={`/${locale}/shop/`} className="btn-gold flex h-[52px] items-center gap-2 rounded-full px-7 text-[15px]">
              {t("hero.cta")}
              <IconArrow size={18} className="rtl:rotate-180" />
            </Link>
            <a href={wa} target="_blank" rel="noopener" className="btn-ghost flex h-[52px] items-center gap-2 rounded-full px-6 text-[15px]">
              <IconWhatsApp size={18} className="text-[#25D366]" /> {t("hero.secondary")}
            </a>
          </div>
          <div className="enter mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-[13px] text-white/70" style={{ ["--d" as string]: 5 }}>
            <span className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-gold ring-1 ring-white/10">
                <IconTruck size={16} />
              </span>
              {t("features.shipping")}
            </span>
            <span className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-gold ring-1 ring-white/10">
                <IconCash size={16} />
              </span>
              {t("features.cod")}
            </span>
          </div>
        </div>
      </m.div>

      {/* bottom bar: scene progress · discover (centred) · scene caption — all the same height */}
      <div className="enter-fade absolute inset-x-0 bottom-16 z-10 md:bottom-20" style={{ ["--d" as string]: 6 }}>
        <div className="relative mx-auto flex h-10 max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
          <div className="flex items-center gap-2" role="tablist" aria-label="slides">
            {scenes.map((s, i) => (
              <button key={s.key} role="tab" aria-selected={i === scene} aria-label={s.label} onClick={() => pick(i)} className="group grid h-10 place-items-center">
                <span
                  className={`relative block h-[3px] overflow-hidden rounded-full bg-white/25 transition-[width,background-color] duration-700 ease-[var(--ease-out)] group-hover:bg-white/45 ${i === scene ? "w-12" : "w-5"}`}
                >
                  {i === scene && <span key={run} data-run className="scene-bar absolute inset-0 rounded-full bg-gold" style={{ ["--dur" as string]: `${SCENE_MS}ms` }} />}
                </span>
              </button>
            ))}
          </div>

          <a
            href="#categories"
            className="absolute left-1/2 hidden h-10 -translate-x-1/2 items-center gap-2.5 rounded-full bg-white/10 ps-4 pe-1.5 text-[13px] font-medium text-white/85 ring-1 ring-white/15 transition-[background-color,color] duration-500 hover:bg-white/20 hover:text-white md:flex"
          >
            {t("home.discover")}
            <span className="grid h-7 w-7 place-items-center rounded-full bg-gold text-night">
              <IconChevron size={15} className="bob rotate-90" />
            </span>
          </a>

          <Link
            href={scenes[scene]?.href ?? "#"}
            className="hidden h-10 items-center gap-2 rounded-full bg-white/10 px-4 text-[13px] text-white/85 ring-1 ring-white/15 transition-colors duration-500 hover:bg-white/20 md:flex"
          >
            <IconPin size={15} className="text-gold" />
            <span key={scene} className="enter" style={{ ["--d" as string]: -1 }}>
              {scenes[scene]?.label}
            </span>
          </Link>
        </div>
      </div>

      {/* wave into the page */}
      <svg className="absolute inset-x-0 -bottom-px h-12 w-full text-paper md:h-20" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
        <path fill="currentColor" d="M0 80V46c160-34 360-46 560-30s360 40 560 34c140-4 240-22 320-38v68z" />
      </svg>
    </section>
  );
}
