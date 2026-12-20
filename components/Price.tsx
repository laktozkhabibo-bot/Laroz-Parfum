"use client";
import { AnimatePresence, m } from "motion/react";
import { formatPrice } from "@/lib/i18n";
import { useI18n } from "./I18nProvider";

export function Price({ price, compare, size = "md", animate = false }: { price: number; compare?: number | null; size?: "sm" | "md" | "lg"; animate?: boolean }) {
  const { locale } = useI18n();
  const cls = { sm: "text-[15px]", md: "text-lg", lg: "text-3xl md:text-4xl" }[size];
  const main = <span className={`font-semibold text-gold-light tabular-nums ${cls}`}>{formatPrice(price, locale)}</span>;
  return (
    <span className="inline-flex items-baseline gap-2" dir="ltr">
      {animate ? (
        <span className="relative inline-grid overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <m.span key={price} initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-100%", opacity: 0 }} transition={{ duration: 0.32, ease: [0.22, 0.7, 0.2, 1] }}>
              {main}
            </m.span>
          </AnimatePresence>
        </span>
      ) : (
        main
      )}
      {compare ? <s className={`text-muted tabular-nums ${size === "lg" ? "text-lg" : "text-sm"}`}>{formatPrice(compare, locale)}</s> : null}
    </span>
  );
}
