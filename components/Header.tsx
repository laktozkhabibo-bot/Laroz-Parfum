"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { useI18n } from "./I18nProvider";
import { Logo } from "./Logo";
import { IconBag, IconClose, IconMenu, IconSearch, IconUser } from "./Icons";
import { useCart, drawer, useMounted } from "@/lib/store";
import { locales, localeNames, localeShort } from "@/lib/i18n";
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

export function LangSwitch({ className = "", light = false }: { className?: string; light?: boolean }) {
  const { locale } = useI18n();
  const go = useSwitchLocale();
  return (
    <div className={`flex items-center rounded-full border p-0.5 text-xs transition-colors duration-500 ${light ? "border-white/20" : "border-fg/15"} ${className}`} role="group" aria-label="Language">
      {locales.map((l) => (
        <button
          key={l}
          onClick={() => go(l)}
          aria-pressed={l === locale}
          title={localeNames[l]}
          className={`relative min-w-9 rounded-full px-2.5 py-1.5 font-medium transition-colors ${l === locale ? "text-night" : light ? "text-white/70 hover:text-white" : "text-fg/70 hover:text-fg"}`}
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
  const [sale, setSale] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setMenu(false), [pathname]);
  // ?sale=1 tells "offers" apart from "all products" (read on the client: the site is a static export)
  useEffect(() => {
    const read = () => setSale(new URLSearchParams(window.location.search).get("sale") === "1");
    read();
    window.addEventListener("popstate", read);
    const id = window.setInterval(read, 600);
    return () => {
      window.removeEventListener("popstate", read);
      window.clearInterval(id);
    };
  }, [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = menu ? "hidden" : "";
  }, [menu]);

  const home = pathname === `/${locale}` || pathname === `/${locale}/`;
  const dark = home && !scrolled && !menu;
  const inShop = pathname.includes("/shop");
  const nav = [
    { href: `/${locale}/`, label: t("nav.home"), active: home },
    { href: `/${locale}/shop/`, label: t("nav.shop"), active: inShop && !sale },
    { href: `/${locale}/categories/`, label: t("nav.categories"), active: pathname.includes("/categor") },
    { href: `/${locale}/shop/?sale=1`, label: t("nav.offers"), active: inShop && sale },
    { href: `/${locale}/about/`, label: t("nav.about"), active: pathname.includes("/about") },
  ];
  const loginHref = `/${locale}/login/`;
  const onLogin = pathname.includes("/login");

  return (
    <>
      <header className={`sticky top-0 z-40 transition-[background-color,box-shadow,color] duration-500 ${dark ? "on-dark bg-night text-white" : `bg-card/90 text-fg backdrop-blur-xl ${scrolled ? "shadow-[0_10px_30px_-22px_rgba(35,35,35,.45)]" : ""}`}`}>
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 md:h-20 md:px-8">
          <button onClick={() => setMenu(true)} className="-ms-2 grid h-11 w-11 place-items-center rounded-full md:hidden" aria-label={t("nav.menu")}>
            <IconMenu />
          </button>
          <Link href={`/${locale}/`} className="flex-1 md:flex-none" aria-label="Laroz Parfum">
            <span className="flex justify-center md:justify-start">
              <Logo light={dark} />
            </span>
          </Link>
          <nav className={`mx-auto hidden items-center gap-5 text-sm font-medium md:flex lg:gap-8 lg:text-[15px] ${dark ? "text-white/85" : "text-fg/80"}`}>
            {nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={n.active ? "page" : undefined} className={`group relative whitespace-nowrap py-2 transition-colors hover:text-gold ${n.active ? (dark ? "text-white" : "text-fg") : ""}`}>
                {n.label}
                <span className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-center rounded-full bg-gold transition-transform duration-500 ${n.active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
              </Link>
            ))}
          </nav>
          <LangSwitch className="hidden xl:flex" light={dark} />
          <button onClick={() => router.push(`/${locale}/shop/?focus=1`)} className="grid h-11 w-11 place-items-center rounded-full hover:text-gold" aria-label={t("nav.search")}>
            <IconSearch />
          </button>
          <Link
            href={loginHref}
            aria-label={t("nav.login")}
            className={`grid h-11 w-11 place-items-center rounded-full transition-colors lg:flex lg:w-auto lg:gap-2 lg:border lg:px-4 lg:text-sm lg:font-medium ${dark ? "lg:border-white/25 hover:text-gold lg:hover:border-gold" : "lg:border-fg/15 hover:text-gold lg:hover:border-gold"} ${onLogin ? "text-gold lg:border-gold" : ""}`}
          >
            <IconUser size={21} />
            <span className="hidden lg:inline">{t("nav.login")}</span>
          </Link>
          <button data-cart-icon onClick={() => drawer.open()} className="relative -me-2 grid h-11 w-11 place-items-center rounded-full hover:text-gold" aria-label={t("nav.cart")}>
            <IconBag />
            <span
              data-cart-count
              className={`absolute end-1 top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-gold px-1 text-[10px] font-bold text-night transition-opacity ${count ? "opacity-100" : "opacity-0"}`}
            >
              {count}
            </span>
          </button>
        </div>
        <span aria-hidden className="progress absolute inset-x-0 bottom-0 h-[2px] bg-gold" />
      </header>

      <AnimatePresence>
        {menu && (
          <m.div className="fixed inset-0 z-50 md:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/25 backdrop-blur-sm" onClick={() => setMenu(false)} />
            <m.aside
              className="absolute inset-y-0 start-0 flex w-[84%] max-w-sm flex-col overflow-y-auto bg-card p-6 shadow-2xl"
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
                    <Link href={n.href} onClick={() => setMenu(false)} className={`font-display flex items-center justify-between border-b border-fg/10 py-4 text-xl ${n.active ? "text-gold-ink" : "text-fg"}`}>
                      {n.label}
                      {n.active && <span className="h-1.5 w-1.5 rotate-45 bg-gold" />}
                    </Link>
                  </m.div>
                ))}
              </nav>
              <Link href={loginHref} onClick={() => setMenu(false)} className="btn-night mt-6 flex items-center justify-center gap-2 rounded-full py-3.5 text-[15px]">
                <IconUser size={19} />
                {t("nav.login")}
              </Link>
              <div className="mt-auto pt-8">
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
