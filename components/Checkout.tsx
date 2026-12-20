"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { m } from "motion/react";
import { useI18n } from "./I18nProvider";
import { cart, useCart, useMounted } from "@/lib/store";
import { addOrder, newOrderId } from "@/lib/orders";
import { PROVINCES, SANLIURFA_DISTRICTS } from "@/lib/provinces";
import { formatPrice, loc } from "@/lib/i18n";
import { sizeLabel, thumb } from "@/lib/catalog";
import { cartTotals } from "./CartDrawer";
import { IconCash, IconCheck } from "./Icons";

type Form = { name: string; phone: string; province: string; district: string; address: string; notes: string; payment: "cod" | "bank" };

export function Checkout() {
  const { locale, t } = useI18n();
  const router = useRouter();
  const mounted = useMounted();
  const items = useCart();
  const [f, setF] = useState<Form>({ name: "", phone: "", province: "Şanlıurfa", district: "", address: "", notes: "", payment: "cod" });
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [sending, setSending] = useState(false);
  const { subtotal, shipping, total } = cartTotals(items);
  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err: typeof errors = {};
    if (!f.name.trim()) err.name = t("checkout.required");
    const digits = f.phone.replace(/\D/g, "");
    if (!digits) err.phone = t("checkout.required");
    else if (digits.length < 10 || digits.length > 13) err.phone = t("checkout.phoneInvalid");
    if (!f.province) err.province = t("checkout.required");
    if (!f.district.trim()) err.district = t("checkout.required");
    if (!f.address.trim()) err.address = t("checkout.required");
    setErrors(err);
    if (Object.keys(err).length) {
      document.querySelector<HTMLElement>(`[name="${Object.keys(err)[0]}"]`)?.focus();
      return;
    }
    setSending(true);
    const id = newOrderId();
    // DEMO: the order is only stored in this browser (localStorage) — nothing is sent anywhere.
    addOrder({
      id,
      created_at: new Date().toISOString(),
      customer_name: f.name.trim(),
      phone: f.phone.trim(),
      province: f.province,
      district: f.district.trim(),
      address: f.address.trim(),
      notes: f.notes.trim(),
      payment: f.payment,
      items,
      subtotal,
      shipping,
      total,
      status: "new",
    });
    sessionStorage.setItem("laroz:last-order", JSON.stringify({ id, total, payment: f.payment }));
    cart.clear();
    router.push(`/${locale}/order-success/?no=${id}`);
  };

  if (!mounted) return <div className="mx-auto max-w-5xl px-5 py-10"><div className="skeleton h-96 rounded-3xl" /></div>;
  if (!items.length && !sending)
    return (
      <div className="mx-auto max-w-lg px-5 py-28 text-center">
        <p className="font-display text-3xl">{t("cart.empty")}</p>
        <p className="mt-2 text-muted">{t("cart.emptySub")}</p>
        <Link href={`/${locale}/shop/`} className="btn-gold mt-8 inline-block rounded-full px-8 py-3.5 font-semibold">
          {t("cart.continue")}
        </Link>
      </div>
    );

  const field = "h-13 w-full rounded-2xl border bg-ink-soft px-4 py-3.5 text-ivory placeholder:text-muted/70 focus:outline-none focus:border-gold transition-colors";
  const bc = (k: keyof Form) => (errors[k] ? "border-rose" : "border-ivory/15");
  const Err = ({ k }: { k: keyof Form }) => (errors[k] ? <p className="mt-1.5 text-xs text-rose">{errors[k]}</p> : null);

  return (
    <form onSubmit={submit} noValidate className="mx-auto grid max-w-6xl gap-8 px-5 pt-6 pb-10 md:grid-cols-[1fr_380px] md:px-8 md:pt-10">
      <div className="space-y-8">
        <h1 className="font-display text-4xl md:text-5xl">{t("checkout.title")}</h1>
        <fieldset className="space-y-4">
          <legend className="mb-4 text-xs tracking-[0.25em] text-gold">{t("checkout.contact")}</legend>
          <div>
            <label className="mb-1.5 block text-sm text-ivory/80">{t("checkout.name")}</label>
            <input name="name" value={f.name} onChange={set("name")} autoComplete="name" className={`${field} ${bc("name")}`} />
            <Err k="name" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm text-ivory/80">{t("checkout.phone")}</label>
            <input name="phone" value={f.phone} onChange={set("phone")} type="tel" inputMode="tel" autoComplete="tel" dir="ltr" placeholder={t("checkout.phoneHint")} className={`${field} ${bc("phone")} text-start`} />
            <Err k="phone" />
          </div>
        </fieldset>

        <fieldset className="space-y-4">
          <legend className="mb-4 text-xs tracking-[0.25em] text-gold">{t("checkout.delivery")}</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm text-ivory/80">{t("checkout.province")}</label>
              <select name="province" value={f.province} onChange={(e) => setF({ ...f, province: e.target.value, district: "" })} className={`${field} ${bc("province")}`}>
                <option value="">{t("checkout.choose")}</option>
                {PROVINCES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
              <Err k="province" />
            </div>
            <div>
              <label className="mb-1.5 block text-sm text-ivory/80">{t("checkout.district")}</label>
              <input name="district" list={f.province === "Şanlıurfa" ? "urfa-districts" : undefined} value={f.district} onChange={set("district")} className={`${field} ${bc("district")}`} />
              <datalist id="urfa-districts">
                {SANLIURFA_DISTRICTS.map((d) => (
                  <option key={d} value={d} />
                ))}
              </datalist>
              <Err k="district" />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-sm text-ivory/80">{t("checkout.address")}</label>
            <textarea name="address" value={f.address} onChange={set("address")} rows={3} autoComplete="street-address" className={`${field} ${bc("address")} h-auto`} />
            <Err k="address" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm text-ivory/80">{t("checkout.notes")}</label>
            <textarea name="notes" value={f.notes} onChange={set("notes")} rows={2} className={`${field} border-ivory/15 h-auto`} />
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-4 text-xs tracking-[0.25em] text-gold">{t("checkout.payment")}</legend>
          <div className="grid gap-3">
            {(["cod", "bank"] as const).map((pm) => (
              <label key={pm} className={`relative flex cursor-pointer items-start gap-4 rounded-2xl border p-4 transition-colors ${f.payment === pm ? "border-gold bg-gold/[.06]" : "border-ivory/15"}`}>
                <input type="radio" name="payment" value={pm} checked={f.payment === pm} onChange={() => setF({ ...f, payment: pm })} className="sr-only" />
                <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 ${f.payment === pm ? "border-gold bg-gold text-ink" : "border-ivory/30"}`}>
                  {f.payment === pm && <IconCheck size={14} />}
                </span>
                <span>
                  <span className="flex items-center gap-2 font-semibold">
                    {pm === "cod" && <IconCash size={18} className="text-gold" />}
                    {t(`checkout.${pm}`)}
                  </span>
                  <span className="mt-0.5 block text-sm text-muted">{t(`checkout.${pm}Sub`)}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <aside className="md:pt-[76px]">
        <div className="sticky top-24 rounded-3xl border border-gold/20 bg-ink-soft p-5">
          <h2 className="font-display mb-4 text-2xl">{t("checkout.summary")}</h2>
          <ul className="space-y-3">
            {items.map((i) => (
              <li key={`${i.product_id}-${i.size_ml}`} className="flex items-center gap-3">
                <span className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={thumb(i.image)} alt="" width={56} height={56} className="h-14 w-14 rounded-xl bg-ivory-soft object-cover" />
                  <span className="absolute -end-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[11px] font-bold text-ink">{i.qty}</span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate">{loc(i.name, locale)}</span>
                  <span className="text-xs text-muted" dir="ltr">{sizeLabel(i.size_ml)}</span>
                </span>
                <span className="text-sm tabular-nums" dir="ltr">{formatPrice(i.unit_price * i.qty, locale)}</span>
              </li>
            ))}
          </ul>
          <div className="my-4 h-px bg-ivory/10" />
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between text-ivory/80">
              <dt>{t("cart.subtotal")}</dt>
              <dd dir="ltr">{formatPrice(subtotal, locale)}</dd>
            </div>
            <div className="flex justify-between text-ivory/80">
              <dt>{t("cart.shipping")}</dt>
              <dd dir="ltr">{shipping ? formatPrice(shipping, locale) : t("cart.free")}</dd>
            </div>
            <div className="flex justify-between pt-1 text-lg font-semibold">
              <dt>{t("cart.total")}</dt>
              <dd dir="ltr" className="text-gold-light">{formatPrice(total, locale)}</dd>
            </div>
          </dl>
          <m.button whileTap={{ scale: 0.97 }} type="submit" disabled={sending} className="btn-gold mt-5 h-14 w-full rounded-full text-base font-semibold disabled:opacity-60">
            {sending ? t("common.loading") : t("checkout.place")}
          </m.button>
          <p className="mt-3 text-center text-[11px] leading-5 text-muted">{t("checkout.demoNote")}</p>
        </div>
      </aside>
    </form>
  );
}
