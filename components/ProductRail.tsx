"use client";
import { useCatalog } from "@/lib/store";
import { isOnSale } from "@/lib/catalog";
import type { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";

export type RailKind = "bestsellers" | "new" | "offers";
export function railFilter(kind: RailKind, list: Product[]) {
  const v = list.filter((p) => p.visible);
  if (kind === "bestsellers") return v.filter((p) => p.is_bestseller);
  if (kind === "new") return [...v].filter((p) => p.is_new).sort((a, b) => b.created_at.localeCompare(a.created_at));
  return v.filter(isOnSale);
}

export function ProductRail({ kind, limit = 8 }: { kind: RailKind; limit?: number }) {
  const all = useCatalog();
  let items = railFilter(kind, all);
  if (kind === "new" && items.length < 4) items = [...all].filter((p) => p.visible).sort((a, b) => b.created_at.localeCompare(a.created_at));
  items = items.slice(0, limit);
  if (!items.length) return null;
  return (
    <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 md:mx-0 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:px-0">
      {items.map((p, i) => (
        <div key={p.id} className={`w-[58vw] max-w-[260px] shrink-0 snap-start md:w-auto md:max-w-none ${i >= 4 && items.length < 8 ? "md:hidden" : ""}`}>
          <ProductCard product={p} index={i} />
        </div>
      ))}
    </div>
  );
}
