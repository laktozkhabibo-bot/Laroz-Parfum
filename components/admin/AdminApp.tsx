"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, LazyMotion, domMax, m } from "motion/react";
import type { Order, OrderStatus, Product } from "@/lib/types";
import { getCatalog, resetCatalog, saveCatalog, useOrders, ordersStore, staticSlugs, catalogStore } from "@/lib/store";
import { getOrders, setOrderStatus } from "@/lib/orders";
import { formatPrice, getMessages, loc } from "@/lib/i18n";
import { asset, minPrice, productHref, thumb, BASE_PATH } from "@/lib/catalog";
import { norm } from "@/lib/search";
import { Logo } from "@/components/Logo";
import { adminDict, type AdminLang } from "./dict";
import { ProductForm, emptyProduct } from "./ProductForm";

// Demo only: the password is in the browser bundle (acceptable for a presentation build).
const PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "laroz2026";
const STATUSES: OrderStatus[] = ["new", "processing", "shipped", "delivered"];
const statusColor: Record<OrderStatus, string> = {
  new: "bg-sky-500/15 text-sky-300 ring-sky-400/30",
  processing: "bg-amber-500/15 text-amber-300 ring-amber-400/30",
  shipped: "bg-violet-500/15 text-violet-300 ring-violet-400/30",
  delivered: "bg-emerald-500/15 text-emerald-300 ring-emerald-400/30",
};

export function AdminApp() {
  const [lang, setLang] = useState<AdminLang>("ar");
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [pw, setPw] = useState("");
  const [pwErr, setPwErr] = useState(false);
  const d = adminDict(lang);

  useEffect(() => {
    setAuthed(sessionStorage.getItem("laroz:admin") === "1");
    const l = localStorage.getItem("laroz:admin-lang") as AdminLang | null;
    if (l) setLang(l);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem("laroz:admin-lang", lang);
  }, [lang]);

  const langSwitch = (
    <div className="flex rounded-full border border-ivory/15 p-0.5 text-xs">
      {(["ar", "tr", "en"] as const).map((l) => (
        <button key={l} onClick={() => setLang(l)} className={`rounded-full px-2.5 py-1.5 ${l === lang ? "bg-gold text-ink" : "text-ivory/70"}`}>
          {{ ar: "ع", tr: "TR", en: "EN" }[l]}
        </button>
      ))}
    </div>
  );

  if (authed === null) return <div className="min-h-dvh" />;
  if (!authed)
    return (
      <div className="grid min-h-dvh place-items-center bg-[radial-gradient(circle_at_50%_30%,color-mix(in_srgb,var(--c-gold)_14%,transparent),transparent_60%)] px-5">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (pw === PASSWORD) {
              sessionStorage.setItem("laroz:admin", "1");
              setAuthed(true);
            } else setPwErr(true);
          }}
          className="enter w-full max-w-sm rounded-3xl border border-gold/20 bg-ink-soft p-7 shadow-2xl"
        >
          <div className="mb-6 flex items-center justify-between">
            <Logo />
            {langSwitch}
          </div>
          <h1 className="font-display mb-5 text-3xl">{d.title}</h1>
          <label className="mb-1.5 block text-xs tracking-wider text-gold">{d.password}</label>
          <input
            type="password"
            value={pw}
            autoFocus
            onChange={(e) => {
              setPw(e.target.value);
              setPwErr(false);
            }}
            className={`w-full rounded-xl border bg-ink px-4 py-3.5 text-ivory focus:border-gold focus:outline-none ${pwErr ? "border-rose" : "border-ivory/15"}`}
            dir="ltr"
          />
          {pwErr && <p className="mt-2 text-sm text-rose">{d.wrong}</p>}
          <button className="btn-gold mt-5 h-12 w-full rounded-full font-semibold">{d.login}</button>
          <p className="mt-4 text-center text-xs text-muted">{d.localNote}</p>
        </form>
      </div>
    );

  return (
    <LazyMotion features={domMax}>
      <Dashboard lang={lang} langSwitch={langSwitch} onLogout={() => { sessionStorage.removeItem("laroz:admin"); setAuthed(false); }} />
    </LazyMotion>
  );
}

function Dashboard({ lang, langSwitch, onLogout }: { lang: AdminLang; langSwitch: React.ReactNode; onLogout: () => void }) {
  const d = adminDict(lang);
  const msgs = getMessages(lang);
  const [tab, setTab] = useState<"products" | "orders" | "discounts">("products");
  const [products, setProducts] = useState<Product[]>([]);
  const [editing, setEditing] = useState<{ p: Product; isNew: boolean } | null>(null);
  const [toast, setToast] = useState<{ text: string; href?: string } | null>(null);
  const [q, setQ] = useState("");
  const storedOrders = useOrders();
  const orders: Order[] = storedOrders ?? [];

  useEffect(() => {
    setProducts(getCatalog());
    getOrders(); // seeds demo orders the first time
    const un = catalogStore.subscribe(() => setProducts(getCatalog()));
    return un;
  }, []);
  useEffect(() => {
    document.documentElement.style.overflow = editing ? "hidden" : "";
  }, [editing]);

  const persist = (list: Product[], msg?: { text: string; href?: string }) => {
    try {
      saveCatalog(list);
      setProducts(list);
      if (msg) {
        setToast(msg);
        setTimeout(() => setToast(null), 4000);
      }
    } catch {
      setToast({ text: d.storageFull });
      setTimeout(() => setToast(null), 4000);
    }
  };

  const stats = useMemo(() => {
    const sales = orders.reduce((s, o) => s + o.total, 0);
    const count: Record<string, { n: number; name: Product["name"] }> = {};
    for (const o of orders) for (const i of o.items) count[i.product_id] = { n: (count[i.product_id]?.n ?? 0) + i.qty, name: i.name };
    const top = Object.values(count).sort((a, b) => b.n - a.n)[0];
    return { n: orders.length, sales, top, live: products.filter((p) => p.visible).length };
  }, [orders, products]);

  const filtered = products.filter((p) => !q || norm([p.name.ar, p.name.tr, p.name.en].join(" ")).includes(norm(q)));
  const storeHref = (p: Product) => `${BASE_PATH}${productHref(lang, p, staticSlugs)}`;

  return (
    <div className="min-h-dvh pb-24">
      <header className="sticky top-0 z-30 border-b border-ivory/10 bg-ink/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
          <Logo compact />
          <span className="hidden text-sm text-muted sm:inline">/ {d.title}</span>
          <div className="ms-auto flex items-center gap-2">
            {langSwitch}
            <Link href={`/${lang}/`} className="hidden rounded-full border border-ivory/15 px-3 py-1.5 text-xs sm:block">
              {d.viewStore}
            </Link>
            <button onClick={onLogout} className="rounded-full px-3 py-1.5 text-xs text-muted hover:text-ivory">
              {d.logout}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pt-6">
        {/* stats */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            { k: d.statOrders, v: String(stats.n) },
            { k: d.statSales, v: formatPrice(stats.sales, lang) },
            { k: d.statTop, v: stats.top ? loc(stats.top.name, lang) : "—", small: true },
            { k: d.statProducts, v: String(stats.live) },
          ].map((s, i) => (
            <div key={i} className="enter rounded-2xl border border-gold/15 bg-gradient-to-br from-ink-soft to-ink p-4" style={{ ["--d" as string]: i }}>
              <p className="text-xs text-muted">{s.k}</p>
              <p className={`mt-1.5 font-semibold text-gold-light ${s.small ? "truncate text-lg" : "text-2xl tabular-nums"}`} dir="auto">
                {s.v}
              </p>
            </div>
          ))}
        </div>

        {/* tabs */}
        <div className="mt-6 flex gap-1 rounded-full border border-ivory/10 bg-ink-soft p-1">
          {(["products", "orders", "discounts"] as const).map((k) => (
            <button key={k} onClick={() => setTab(k)} className={`relative flex-1 rounded-full py-2.5 text-sm ${tab === k ? "text-ink" : "text-ivory/70"}`}>
              {tab === k && <m.span layoutId="admin-tab" className="absolute inset-0 rounded-full bg-gold" transition={{ type: "spring", stiffness: 500, damping: 38 }} />}
              <span className="relative">{d[k]}</span>
            </button>
          ))}
        </div>

        {tab === "products" && (
          <section className="mt-5">
            <div className="flex gap-2">
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={d.search} className="h-12 min-w-0 flex-1 rounded-full border border-ivory/15 bg-ink-soft px-5 focus:border-gold focus:outline-none" />
              <button onClick={() => setEditing({ p: emptyProduct(), isNew: true })} className="btn-gold h-12 rounded-full px-5 text-sm font-semibold whitespace-nowrap">
                + {d.add}
              </button>
            </div>
            <ul className="mt-4 divide-y divide-ivory/5 overflow-hidden rounded-2xl border border-ivory/10 bg-ink-soft">
              {filtered.map((p) => {
                const { price } = minPrice(p);
                return (
                  <li key={p.id} className={`flex items-center gap-3 p-3 ${p.visible ? "" : "opacity-50"}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={thumb(p.images[0]) || asset(p.images[0])} alt="" className="h-14 w-14 shrink-0 rounded-xl bg-ivory-soft object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">{loc(p.name, lang)}</p>
                      <p className="truncate text-xs text-muted">
                        {p.categories.map((c) => msgs.categories[c]).join(" · ")} · <span dir="ltr">{p.variants.filter((v) => v.size_ml > 0).map((v) => `${v.size_ml}ml`).join("/")}</span>
                      </p>
                      <p className="text-sm text-gold-light" dir="ltr" style={{ textAlign: "start" }}>
                        {formatPrice(price, lang)}
                        {p.discount_percent ? <span className="ms-2 rounded-full bg-rose/20 px-1.5 text-[11px] text-rose">-{p.discount_percent}%</span> : null}
                      </p>
                    </div>
                    <button
                      onClick={() => persist(products.map((x) => (x.id === p.id ? { ...x, visible: !x.visible } : x)))}
                      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${p.visible ? "bg-gold" : "bg-ivory/15"}`}
                      aria-label={p.visible ? d.visible : d.hidden}
                      title={p.visible ? d.visible : d.hidden}
                    >
                      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-ivory shadow transition-all ${p.visible ? "start-[22px]" : "start-0.5"}`} />
                    </button>
                    <button onClick={() => setEditing({ p, isNew: false })} className="rounded-full border border-ivory/15 px-3 py-1.5 text-xs hover:border-gold">
                      {d.edit}
                    </button>
                    <button onClick={() => confirm(d.confirmDel) && persist(products.filter((x) => x.id !== p.id))} className="hidden px-1 text-xs text-muted hover:text-rose sm:block">
                      {d.del}
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {tab === "orders" && (
          <section className="mt-5 space-y-3">
            {orders.length === 0 && <p className="py-10 text-center text-muted">{d.noOrders}</p>}
            {orders.map((o) => (
              <details key={o.id} className="group overflow-hidden rounded-2xl border border-ivory/10 bg-ink-soft">
                <summary className="flex cursor-pointer list-none items-center gap-3 p-4">
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-2 font-mono text-sm text-gold-light" dir="ltr" style={{ justifyContent: "flex-end", flexDirection: lang === "ar" ? "row-reverse" : "row" }}>
                      {o.id}
                      {o.demo && <span className="rounded bg-ivory/10 px-1.5 font-sans text-[10px] text-muted">{d.demo}</span>}
                    </p>
                    <p className="truncate text-sm">{o.customer_name}</p>
                    <p className="text-xs text-muted">
                      {new Date(o.created_at).toLocaleString(lang === "ar" ? "ar-u-nu-latn" : lang, { dateStyle: "medium", timeStyle: "short" })} · {o.province}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="font-semibold tabular-nums" dir="ltr">{formatPrice(o.total, lang)}</span>
                    <select
                      value={o.status}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) => setOrderStatus(o.id, e.target.value as OrderStatus)}
                      className={`rounded-full px-3 py-1.5 text-xs ring-1 focus:outline-none ${statusColor[o.status]}`}
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s} className="bg-ink text-ivory">
                          {d[s]}
                        </option>
                      ))}
                    </select>
                  </div>
                </summary>
                <div className="space-y-3 border-t border-ivory/10 p-4 text-sm">
                  <ul className="space-y-2">
                    {o.items.map((i) => (
                      <li key={i.product_id + i.size_ml} className="flex items-center gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={thumb(i.image) || asset(i.image)} alt="" className="h-10 w-10 rounded-lg bg-ivory-soft object-cover" />
                        <span className="flex-1">
                          {loc(i.name, lang)} <span className="text-muted" dir="ltr">· {i.size_ml > 0 ? `${i.size_ml}ml ` : ""}× {i.qty}</span>
                        </span>
                        <span dir="ltr">{formatPrice(i.unit_price * i.qty, lang)}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-muted">
                    {d.address}: <span className="text-ivory/80">{[o.address, o.district, o.province].filter((x) => x && x !== "—").join(", ") || "—"}</span>
                  </p>
                  <p className="text-muted">
                    {d.payment}: <span className="text-ivory/80">{d[o.payment]}</span> · <span dir="ltr">{o.phone}</span>
                  </p>
                  {o.notes && <p className="text-muted">“{o.notes}”</p>}
                </div>
              </details>
            ))}
          </section>
        )}

        {tab === "discounts" && <Discounts products={products} lang={lang} onSave={(list) => persist(list, { text: d.saved })} />}

        <div className="mt-12 flex flex-col items-center gap-2 text-center">
          <p className="text-xs text-muted">{d.localNote}</p>
          <button
            onClick={() => {
              if (!confirm(d.resetConfirm)) return;
              resetCatalog();
              ordersStore.set(null);
              setProducts(getCatalog());
              getOrders();
            }}
            className="text-xs text-rose/80 underline underline-offset-4"
          >
            {d.reset}
          </button>
        </div>
      </main>

      {/* product editor (bottom sheet on mobile, centered panel on desktop) */}
      <AnimatePresence>
        {editing && (
          <m.div className="fixed inset-0 z-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/70" onClick={() => setEditing(null)} />
            <m.div
              className="absolute inset-x-0 bottom-0 max-h-[94dvh] overflow-y-auto rounded-t-[28px] bg-ink-soft px-5 pt-5 md:inset-x-auto md:start-1/2 md:top-1/2 md:bottom-auto md:w-[720px] md:max-h-[88dvh] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-[28px] md:rtl:translate-x-1/2"
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 36 }}
            >
              <h2 className="font-display mb-5 text-3xl">{editing.isNew ? d.add : `${d.edit}: ${loc(editing.p.name, lang)}`}</h2>
              <ProductForm
                key={editing.p.id}
                initial={editing.p}
                isNew={editing.isNew}
                d={d}
                lang={lang}
                onCancel={() => setEditing(null)}
                onSave={(p) => {
                  const exists = products.some((x) => x.id === p.id);
                  const list = exists ? products.map((x) => (x.id === p.id ? p : x)) : [p, ...products];
                  persist(list, { text: d.saved, href: storeHref(p) });
                  setEditing(null);
                }}
              />
            </m.div>
          </m.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <m.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[60] mx-auto flex max-w-md items-center justify-between gap-3 rounded-2xl border border-gold/30 bg-ink-soft px-5 py-4 shadow-2xl"
          >
            <span>{toast.text}</span>
            {toast.href && (
              <a href={toast.href} target="_blank" rel="noopener" className="text-sm text-gold underline underline-offset-4">
                {d.seeInStore} ↗
              </a>
            )}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Discounts({ products, lang, onSave }: { products: Product[]; lang: AdminLang; onSave: (list: Product[]) => void }) {
  const d = adminDict(lang);
  const [sel, setSel] = useState<string[]>([]);
  const [pct, setPct] = useState(15);
  const apply = (value: number | null) => {
    onSave(products.map((p) => (sel.includes(p.id) ? { ...p, discount_percent: value } : p)));
    setSel([]);
  };
  return (
    <section className="mt-5">
      <p className="mb-3 text-sm text-muted">{d.discountTitle}</p>
      <div className="sticky top-16 z-10 -mx-4 mb-3 flex flex-wrap items-center gap-2 bg-ink/90 px-4 py-3 backdrop-blur">
        {[10, 15, 20, 25, 30, 40].map((n) => (
          <button key={n} onClick={() => setPct(n)} className={`rounded-full border px-3 py-1.5 text-sm ${pct === n ? "border-gold bg-gold text-ink" : "border-ivory/15"}`} dir="ltr">
            {n}%
          </button>
        ))}
        <button disabled={!sel.length} onClick={() => apply(pct)} className="btn-gold ms-auto rounded-full px-4 py-2 text-sm font-semibold disabled:opacity-40">
          {d.apply} ({sel.length})
        </button>
        <button disabled={!sel.length} onClick={() => apply(null)} className="rounded-full px-3 py-2 text-xs text-muted disabled:opacity-40">
          {d.removeDiscount}
        </button>
      </div>
      <ul className="divide-y divide-ivory/5 overflow-hidden rounded-2xl border border-ivory/10 bg-ink-soft">
        <li className="flex items-center gap-3 px-3 py-2 text-xs text-muted">
          <input type="checkbox" checked={sel.length === products.length} onChange={(e) => setSel(e.target.checked ? products.map((p) => p.id) : [])} className="h-5 w-5 accent-[var(--c-gold)]" />
          {d.all}
        </li>
        {products.map((p) => {
          const { price, compare } = minPrice(p);
          return (
            <li key={p.id}>
              <label className="flex cursor-pointer items-center gap-3 p-3">
                <input type="checkbox" checked={sel.includes(p.id)} onChange={() => setSel(sel.includes(p.id) ? sel.filter((x) => x !== p.id) : [...sel, p.id])} className="h-5 w-5 accent-[var(--c-gold)]" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={thumb(p.images[0]) || asset(p.images[0])} alt="" className="h-11 w-11 rounded-lg bg-ivory-soft object-cover" />
                <span className="min-w-0 flex-1 truncate">{loc(p.name, lang)}</span>
                <span className="text-end text-sm" dir="ltr">
                  {compare ? <s className="me-1.5 text-xs text-muted">{formatPrice(compare, lang)}</s> : null}
                  <span className="text-gold-light">{formatPrice(price, lang)}</span>
                </span>
                {p.discount_percent ? <span className="rounded-full bg-rose/20 px-2 py-0.5 text-xs text-rose" dir="ltr">-{p.discount_percent}%</span> : <span className="w-12" />}
              </label>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
