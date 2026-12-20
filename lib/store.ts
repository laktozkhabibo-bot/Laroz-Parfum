"use client";
import { useSyncExternalStore, useEffect, useState } from "react";
import type { CartItem, Order, Product } from "./types";
import { products as baseProducts } from "@/data/products";

/* ───────── tiny localStorage-backed store ───────── */
function createStore<T>(key: string, initial: T) {
  let state = initial;
  let loaded = false;
  const listeners = new Set<() => void>();
  const load = () => {
    if (loaded || typeof window === "undefined") return;
    loaded = true;
    try {
      const raw = localStorage.getItem(key);
      if (raw) state = JSON.parse(raw);
    } catch {}
  };
  const emit = () => listeners.forEach((l) => l());
  return {
    get: () => {
      load();
      return state;
    },
    set: (next: T | ((s: T) => T)) => {
      load();
      state = typeof next === "function" ? (next as (s: T) => T)(state) : next;
      try {
        localStorage.setItem(key, JSON.stringify(state));
      } catch (e) {
        console.warn("storage full", e);
        throw e;
      }
      emit();
    },
    subscribe: (l: () => void) => {
      listeners.add(l);
      const onStorage = (e: StorageEvent) => {
        if (e.key === key) {
          loaded = false;
          load();
          emit();
        }
      };
      window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(l);
        window.removeEventListener("storage", onStorage);
      };
    },
    initial,
  };
}

function useStore<T>(s: ReturnType<typeof createStore<T>>) {
  return useSyncExternalStore(s.subscribe, s.get, () => s.initial);
}

/** true after the first client render — use it to avoid hydration mismatches */
export function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}

/* ───────── cart ───────── */
export const cartStore = createStore<CartItem[]>("laroz:cart:v1", []);
export function useCart() {
  return useStore(cartStore);
}
export const cart = {
  add(item: Omit<CartItem, "qty">, qty = 1) {
    cartStore.set((items) => {
      const i = items.findIndex((x) => x.product_id === item.product_id && x.size_ml === item.size_ml);
      if (i >= 0) {
        const copy = [...items];
        copy[i] = { ...copy[i], qty: copy[i].qty + qty, unit_price: item.unit_price };
        return copy;
      }
      return [...items, { ...item, qty }];
    });
  },
  setQty(product_id: string, size_ml: number, qty: number) {
    cartStore.set((items) =>
      qty <= 0 ? items.filter((x) => !(x.product_id === product_id && x.size_ml === size_ml)) : items.map((x) => (x.product_id === product_id && x.size_ml === size_ml ? { ...x, qty } : x)),
    );
  },
  remove(product_id: string, size_ml: number) {
    cart.setQty(product_id, size_ml, 0);
  },
  clear() {
    cartStore.set([]);
  },
};

/* ───────── cart drawer open state (not persisted) ───────── */
let drawerOpen = false;
const drawerListeners = new Set<() => void>();
export const drawer = {
  open() {
    drawerOpen = true;
    drawerListeners.forEach((l) => l());
  },
  close() {
    drawerOpen = false;
    drawerListeners.forEach((l) => l());
  },
};
export function useDrawer() {
  return useSyncExternalStore(
    (l) => {
      drawerListeners.add(l);
      return () => drawerListeners.delete(l);
    },
    () => drawerOpen,
    () => false,
  );
}

/* ───────── catalogue (admin edits stored on this device) ───────── */
function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  return String(h);
}
export const BASE_VERSION = hash(JSON.stringify(baseProducts));
type CatalogState = { version: string; products: Product[] } | null;
export const catalogStore = createStore<CatalogState>("laroz:catalog:v1", null);

/** Products as edited in the admin (falls back to the built-in data). */
export function getCatalog(): Product[] {
  const s = catalogStore.get();
  return s && s.version === BASE_VERSION ? s.products : baseProducts;
}
export function saveCatalog(products: Product[]) {
  catalogStore.set({ version: BASE_VERSION, products });
}
export function resetCatalog() {
  catalogStore.set(null);
}
/**
 * Server render + first client render use the build-time list (so HTML and
 * hydration match); after mount, admin edits from localStorage are applied.
 */
export function useCatalog(): Product[] {
  const s = useStore(catalogStore);
  const mounted = useMounted();
  if (!mounted) return baseProducts;
  return s && s.version === BASE_VERSION ? s.products : baseProducts;
}
export const staticSlugs = new Set(baseProducts.map((p) => p.slug));

/* ───────── orders ───────── */
export const ordersStore = createStore<Order[] | null>("laroz:orders:v1", null);
export function useOrders() {
  return useStore(ordersStore);
}
