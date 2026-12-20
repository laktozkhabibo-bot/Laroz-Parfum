"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/site.config";
import { IconWhatsApp } from "./Icons";

export function waLink(text?: string) {
  return `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export function WhatsAppFab() {
  const path = usePathname();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 500);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  if (/\/(checkout|product|p)\//.test(path)) return null;
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener"
      aria-label="WhatsApp"
      className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] end-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_24px_-10px_rgba(60,45,30,.45)] transition-[opacity,transform] duration-300 active:scale-95 ${show ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
    >
      <IconWhatsApp size={28} />
    </a>
  );
}
