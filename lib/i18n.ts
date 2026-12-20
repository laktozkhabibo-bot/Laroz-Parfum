import ar from "@/messages/ar.json";
import tr from "@/messages/tr.json";
import en from "@/messages/en.json";
import type { Locale, Localized } from "./types";

export const locales: Locale[] = ["ar", "tr", "en"];
export const defaultLocale: Locale = "ar";
export const localeNames: Record<Locale, string> = { ar: "العربية", tr: "Türkçe", en: "English" };
export const localeShort: Record<Locale, string> = { ar: "ع", tr: "TR", en: "EN" };
export const ogLocale: Record<Locale, string> = { ar: "ar_TR", tr: "tr_TR", en: "en_US" };

export type Messages = typeof ar;
const all: Record<Locale, Messages> = { ar, tr: tr as Messages, en: en as Messages };

export function isLocale(x: string): x is Locale {
  return (locales as string[]).includes(x);
}
export function getMessages(locale: Locale): Messages {
  return all[locale] ?? all.ar;
}
export function dir(locale: Locale) {
  return locale === "ar" ? "rtl" : "ltr";
}

/** t(messages, "product.addToCart", { name: "x" }) */
export function translate(messages: Messages, key: string, vars?: Record<string, string | number>): string {
  const val = key.split(".").reduce<unknown>((o, k) => (o && typeof o === "object" ? (o as Record<string, unknown>)[k] : undefined), messages);
  let s = typeof val === "string" ? val : key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
  return s;
}

export function loc(l: Localized | null | undefined, locale: Locale): string {
  if (!l) return "";
  return l[locale] || l.tr || l.en || l.ar || "";
}

const numberLocale: Record<Locale, string> = { ar: "ar-u-nu-latn", tr: "tr-TR", en: "en-US" };
export function formatPrice(n: number, locale: Locale) {
  const s = new Intl.NumberFormat(numberLocale[locale], { maximumFractionDigits: 0 }).format(Math.round(n));
  return locale === "tr" ? `${s} ₺` : `₺${s}`;
}
