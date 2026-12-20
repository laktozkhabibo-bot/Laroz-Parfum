"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Product } from "@/lib/types";
import { getCatalog } from "@/lib/store";
import { loc } from "@/lib/i18n";
import { useI18n } from "./I18nProvider";
import { ProductDetail } from "./ProductDetail";

export function ClientProduct() {
  const { locale, t } = useI18n();
  const [state, setState] = useState<Product | null | undefined>(undefined);
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("id");
    const p = getCatalog().find((x) => x.id === id) ?? null;
    setState(p);
    if (p) document.title = loc(p.name, locale);
  }, [locale]);

  if (state === undefined)
    return (
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 md:px-8 md:pt-6">
        <div className="skeleton aspect-square md:rounded-[28px]" />
        <div className="space-y-4 px-5 md:px-0">
          <div className="skeleton h-5 w-24 rounded-full" />
          <div className="skeleton h-12 w-3/4 rounded-xl" />
          <div className="skeleton h-9 w-40 rounded-xl" />
          <div className="flex gap-2.5 pt-4">
            {[0, 1, 2].map((i) => (
              <div key={i} className="skeleton h-12 w-24 rounded-2xl" />
            ))}
          </div>
          <div className="skeleton mt-6 h-14 w-full rounded-full" />
        </div>
      </div>
    );
  if (!state)
    return (
      <div className="py-32 text-center">
        <p className="font-display text-3xl">{t("common.notFound")}</p>
        <Link href={`/${locale}/shop/`} className="btn-gold mt-6 inline-block rounded-full px-6 py-3 text-sm font-semibold">
          {t("nav.shop")}
        </Link>
      </div>
    );
  return <ProductDetail product={state} />;
}
