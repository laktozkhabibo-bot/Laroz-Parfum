"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import type { CategorySlug, FamilySlug, Product } from "@/lib/types";
import { CATEGORY_SLUGS, FAMILY_SLUGS, isOnSale, minPrice } from "@/lib/catalog";
import { formatPrice, loc } from "@/lib/i18n";
import { norm } from "@/lib/search";
import { useCatalog } from "@/lib/store";
import { useI18n } from "./I18nProvider";
import { ProductCard } from "./ProductCard";
import { IconClose, IconFilter, IconSearch } from "./Icons";

type Sort = "new" | "asc" | "desc";

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} aria-pressed={on} className={`rounded-full border px-3.5 py-2 text-sm transition-colors ${on ? "border-gold bg-gold text-ink" : "border-ivory/15 text-ivory/80 hover:border-gold/50"}`}>
      {children}
    </button>
  );
}

function toggle<T>(arr: T[], v: T) {
  return arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];
}

export function ShopView({ category, title }: { category?: CategorySlug; title: string }) {
  const { locale, t } = useI18n();
  const all = useCatalog();
  const base = useMemo(() => all.filter((p) => p.visible && (!category || p.categories.includes(category))), [all, category]);
  const bounds = useMemo(() => {
    const ps = base.map((p) => minPrice(p).price);
    const lo = ps.length ? Math.floor(Math.min(...ps) / 50) * 50 : 0;
    const hi = ps.length ? Math.ceil(Math.max(...ps) / 50) * 50 : 1000;
    return { lo, hi: Math.max(hi, lo + 50) };
  }, [base]);
  const allSizes = useMemo(() => [...new Set(base.flatMap((p) => p.variants.map((v) => v.size_ml)))].filter((s) => s > 0).sort((a, b) => a - b), [base]);

  const [q, setQ] = useState("");
  const [cats, setCats] = useState<CategorySlug[]>([]);
  const [fams, setFams] = useState<FamilySlug[]>([]);
  const [sizes, setSizes] = useState<number[]>([]);
  const [range, setRange] = useState<[number, number] | null>(null);
  const [sort, setSort] = useState<Sort>("new");
  const [sale, setSale] = useState(false);
  const [sheet, setSheet] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  // read ?sale=1&sort=new&focus=1&q= from the URL (static export → no server)
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    if (sp.get("sale")) setSale(true);
    const s = sp.get("sort");
    if (s === "new" || s === "asc" || s === "desc") setSort(s);
    if (sp.get("q")) setQ(sp.get("q")!);
    if (sp.get("focus")) setTimeout(() => searchRef.current?.focus(), 350);
  }, []);
  useEffect(() => {
    document.documentElement.style.overflow = sheet ? "hidden" : "";
  }, [sheet]);

  const [lo, hi] = range ?? [bounds.lo, bounds.hi];
  const nq = norm(q);
  const results = useMemo(() => {
    let r = base.filter((p) => {
      if (nq && !norm([p.name.ar, p.name.tr, p.name.en, p.brand ?? ""].join(" ")).includes(nq)) return false;
      if (cats.length && !cats.some((c) => p.categories.includes(c))) return false;
      if (fams.length && (!p.family || !fams.includes(p.family))) return false;
      if (sizes.length && !p.variants.some((v) => sizes.includes(v.size_ml))) return false;
      if (sale && !isOnSale(p)) return false;
      const pr = minPrice(p).price;
      if (range && (pr < lo || pr > hi)) return false;
      return true;
    });
    const by = (p: Product) => minPrice(p).price;
    r = [...r].sort((a, b) => (sort === "asc" ? by(a) - by(b) : sort === "desc" ? by(b) - by(a) : b.created_at.localeCompare(a.created_at)));
    return r;
  }, [base, nq, cats, fams, sizes, sale, range, lo, hi, sort]);

  const activeCount = cats.length + fams.length + sizes.length + (range ? 1 : 0) + (sale ? 1 : 0);
  const clear = () => {
    setCats([]);
    setFams([]);
    setSizes([]);
    setRange(null);
    setSale(false);
  };
  const hasFamilies = base.some((p) => p.family);

  const filters = (
    <div className="space-y-7">
      {!category && (
        <div>
          <p className="mb-3 text-xs tracking-[0.25em] text-gold">{t("shop.category")}</p>
          <div className="flex flex-wrap gap-2">
            {CATEGORY_SLUGS.map((c) => (
              <Chip key={c} on={cats.includes(c)} onClick={() => setCats(toggle(cats, c))}>
                {t(`categories.${c}`)}
              </Chip>
            ))}
          </div>
        </div>
      )}
      {hasFamilies && (
        <div>
          <p className="mb-3 text-xs tracking-[0.25em] text-gold">{t("shop.family")}</p>
          <div className="flex flex-wrap gap-2">
            {FAMILY_SLUGS.map((f) => (
              <Chip key={f} on={fams.includes(f)} onClick={() => setFams(toggle(fams, f))}>
                {t(`families.${f}`)}
              </Chip>
            ))}
          </div>
        </div>
      )}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <p className="text-xs tracking-[0.25em] text-gold">{t("shop.price")}</p>
          <p className="text-sm text-ivory/80 tabular-nums" dir="ltr">
            {formatPrice(lo, locale)} – {formatPrice(hi, locale)}
          </p>
        </div>
        <div className="range2 relative h-8" dir="ltr">
          <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-ivory/10" />
          <div
            className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-gold"
            style={{ left: `${((lo - bounds.lo) / (bounds.hi - bounds.lo)) * 100}%`, right: `${100 - ((hi - bounds.lo) / (bounds.hi - bounds.lo)) * 100}%` }}
          />
          <input aria-label={t("shop.min")} type="range" min={bounds.lo} max={bounds.hi} step={10} value={lo} onChange={(e) => setRange([Math.min(+e.target.value, hi - 10), hi])} />
          <input aria-label={t("shop.max")} type="range" min={bounds.lo} max={bounds.hi} step={10} value={hi} onChange={(e) => setRange([lo, Math.max(+e.target.value, lo + 10)])} />
        </div>
      </div>
      {allSizes.length > 1 && (
        <div>
          <p className="mb-3 text-xs tracking-[0.25em] text-gold">{t("shop.size")}</p>
          <div className="flex flex-wrap gap-2">
            {allSizes.map((s) => (
              <Chip key={s} on={sizes.includes(s)} onClick={() => setSizes(toggle(sizes, s))}>
                <span dir="ltr">{s} ml</span>
              </Chip>
            ))}
          </div>
        </div>
      )}
      <div>
        <Chip on={sale} onClick={() => setSale(!sale)}>
          ✦ {t("nav.offers")}
        </Chip>
      </div>
      <div className="md:hidden">
        <p className="mb-3 text-xs tracking-[0.25em] text-gold">{t("shop.sort")}</p>
        <div className="flex flex-wrap gap-2">
          {(["new", "asc", "desc"] as const).map((s) => (
            <Chip key={s} on={sort === s} onClick={() => setSort(s)}>
              {t(`shop.${{ new: "newest", asc: "priceAsc", desc: "priceDesc" }[s]}`)}
            </Chip>
          ))}
        </div>
      </div>
      {activeCount > 0 && (
        <button onClick={clear} className="text-sm text-gold underline underline-offset-4">
          {t("shop.clear")}
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-5 pt-6 md:px-8 md:pt-10">
      <div className="mb-6 md:mb-10">
        <span className="mb-3 block h-px w-10 bg-gold" />
        <h1 className="font-display text-4xl md:text-6xl">{title}</h1>
        <p className="mt-2 text-sm text-muted" aria-live="polite">
          {t("shop.results", { count: results.length })}
        </p>
      </div>

      {/* search + sort bar */}
      <div className="sticky top-16 z-20 -mx-5 mb-6 flex gap-2 bg-ink/85 px-5 py-3 backdrop-blur-xl md:static md:mx-0 md:bg-transparent md:px-0 md:backdrop-blur-none">
        <label className="relative min-w-0 flex-1">
          <IconSearch size={18} className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-muted" />
          <input
            ref={searchRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("shop.search")}
            type="search"
            className="h-12 w-full rounded-full border border-ivory/15 bg-ink-soft ps-11 pe-4 text-ivory placeholder:text-muted focus:border-gold focus:outline-none"
          />
        </label>
        <button onClick={() => setSheet(true)} className="relative flex h-12 items-center gap-2 rounded-full border border-ivory/15 px-4 text-sm md:hidden">
          <IconFilter size={18} />
          {t("shop.filters")}
          {activeCount > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[11px] font-bold text-ink">{activeCount}</span>}
        </button>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as Sort)}
          aria-label={t("shop.sort")}
          className="hidden h-12 rounded-full border border-ivory/15 bg-ink-soft px-4 text-sm text-ivory focus:border-gold focus:outline-none md:block"
        >
          <option value="new">{t("shop.newest")}</option>
          <option value="asc">{t("shop.priceAsc")}</option>
          <option value="desc">{t("shop.priceDesc")}</option>
        </select>
      </div>

      <div className="grid gap-10 md:grid-cols-[260px_1fr]">
        <aside className="hidden md:block">
          <div className="sticky top-28">{filters}</div>
        </aside>
        <div>
          {results.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-ivory/15 py-20 text-center">
              <p className="font-display text-2xl">{t("shop.empty")}</p>
              <p className="mt-2 text-sm text-muted">{t("shop.emptySub")}</p>
              {activeCount + (q ? 1 : 0) > 0 && (
                <button
                  onClick={() => {
                    clear();
                    setQ("");
                  }}
                  className="btn-gold mt-6 rounded-full px-6 py-3 text-sm font-semibold"
                >
                  {t("shop.clear")}
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-3">
              <AnimatePresence mode="popLayout" initial={false}>
                {results.map((p, i) => (
                  <m.div key={p.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3, ease: [0.22, 0.7, 0.2, 1] }}>
                    <ProductCard product={p} index={i} priority={i < 4} />
                  </m.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      {/* mobile filter sheet */}
      <AnimatePresence>
        {sheet && (
          <m.div className="fixed inset-0 z-50 md:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/25" onClick={() => setSheet(false)} />
            <m.div
              className="absolute inset-x-0 bottom-0 max-h-[85dvh] overflow-y-auto rounded-t-[28px] bg-ink-soft px-5 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))]"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 40 }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.6 }}
              onDragEnd={(_, info) => info.offset.y > 120 && setSheet(false)}
            >
              <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-ivory/20" />
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-display text-2xl">{t("shop.filters")}</h2>
                <button onClick={() => setSheet(false)} className="grid h-10 w-10 place-items-center rounded-full bg-ivory/5" aria-label={t("common.close")}>
                  <IconClose size={18} />
                </button>
              </div>
              {filters}
              <button onClick={() => setSheet(false)} className="btn-gold sticky bottom-0 mt-8 h-13 w-full rounded-full py-3.5 font-semibold">
                {t("shop.apply")} ({results.length})
              </button>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function productNames(list: Product[], locale: "ar" | "tr" | "en") {
  return list.map((p) => loc(p.name, locale));
}
