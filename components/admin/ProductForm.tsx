"use client";
import { useEffect, useRef, useState } from "react";
import type { CategorySlug, FamilySlug, Product, Variant } from "@/lib/types";
import { CATEGORY_SLUGS, FAMILY_SLUGS, asset, thumb } from "@/lib/catalog";
import { getMessages } from "@/lib/i18n";
import type { AdminDict, AdminLang } from "./dict";
import { fileToSquareWebp } from "./image";

function slugify(s: string) {
  const tr: Record<string, string> = { ı: "i", ş: "s", ğ: "g", ü: "u", ö: "o", ç: "c", İ: "i" };
  const base = s
    .replace(/[ışğüöçİ]/g, (c) => tr[c])
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return base || `perfume-${Date.now().toString(36)}`;
}

export function emptyProduct(): Product {
  return {
    id: `n${Date.now().toString(36)}`,
    slug: "",
    name: { ar: "", tr: "", en: "" },
    description: null,
    brand: null,
    categories: [],
    family: null,
    images: [],
    variants: [
      { size_ml: 30, price: 0, compare_at_price: null },
      { size_ml: 50, price: 0, compare_at_price: null },
      { size_ml: 100, price: 0, compare_at_price: null },
    ],
    discount_percent: null,
    notes: null,
    longevity: null,
    sillage: null,
    occasions: [],
    is_bestseller: false,
    is_new: true,
    visible: true,
    created_at: new Date().toISOString(),
  };
}

const field = "w-full rounded-xl border border-ivory/15 bg-ink px-3.5 py-3 text-ivory placeholder:text-muted/60 focus:border-gold focus:outline-none";
const label = "mb-1.5 block text-xs tracking-wider text-gold";

export function ProductForm({ initial, isNew, d, lang, onSave, onCancel }: { initial: Product; isNew: boolean; d: AdminDict; lang: AdminLang; onSave: (p: Product) => void; onCancel: () => void }) {
  const [p, setP] = useState<Product>(initial);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [more, setMore] = useState(!isNew && !!(initial.description || initial.notes));
  const [secs, setSecs] = useState(0);
  const fileRef = useRef<HTMLInputElement>(null);
  const m = getMessages(lang);

  useEffect(() => {
    if (!isNew) return;
    const t = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [isNew]);

  const set = <K extends keyof Product>(k: K, v: Product[K]) => setP((x) => ({ ...x, [k]: v }));
  const setVariant = (i: number, patch: Partial<Variant>) => set("variants", p.variants.map((v, j) => (j === i ? { ...v, ...patch } : v)));
  const notesStr = (k: "top" | "heart" | "base") => (p.notes?.[k] ?? []).join("، ");
  const setNotes = (k: "top" | "heart" | "base", s: string) => {
    const arr = s.split(/[,،]\s*/).map((x) => x.trim()).filter(Boolean);
    const n = { top: p.notes?.top ?? [], heart: p.notes?.heart ?? [], base: p.notes?.base ?? [], [k]: arr };
    set("notes", n.top.length || n.heart.length || n.base.length ? n : null);
  };
  const desc = (l: AdminLang) => p.description?.[l] ?? "";
  const setDesc = (l: AdminLang, s: string) => {
    const dsc = { ar: p.description?.ar ?? "", tr: p.description?.tr ?? "", en: p.description?.en ?? "", [l]: s };
    set("description", dsc.ar || dsc.tr || dsc.en ? dsc : null);
  };

  const onFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy(true);
    const imgs: string[] = [];
    for (const f of Array.from(files).slice(0, 6)) imgs.push(await fileToSquareWebp(f));
    setP((x) => ({ ...x, images: [...x.images, ...imgs] }));
    setBusy(false);
  };

  const save = () => {
    const any = p.name.ar.trim() || p.name.tr.trim() || p.name.en.trim();
    const variants = p.variants.filter((v) => v.price > 0).map((v) => ({ ...v, size_ml: v.size_ml > 0 ? v.size_ml : 0 })).sort((a, b) => a.size_ml - b.size_ml);
    if (!any || !p.images.length || !variants.length) {
      setErr(d.required);
      return;
    }
    const name = { ar: p.name.ar.trim() || any, tr: p.name.tr.trim() || p.name.en.trim() || any, en: p.name.en.trim() || p.name.tr.trim() || any };
    const description = p.description ? { ar: p.description.ar || p.description.tr || p.description.en, tr: p.description.tr || p.description.en || p.description.ar, en: p.description.en || p.description.tr || p.description.ar } : null;
    onSave({
      ...p,
      name,
      description,
      variants: variants.map((v) => ({ ...v, compare_at_price: v.compare_at_price && v.compare_at_price > v.price ? v.compare_at_price : null })),
      slug: p.slug || slugify(name.en || name.tr),
      categories: p.categories.length ? p.categories : ["unisex"],
      discount_percent: p.discount_percent && p.discount_percent > 0 ? Math.min(90, p.discount_percent) : null,
    });
  };

  const chip = (on: boolean) => `rounded-full border px-3.5 py-2 text-sm transition-colors ${on ? "border-gold bg-gold text-ink" : "border-ivory/15 text-ivory/80"}`;

  return (
    <div className="space-y-6">
      {isNew && (
        <div className="flex items-center justify-between rounded-2xl border border-gold/25 bg-gold/[.06] px-4 py-2.5 text-sm">
          <span className="text-ivory/80">⏱ {d.timer}</span>
          <span className="font-mono text-lg text-gold-light tabular-nums" dir="ltr">
            {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, "0")}
          </span>
        </div>
      )}

      {/* names */}
      <div>
        <span className={label}>{d.name}</span>
        <div className="grid gap-2 sm:grid-cols-3">
          {(["ar", "tr", "en"] as const).map((l) => (
            <input key={l} dir={l === "ar" ? "rtl" : "ltr"} value={p.name[l]} onChange={(e) => set("name", { ...p.name, [l]: e.target.value })} placeholder={{ ar: "العربية", tr: "Türkçe", en: "English" }[l]} className={field} />
          ))}
        </div>
        <p className="mt-1.5 text-xs text-muted">{d.nameHint}</p>
      </div>

      {/* images */}
      <div>
        <span className={label}>{d.images}</span>
        <div className="flex flex-wrap gap-2.5">
          {p.images.map((src, i) => (
            <div key={i} className="group relative h-24 w-24 overflow-hidden rounded-xl bg-ivory-soft ring-1 ring-ivory/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={thumb(src) || asset(src)} alt="" className="h-full w-full object-cover" />
              {i === 0 ? (
                <span className="absolute inset-x-0 bottom-0 bg-gold py-0.5 text-center text-[10px] font-semibold text-ink">{d.mainImage}</span>
              ) : (
                <button onClick={() => set("images", [src, ...p.images.filter((_, j) => j !== i)])} className="absolute inset-x-0 bottom-0 bg-ink/80 py-0.5 text-center text-[10px] text-gold-light">
                  ★ {d.mainImage}
                </button>
              )}
              <button onClick={() => set("images", p.images.filter((_, j) => j !== i))} className="absolute end-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-ink/80 text-xs text-ivory" aria-label={d.del}>
                ✕
              </button>
            </div>
          ))}
          <button onClick={() => fileRef.current?.click()} disabled={busy} className="grid h-24 w-24 place-items-center rounded-xl border-2 border-dashed border-gold/40 text-center text-xs text-gold hover:bg-gold/5">
            {busy ? "…" : <span><span className="block text-2xl leading-none">+</span>{d.addImages}</span>}
          </button>
          <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => { onFiles(e.target.files); e.target.value = ""; }} />
        </div>
      </div>

      {/* sizes & prices */}
      <div>
        <span className={label}>{d.sizes}</span>
        <div className="space-y-2">
          <div className="grid grid-cols-[1fr_1fr_1fr_36px] gap-2 text-[11px] text-muted">
            <span>{d.ml}</span>
            <span>{d.price}</span>
            <span>{d.oldPrice}</span>
            <span />
          </div>
          {p.variants.map((v, i) => (
            <div key={i} className="grid grid-cols-[1fr_1fr_1fr_36px] gap-2">
              <input type="number" inputMode="numeric" value={v.size_ml || ""} onChange={(e) => setVariant(i, { size_ml: +e.target.value })} className={field} dir="ltr" />
              <input type="number" inputMode="numeric" value={v.price || ""} onChange={(e) => setVariant(i, { price: +e.target.value })} placeholder="0" className={`${field} border-gold/40`} dir="ltr" />
              <input type="number" inputMode="numeric" value={v.compare_at_price || ""} onChange={(e) => setVariant(i, { compare_at_price: +e.target.value || null })} placeholder="—" className={field} dir="ltr" />
              <button onClick={() => set("variants", p.variants.filter((_, j) => j !== i))} className="rounded-xl text-muted hover:text-rose" aria-label={d.del}>
                ✕
              </button>
            </div>
          ))}
          <button onClick={() => set("variants", [...p.variants, { size_ml: 0, price: 0, compare_at_price: null }])} className="text-sm text-gold">
            + {d.addSize}
          </button>
        </div>
      </div>

      {/* category & family */}
      <div>
        <span className={label}>{d.category}</span>
        <div className="flex flex-wrap gap-2">
          {CATEGORY_SLUGS.map((c) => (
            <button key={c} onClick={() => set("categories", p.categories.includes(c) ? p.categories.filter((x) => x !== c) : [...p.categories, c as CategorySlug])} className={chip(p.categories.includes(c))}>
              {m.categories[c]}
            </button>
          ))}
        </div>
      </div>
      <div>
        <span className={label}>{d.family}</span>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => set("family", null)} className={chip(!p.family)}>
            {d.none}
          </button>
          {FAMILY_SLUGS.map((f) => (
            <button key={f} onClick={() => set("family", f as FamilySlug)} className={chip(p.family === f)}>
              {m.families[f]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-4">
        <label className="block">
          <span className={label}>{d.discount}</span>
          <input type="number" inputMode="numeric" min={0} max={90} value={p.discount_percent ?? ""} onChange={(e) => set("discount_percent", +e.target.value || null)} placeholder="0" className={field} dir="ltr" />
        </label>
        {([
          ["is_bestseller", d.bestseller],
          ["is_new", d.isNew],
          ["visible", d.show],
        ] as const).map(([k, l]) => (
          <label key={k} className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-ivory/15 px-3.5 py-3 sm:mt-[22px]">
            <span className="text-sm">{l}</span>
            <input type="checkbox" checked={p[k]} onChange={(e) => set(k, e.target.checked)} className="h-5 w-5 accent-[var(--c-gold)]" />
          </label>
        ))}
      </div>

      {/* optional details */}
      <div className="rounded-2xl border border-ivory/10">
        <button onClick={() => setMore(!more)} className="flex w-full items-center justify-between px-4 py-3.5 text-sm text-ivory/80">
          {d.more}
          <span className={`transition-transform ${more ? "rotate-180" : ""}`}>⌄</span>
        </button>
        {more && (
          <div className="space-y-5 border-t border-ivory/10 p-4">
            <div>
              <span className={label}>{d.description}</span>
              <div className="grid gap-2">
                {(["ar", "tr", "en"] as const).map((l) => (
                  <textarea key={l} dir={l === "ar" ? "rtl" : "ltr"} rows={2} value={desc(l)} onChange={(e) => setDesc(l, e.target.value)} placeholder={{ ar: "العربية", tr: "Türkçe", en: "English" }[l]} className={field} />
                ))}
              </div>
            </div>
            <div>
              <span className={label}>{d.notes}</span>
              <div className="grid gap-2 sm:grid-cols-3">
                {(["top", "heart", "base"] as const).map((k) => (
                  <input key={k} value={notesStr(k)} onChange={(e) => setNotes(k, e.target.value)} placeholder={d[k]} className={field} />
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label>
                <span className={label}>{d.longevity}</span>
                <input type="number" min={1} max={5} value={p.longevity ?? ""} onChange={(e) => set("longevity", Math.min(5, Math.max(0, +e.target.value)) || null)} className={field} dir="ltr" />
              </label>
              <label>
                <span className={label}>{d.sillage}</span>
                <input type="number" min={1} max={5} value={p.sillage ?? ""} onChange={(e) => set("sillage", Math.min(5, Math.max(0, +e.target.value)) || null)} className={field} dir="ltr" />
              </label>
            </div>
          </div>
        )}
      </div>

      {err && <p className="rounded-xl bg-rose/15 px-4 py-3 text-sm text-rose">{err}</p>}
      <div className="sticky bottom-0 -mx-5 flex gap-3 border-t border-ivory/10 bg-ink-soft/95 px-5 py-4 backdrop-blur">
        <button onClick={save} disabled={busy} className="btn-gold h-12 flex-1 rounded-full font-semibold">
          {d.save}
        </button>
        <button onClick={onCancel} className="btn-ghost h-12 rounded-full px-6 text-sm">
          {d.cancel}
        </button>
      </div>
    </div>
  );
}
