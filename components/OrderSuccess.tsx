"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { m } from "motion/react";
import { useI18n } from "./I18nProvider";
import { formatPrice } from "@/lib/i18n";

export function OrderSuccess() {
  const { locale, t } = useI18n();
  const [info, setInfo] = useState<{ id: string; total?: number; payment?: string } | null>(null);
  useEffect(() => {
    const no = new URLSearchParams(window.location.search).get("no") || "";
    let extra: { id?: string; total?: number; payment?: string } = {};
    try {
      extra = JSON.parse(sessionStorage.getItem("laroz:last-order") || "{}");
    } catch {}
    setInfo({ id: no || extra.id || "—", ...(extra.id === no ? extra : {}) });
  }, []);

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-5 py-20 text-center md:py-28">
      <m.div initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18 }} className="relative grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-gold-light to-gold-deep text-ink shadow-[0_20px_60px_-15px_var(--c-gold)]">
        <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <m.path d="m5 12.5 4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.25, duration: 0.45 }} />
        </svg>
        <span className="absolute inset-0 animate-ping rounded-full bg-gold/30 [animation-iteration-count:2]" />
      </m.div>
      <h1 className="enter font-display mt-8 text-4xl md:text-5xl" style={{ ["--d" as string]: 2 }}>
        {t("success.title")}
      </h1>
      <p className="enter mt-3 text-ivory/70" style={{ ["--d" as string]: 3 }}>
        {t("success.subtitle")}
      </p>
      <div className="enter mt-8 w-full rounded-3xl border border-gold/25 bg-ink-soft p-6" style={{ ["--d" as string]: 4 }}>
        <p className="text-xs tracking-[0.3em] text-muted">{t("success.number")}</p>
        <p className="gold-text mt-2 font-mono text-3xl font-semibold tracking-wider" dir="ltr">
          {info?.id ?? "…"}
        </p>
        {info?.total ? (
          <div className="mt-5 flex justify-between border-t border-ivory/10 pt-4 text-sm">
            <span className="text-ivory/70">{t("success.total")}</span>
            <span dir="ltr">{formatPrice(info.total, locale)}</span>
          </div>
        ) : null}
        {info?.payment ? (
          <div className="mt-2 flex justify-between text-sm">
            <span className="text-ivory/70">{t("success.payment")}</span>
            <span>{t(`checkout.${info.payment}`)}</span>
          </div>
        ) : null}
      </div>
      <Link href={`/${locale}/`} className="btn-gold mt-8 rounded-full px-8 py-3.5 font-semibold">
        {t("success.back")}
      </Link>
    </div>
  );
}
