"use client";
import type { Order, OrderStatus } from "./types";
import { products } from "@/data/products";
import { variantPrice } from "./catalog";
import { ordersStore } from "./store";
import { site } from "@/site.config";

/** Sample orders so the dashboard isn't empty in the demo (clearly fake customers). */
function demoOrders(): Order[] {
  const statuses: OrderStatus[] = ["new", "new", "processing", "processing", "shipped", "delivered", "delivered", "delivered", "shipped", "delivered"];
  const cities = ["Şanlıurfa", "İstanbul", "Gaziantep", "Ankara", "Şanlıurfa", "Mersin", "İzmir", "Şanlıurfa", "Hatay", "Konya"];
  const now = Date.now();
  const visible = products.filter((p) => p.visible && p.variants.length);
  if (!visible.length) return [];
  return statuses.map((status, i) => {
    const picks = [visible[(i * 3) % visible.length], ...(i % 3 === 0 ? [visible[(i * 5 + 1) % visible.length]] : [])];
    const items = picks.map((p, j) => {
      const v = p.variants[(i + j) % p.variants.length];
      return { product_id: p.id, slug: p.slug, name: p.name, image: p.images[0], size_ml: v.size_ml, unit_price: variantPrice(p, v).price, qty: 1 + ((i + j) % 2) };
    });
    const subtotal = items.reduce((s, x) => s + x.unit_price * x.qty, 0);
    const shipping = subtotal >= site.freeShippingThreshold ? 0 : site.shippingFee;
    return {
      id: `LRZ-${24120 + i}`,
      created_at: new Date(now - (i * 26 + 3) * 3600_000).toISOString(),
      customer_name: `عميل تجريبي ${i + 1} (Demo)`,
      phone: "05XX XXX XX XX",
      province: cities[i],
      district: "—",
      address: "—",
      notes: "",
      payment: i % 4 === 3 ? "bank" : "cod",
      items,
      subtotal,
      shipping,
      total: subtotal + shipping,
      status,
      demo: true,
    } satisfies Order;
  });
}

export function getOrders(): Order[] {
  const o = ordersStore.get();
  if (o) return o;
  const seeded = demoOrders();
  ordersStore.set(seeded);
  return seeded;
}

export function addOrder(order: Order) {
  ordersStore.set([order, ...getOrders()]);
}
export function setOrderStatus(id: string, status: OrderStatus) {
  ordersStore.set(getOrders().map((o) => (o.id === id ? { ...o, status } : o)));
}
export function newOrderId() {
  return `LRZ-${Math.floor(30000 + Math.random() * 69999)}`;
}
