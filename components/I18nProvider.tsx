"use client";
import { createContext, useContext, useMemo } from "react";
import { translate, type Messages } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

const Ctx = createContext<{ locale: Locale; messages: Messages } | null>(null);

export function I18nProvider({ locale, messages, children }: { locale: Locale; messages: Messages; children: React.ReactNode }) {
  const v = useMemo(() => ({ locale, messages }), [locale, messages]);
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const c = useContext(Ctx);
  if (!c) throw new Error("I18nProvider missing");
  const t = (key: string, vars?: Record<string, string | number>) => translate(c.messages, key, vars);
  return { ...c, t };
}
