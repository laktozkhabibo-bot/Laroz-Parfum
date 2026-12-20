"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { useI18n } from "./I18nProvider";
import { Logo } from "./Logo";
import { IconBag, IconClose, IconMenu, IconSearch } from "./Icons";
import { useCart, drawer, useMounted } from "@/lib/store";
import { locales, localeNames, localeShort } from "@/lib/i18n";
import { CATEGORY_SLUGS } from "@/lib/catalog";
import type { Locale } from "@/lib/types";

export function useSwitchLocale() {
  const pathname = usePathname();
  const router = useRouter();
  return (l: Locale) => {
    const parts = pathname.split("/");
    parts[1] = l;
    try {
      localStorage.setItem("laroz:locale", l);
    } catch {}
    router.push(parts.join("/") + window.location.search);
  };
}

export function LangSwitch({ className = "" }: { className?: string }) {
  const { locale } = useI18n();
  const go = useSwitchLocale();
  return (
    <div className={`flex items-center rounded-full border border-ivory/15 p-0.5 text-xs ${className}`} role="group" aria-label="Language">
      {locales.map((l) => (
        <button
          key={l}
          onClick={() => go(l)}
          aria-pressed={l === locale}
          title={localeNames[l]}
          className={`relative min-w-9 rounded-full px-2.5 py-1.5 font-medium transition-colors ${l === locale ? "text-ink" : "text-ivory/70 hover:text-ivory"}`}
        >
          {l === locale && <m.span layoutId="lang-pill" className="absolute inset-0 rounded-full bg-gold" transition={{ type: "spring", stiffness: 500, damping: 35 }} />}
          <span className="relative">{localeShort[l]}</span>
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const { locale, t } = useI18n();
  const items = useCart();
  const mounted = useMounted();
  const count = mounted ? items.reduce((s, i) => s + i.qty, 0) : 0;
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = menu ? "hidden" : "";
  }, [menu]);

  const nav = [
    { href: `/${locale}/`, label: t("nav.home") },
    { href: `/${locale}/shop/`, label: t("nav.shop") },
    { href: `/${locale}/shop/?sale=1`, label: t("nav.offers") },
    { href: `/${locale}/#visit`, label: t("nav.visit") },
  ];

  return (
    <>
      <header className={`sticky top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${scrolled ? "bg-ink/80 shadow-[0_8px_24px_-20px_rgba(60,45,30,.5)] backdrop-blur-xl" : "bg-ink/0"}`}>
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 md:h-20 md:px-8">
          <button onClick={() => setMenu(true)} className="-ms-2 grid h-11 w-11 place-items-center rounded-full text-ivory md:hidden" aria-label={t("nav.menu")}>
            <IconMenu />
          </button>
          <Link href={`/${locale}/`} className="flex-1 md:flex-none" aria-label="Laroz Parfum">
            <span className="flex justify-center md:justify-start">
              <Logo />
            </span>
          </Link>
          <nav className="mx-auto hidden items-center gap-8 text-sm text-ivory/80 md:flex">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="relative py-2 transition-colors hover:text-gold">
                {n.label}
              </Link>
            ))}
          </nav>
          <LangSwitch className="hidden md:flex" />
          <button onClick={() => router.push(`/${locale}/shop/?focus=1`)} className="grid h-11 w-11 place-items-center rounded-full text-ivory hover:text-gold" aria-label={t("nav.search")}>
            <IconSearch />
          </button>
          <button data-cart-icon onClick={() => drawer.open()} className="relative -me-2 grid h-11 w-11 place-items-center rounded-full text-ivory hover:text-gold" aria-label={t("nav.cart")}>
            <IconBag />
            <span
              data-cart-count
              className={`absolute end-1 top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-gold px-1 text-[10px] font-bold text-ink transition-opacity ${count ? "opacity-100" : "opacity-0"}`}
            >
              {count}
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menu && (
          <m.div className="fixed inset-0 z-50 md:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/25 backdrop-blur-sm" onClick={() => setMenu(false)} />
            <m.aside
              className="absolute inset-y-0 start-0 flex w-[84%] max-w-sm flex-col bg-ink-soft p-6 shadow-2xl"
              initial={{ x: locale === "ar" ? "100%" : "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: locale === "ar" ? "100%" : "-100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 38 }}
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button onClick={() => setMenu(false)} className="grid h-11 w-11 place-items-center rounded-full" aria-label={t("common.close")}>
                  <IconClose />
                </button>
              </div>
              <nav className="mt-10 flex flex-col">
                {nav.map((n, i) => (
                  <m.div key={n.href} initial={{ opacity: 0, x: locale === "ar" ? 20 : -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + i * 0.05 }}>
                    <Link href={n.href} className="font-display block border-b border-ivory/10 py-4 text-2xl text-ivory">
                      {n.label}
                    </Link>
                  </m.div>
                ))}
              </nav>
              <div className="mt-8 flex flex-wrap gap-2">
                {CATEGORY_SLUGS.map((c) => (
                  <Link key={c} href={`/${locale}/category/${c}/`} className="rounded-full border border-ivory/15 px-4 py-2 text-sm text-ivory/80">
                    {t(`categories.${c}`)}
                  </Link>
                ))}
              </div>
              <div className="mt-auto">
                <p className="mb-3 text-xs tracking-widest text-muted">{t("nav.language")}</p>
                <LangSwitch className="w-fit" />
              </div>
            </m.aside>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
