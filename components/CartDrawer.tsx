"use client";
import Link from "next/link";
import { useEffect } from "react";
import { AnimatePresence, m } from "motion/react";
import { useI18n } from "./I18nProvider";
import { cart, drawer, useCart, useDrawer } from "@/lib/store";
import { loc, formatPrice } from "@/lib/i18n";
import { asset, sizeLabel, thumb } from "@/lib/catalog";
import { site } from "@/site.config";
import { IconBag, IconClose, IconMinus, IconPlus, IconTrash } from "./Icons";
import { Price } from "./Price";

export function cartTotals(items: { unit_price: number; qty: number }[]) {
  const subtotal = items.reduce((s, i) => s + i.unit_price * i.qty, 0);
  const shipping = subtotal === 0 || subtotal >= site.freeShippingThreshold ? 0 : site.shippingFee;
  return { subtotal, shipping, total: subtotal + shipping };
}

export function CartDrawer() {
  const open = useDrawer();
  const items = useCart();
  const { locale, t } = useI18n();
  const { subtotal, shipping, total } = cartTotals(items);
  const left = Math.max(0, site.freeShippingThreshold - subtotal);
  const progress = Math.min(1, subtotal / site.freeShippingThreshold);
  const rtl = locale === "ar";

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && drawer.close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <m.div className="fixed inset-0 z-[60]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" onClick={() => drawer.close()} />
          <m.aside
            role="dialog"
            aria-label={t("cart.title")}
            className="absolute inset-y-0 end-0 flex w-full max-w-md flex-col bg-ink-soft shadow-2xl"
            initial={{ x: rtl ? "-100%" : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: rtl ? "-100%" : "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 40 }}
          >
            <div className="flex items-center justify-between border-b border-ivory/10 px-5 py-4">
              <h2 className="font-display text-2xl">{t("cart.title")}</h2>
              <button onClick={() => drawer.close()} className="grid h-11 w-11 place-items-center rounded-full hover:bg-ivory/5" aria-label={t("common.close")}>
                <IconClose />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
                <div className="grid h-20 w-20 place-items-center rounded-full bg-ivory/5 text-gold">
                  <IconBag size={34} />
                </div>
                <p className="font-display text-2xl">{t("cart.empty")}</p>
                <p className="text-sm text-muted">{t("cart.emptySub")}</p>
                <Link href={`/${locale}/shop/`} onClick={() => drawer.close()} className="btn-gold mt-2 rounded-full px-7 py-3 text-sm font-semibold">
                  {t("cart.continue")}
                </Link>
              </div>
            ) : (
              <>
                <div className="border-b border-ivory/10 px-5 py-3">
                  <p className="text-xs text-ivory/80">{left > 0 ? t("cart.freeLeft", { amount: formatPrice(left, locale) }) : t("cart.freeReached")}</p>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-ivory/10">
                    <div className="h-full origin-[left] rounded-full bg-gradient-to-r from-gold-deep to-gold-light transition-transform duration-500 rtl:origin-[right]" style={{ transform: `scaleX(${progress})` }} />
                  </div>
                </div>
                <ul className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
                  <AnimatePresence initial={false}>
                    {items.map((i) => (
                      <m.li
                        key={`${i.product_id}-${i.size_ml}`}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: rtl ? -40 : 40 }}
                        transition={{ duration: 0.25 }}
                        className="flex gap-3 rounded-2xl bg-ink/50 p-2.5"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={thumb(i.image) || asset(i.image)} alt="" width={80} height={80} className="h-20 w-20 rounded-xl bg-ivory-soft object-cover" />
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="font-display truncate text-lg leading-tight">{loc(i.name, locale)}</p>
                              <p className="text-xs text-muted" dir="ltr">{sizeLabel(i.size_ml)}</p>
                            </div>
                            <button onClick={() => cart.remove(i.product_id, i.size_ml)} className="grid h-8 w-8 place-items-center rounded-full text-muted hover:text-rose" aria-label={t("cart.remove")}>
                              <IconTrash size={17} />
                            </button>
                          </div>
                          <div className="mt-auto flex items-center justify-between">
                            <div className="flex items-center rounded-full border border-ivory/15">
                              <button onClick={() => cart.setQty(i.product_id, i.size_ml, i.qty - 1)} className="grid h-8 w-8 place-items-center" aria-label="-">
                                <IconMinus size={15} />
                              </button>
                              <span className="w-6 text-center text-sm tabular-nums">{i.qty}</span>
                              <button onClick={() => cart.setQty(i.product_id, i.size_ml, i.qty + 1)} className="grid h-8 w-8 place-items-center" aria-label="+">
                                <IconPlus size={15} />
                              </button>
                            </div>
                            <Price price={i.unit_price * i.qty} size="sm" />
                          </div>
                        </div>
                      </m.li>
                    ))}
                  </AnimatePresence>
                </ul>
                <div className="space-y-2 border-t border-ivory/10 px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-sm">
                  <div className="flex justify-between text-ivory/80">
                    <span>{t("cart.subtotal")}</span>
                    <span dir="ltr">{formatPrice(subtotal, locale)}</span>
                  </div>
                  <div className="flex justify-between text-ivory/80">
                    <span>{t("cart.shipping")}</span>
                    <span dir="ltr">{shipping ? formatPrice(shipping, locale) : t("cart.free")}</span>
                  </div>
                  <div className="flex justify-between pt-1 text-base font-semibold">
                    <span>{t("cart.total")}</span>
                    <span dir="ltr" className="text-gold-light">{formatPrice(total, locale)}</span>
                  </div>
                  <Link href={`/${locale}/checkout/`} onClick={() => drawer.close()} className="btn-gold mt-3 flex h-13 items-center justify-center rounded-full py-3.5 text-base font-semibold">
                    {t("cart.checkout")}
                  </Link>
                </div>
              </>
            )}
          </m.aside>
        </m.div>
      )}
    </AnimatePresence>
  );
}
