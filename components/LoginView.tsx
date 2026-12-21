"use client";
import { asset } from "@/lib/catalog";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { useI18n } from "./I18nProvider";
import { Logo } from "./Logo";
import { IconArrow, IconBag, IconShield, IconUser } from "./Icons";

/**
 * Demo sign-in / sign-up screen. Customer accounts are not part of this demo:
 * the form sends nothing and stores nothing — on submit it clears itself and says so.
 */
export function LoginView() {
  const { locale, t } = useI18n();
  const [tab, setTab] = useState<"login" | "register">("login");
  const [note, setNote] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    form.current?.reset();
    setNote(true);
  };
  const field = "mt-2 w-full rounded-2xl border border-fg/12 bg-paper px-4 py-3.5 text-[15px] outline-none transition-[border-color,box-shadow] placeholder:text-fg/35 focus:border-gold focus:shadow-[0_0_0_4px_rgba(201,152,50,.15)]";

  return (
    <section className="relative mx-auto max-w-5xl px-4 pt-10 md:px-8 md:pt-16">
      <div className="enter grid overflow-hidden rounded-[30px] bg-card shadow-[0_40px_90px_-50px_rgba(35,35,35,.5)] ring-1 ring-fg/[.06] md:grid-cols-[1fr_1.1fr]">
        {/* brand side */}
        <div className="on-dark relative isolate hidden flex-col justify-between overflow-hidden bg-night p-10 text-white md:flex">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/photos/amber.webp")}
            srcSet={`${asset("/photos/amber-800.webp")} 800w, ${asset("/photos/amber.webp")} 1600w`}
            sizes="480px"
            alt=""
            className="photo-settle absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(24,24,24,.55),rgba(24,24,24,.72)_45%,rgba(24,24,24,.94))]" />
          <Logo light />
          <div>
            <p className="eyebrow">Laroz Parfum</p>
            <h1 className="font-display mt-4 text-[2.1rem] leading-tight">{t("login.welcome")}</h1>
            <p className="mt-4 max-w-xs text-sm leading-7 text-white/65">{t("login.welcomeSub")}</p>
          </div>
          <ul className="space-y-3 text-sm text-white/75">
            <li className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-gold"><IconBag size={17} /></span>
              {t("login.guest")}
            </li>
            <li className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-gold"><IconShield size={17} /></span>
              {t("footer.demo")}
            </li>
          </ul>
        </div>

        {/* form side */}
        <div className="p-6 sm:p-10">
          <div className="mb-8 flex items-center gap-3 md:hidden">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-night text-gold"><IconUser size={22} /></span>
            <div>
              <h1 className="font-display text-2xl">{t("login.welcome")}</h1>
              <p className="text-sm text-muted">{t("login.welcomeSub")}</p>
            </div>
          </div>

          <div role="tablist" className="relative grid grid-cols-2 rounded-full bg-paper p-1 ring-1 ring-fg/[.06]">
            {(["login", "register"] as const).map((k) => (
              <button
                key={k}
                role="tab"
                aria-selected={tab === k}
                onClick={() => {
                  setTab(k);
                  setNote(false);
                }}
                className={`relative rounded-full py-2.5 text-sm font-medium transition-colors ${tab === k ? "text-white" : "text-fg/65 hover:text-fg"}`}
              >
                {tab === k && <m.span layoutId="login-tab" className="absolute inset-0 rounded-full bg-night" transition={{ type: "spring", stiffness: 480, damping: 36 }} />}
                <span className="relative">{k === "login" ? t("login.title") : t("login.register")}</span>
              </button>
            ))}
          </div>

          <form ref={form} onSubmit={submit} autoComplete="off" className="mt-8 space-y-5">
            <AnimatePresence initial={false}>
              {tab === "register" && (
                <m.label key="name" className="block overflow-hidden text-sm font-medium" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                  {t("login.name")}
                  <input className={field} autoComplete="off" />
                </m.label>
              )}
            </AnimatePresence>
            <label className="block text-sm font-medium">
              {t("login.id")}
              <input className={field} dir="ltr" inputMode="email" autoComplete="off" required />
            </label>
            <label className="block text-sm font-medium">
              {t("login.password")}
              <input className={field} type="password" dir="ltr" autoComplete="off" required />
            </label>
            <button type="submit" className="btn-night flex w-full items-center justify-center gap-2 rounded-full py-4 text-[15px]">
              {tab === "login" ? t("login.submit") : t("login.submitRegister")}
              <IconArrow size={18} className="rtl:rotate-180" />
            </button>
            <AnimatePresence>
              {note && (
                <m.p role="status" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-2xl bg-gold-soft/70 px-4 py-3 text-sm leading-6 text-fg/85">
                  {t("login.demoNote")}
                </m.p>
              )}
            </AnimatePresence>
          </form>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-fg/10 pt-6 text-sm">
            <Link href={`/${locale}/shop/`} className="inline-flex items-center gap-2 font-medium text-gold-ink hover:text-fg">
              {t("login.guestCta")}
              <IconArrow size={16} className="rtl:rotate-180" />
            </Link>
            <Link href="/admin/" className="text-muted underline-offset-4 hover:text-fg hover:underline">
              {t("login.owner")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
