"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useI18n } from "./I18nProvider";
import { IconArrowUp } from "./Icons";

export function BackToTop() {
  const { t } = useI18n();
  const [show, setShow] = useState(false);
  const path = usePathname();
  useEffect(() => {
    const on = () => setShow(window.scrollY > 900);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  if (/\/(checkout|product|p)\//.test(path)) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={t("home.toTop")}
      className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] start-5 z-30 hidden md:grid h-12 w-12 place-items-center rounded-full bg-night text-white shadow-[0_12px_28px_-12px_rgba(35,35,35,.7)] transition-[opacity,transform] duration-500 hover:-translate-y-1 ${show ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
    >
      <IconArrowUp size={20} />
    </button>
  );
}
