/**
 * Imports products + brand identity from the shop's current site (larozparfum.com).
 *
 *   npm run import:laroz
 *
 * The site is a JavaScript storefront (TLCommerce): plain HTML has no products,
 * so we open it in headless Chromium (Playwright), then call the same JSON API
 * the page itself uses (/api/v1/ecommerce-core/...) from inside the page.
 *
 * Output:
 *   data/products.ts                 (same structure as before — ready for Supabase)
 *   public/products/<slug>-N.webp    (1:1 WebP, 900px + 400px)
 *   public/brand/logo.webp           (shop logo)
 *   scripts/.laroz-raw.json          (raw API dump, for reference)
 *
 * Fields the site doesn't have (fragrance pyramid, family, longevity, sillage,
 * occasions, Turkish names) are left empty/null on purpose — the UI hides them.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { execFileSync } from "node:child_process";
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { chromium } = require("playwright");
import type { CategorySlug, Product } from "../lib/types";
import { writeSquareWebp, writeCategoryImage, writeScene, SCENES } from "./lib-images";
import { writeProductsFile } from "./placeholder-data";

const SITE = "https://larozparfum.com";
// Their category id → our category bar
const CATEGORY_MAP: Record<number, CategorySlug> = { 1: "oriental", 2: "families", 4: "unisex", 6: "men", 7: "women", 9: "oud", 12: "musk", 15: "gifts" };

type RawListItem = { id: number; name: string; slug: string; base_price: number; price: number; discount?: { discount_amount: number | null; discountType: number }; is_new?: boolean; is_featured?: number; total_sales?: number; brand?: { name: string } | null; thumbnail_image?: string };
type RawDetail = { id: number; name: string; permalink: string; oldPrice: number; price: number; description?: string | null; summary?: string | null; galleryImages?: { regular: string; zoom: string }[]; brand?: { name: string } | null };

const stripHtml = (s?: string | null) =>
  (s || "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
const latinPart = (s: string) => {
  // names like "ذا كوليكتر عتيج ـ Tha collector" or "أحساس خاص EHSAS KHAS"
  const m = s.match(/[A-Za-z][A-Za-z0-9'’&.\- ]{2,}$/);
  return m ? m[0].trim().replace(/\b\w/g, (c) => c.toUpperCase()).replace(/\B\w+/g, (w) => w.toLowerCase()) : "";
};
const arabicPart = (s: string) => s.replace(/\s*ـ?\s*[A-Za-z][A-Za-z0-9'’&.\- ]{2,}$/, "").replace(/\s*ـ\s*$/, "").trim() || s;
const sizeFrom = (...texts: (string | null | undefined)[]) => {
  for (const t of texts) {
    const m = (t || "").match(/(\d{2,3})\s*(?:ml|mL|ML|مل|ملل|مللي)/);
    if (m) return +m[1];
  }
  return 0; // unknown → the UI hides the size picker
};
const slugify = (s: string, id: number) => {
  const tr: Record<string, string> = { ı: "i", ş: "s", ğ: "g", ü: "u", ö: "o", ç: "c" };
  const base = s.toLowerCase().replace(/[ışğüöç]/g, (c) => tr[c]).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return base.length > 2 ? base : `laroz-${id}`;
};

async function download(url: string): Promise<Buffer> {
  const u = encodeURI(decodeURI(url));
  try {
    const res = await fetch(u);
    if (!res.ok) throw new Error(`${res.status} ${url}`);
    return Buffer.from(await res.arrayBuffer());
  } catch {
    // Node's fetch ignores HTTPS_PROXY; curl respects it
    return execFileSync("curl", ["-sSfL", "--max-time", "60", u], { maxBuffer: 50 * 1024 * 1024 });
  }
}

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  console.log("→ opening", SITE);
  await page.goto(SITE + "/", { waitUntil: "networkidle", timeout: 90000 });

  const api = (p: string, body: unknown, lang = "sa") =>
    page.evaluate(
      async ({ p, body, lang }: { p: string; body: unknown; lang: string }) => {
        const xsrf = decodeURIComponent((document.cookie.match(/XSRF-TOKEN=([^;]+)/) || [])[1] || "");
        const r = await fetch(p, {
          method: body === null ? "GET" : "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json", "Accept-Language": lang, "X-Requested-With": "XMLHttpRequest", "X-XSRF-TOKEN": xsrf },
          body: body === null ? undefined : JSON.stringify(body),
          credentials: "include",
        });
        return r.json();
      },
      { p, body, lang },
    );

  const listBody = (extra: Record<string, unknown> = {}) => ({ perPage: 200, page: 1, rating: null, attributes: {}, colors: [], sorting: "newest", ...extra });
  const all: RawListItem[] = (await api("/api/v1/ecommerce-core/products", listBody())).data;
  console.log(`→ ${all.length} products`);

  // find which body key filters by category (the platform's param name isn't documented)
  const cats: Record<number, CategorySlug[]> = {};
  let catKey = "";
  for (const key of ["category", "categories", "category_id", "categoryId"]) {
    const val = key === "categories" ? [6] : 6;
    const r = await api("/api/v1/ecommerce-core/products", listBody({ [key]: val }));
    if (r?.data && r.data.length < all.length) {
      catKey = key;
      break;
    }
  }
  console.log("→ category filter key:", catKey || "(none found)");
  if (catKey) {
    for (const [cid, slug] of Object.entries(CATEGORY_MAP)) {
      const val = catKey === "categories" ? [+cid] : +cid;
      const r = await api("/api/v1/ecommerce-core/products", listBody({ [catKey]: val }));
      for (const p of (r?.data ?? []) as RawListItem[]) (cats[p.id] ||= []).push(slug);
    }
  }

  // home page sections: new / featured / best sellers
  const home = await api("/api/theme/tlcommerce/v1/active-home-page-sections", null);
  const sectionIds = (title: RegExp) => {
    const ids = new Set<number>();
    for (const s of home?.data ?? []) {
      if (!title.test(s?.properties?.title ?? "")) continue;
      const txt = JSON.stringify(s.properties);
      for (const m of txt.matchAll(/"id":\s*(\d+),\s*"has_variant"/g)) ids.add(+m[1]);
    }
    return ids;
  };
  const newIds = sectionIds(/جديد/);
  const bestIds = new Set([...sectionIds(/الأكثر مبيعاً|مميزة/)]);
  const top = await api("/api/v1/ecommerce-core/top-selling-products", {});
  for (const p of (top?.data ?? top?.products?.data ?? []) as RawListItem[]) bestIds.add(p.id);

  const raw: Record<string, unknown> = { all, cats, home, top };
  const products: Product[] = [];
  fs.mkdirSync("public/products", { recursive: true });
  for (const [i, item] of all.entries()) {
    const det: RawDetail = (await api("/api/v1/ecommerce-core/product-details", { permalink: item.slug, preview: null })).data;
    const detEn: RawDetail | undefined = (await api("/api/v1/ecommerce-core/product-details", { permalink: item.slug, preview: null }, "en"))?.data;
    raw[`detail_${item.id}`] = { det, detEn };
    const arName = arabicPart(det.name);
    const latin = latinPart(det.name) || (detEn && /[A-Za-z]/.test(detEn.name) && !/[\u0600-\u06FF]/.test(detEn.name) ? detEn.name.trim() : "");
    const slug = slugify(latin || item.slug, item.id);
    const descAr = stripHtml(det.description) || stripHtml(det.summary);
    const descEn = detEn && detEn.description !== det.description ? stripHtml(detEn.description) : "";

    // images → 1:1 WebP
    const urls = (det.galleryImages ?? []).map((g) => g.zoom || g.regular);
    if (!urls.length && item.thumbnail_image) urls.push(item.thumbnail_image);
    const images: string[] = [];
    for (const [k, u] of urls.slice(0, 5).entries()) {
      try {
        const buf = await download(u);
        images.push(await writeSquareWebp(await sharp(buf).png().toBuffer(), `${slug}-${k + 1}`, "#ffffff"));
      } catch (e) {
        console.warn("  ! image failed", u, (e as Error).message);
      }
    }

    const old = det.oldPrice || item.base_price;
    const price = det.price || item.price;
    products.push({
      id: `lrz-${item.id}`,
      slug,
      name: { ar: arName, tr: latin || arName, en: latin || arName },
      description: descAr ? { ar: descAr, tr: descEn || descAr, en: descEn || descAr } : null,
      brand: det.brand?.name ?? item.brand?.name ?? null,
      categories: cats[item.id] ?? [],
      family: null,
      images,
      variants: [{ size_ml: sizeFrom(det.name, det.summary, det.description), price, compare_at_price: old > price ? old : null }],
      discount_percent: null,
      notes: null,
      longevity: null,
      sillage: null,
      occasions: [],
      is_bestseller: bestIds.has(item.id) || (item.total_sales ?? 0) > 0,
      is_new: newIds.has(item.id) || !!item.is_new,
      visible: true,
      created_at: new Date(Date.UTC(2026, 1, 1) + (all.length - i) * 86400000).toISOString(),
      source_url: `${SITE}/products/${item.slug}`,
    });
    console.log(`  ✓ ${arName} (${latin || "—"}) ₺${price}${old > price ? ` (was ₺${old})` : ""} · ${images.length} img · ${(cats[item.id] ?? []).join(",") || "no category"}`);
  }

  // identity: logo + main color
  const props = await api("/api/v1/ecommerce-core/site-properties", null);
  const color = await api("/api/theme/tlcommerce/v1/get-theme-color", null);
  raw.props = props;
  raw.color = color;
  const logoUrl: string | undefined = props?.siteProperties?.logo;
  if (logoUrl) {
    try {
      fs.mkdirSync("public/brand", { recursive: true });
      await sharp(await download(logoUrl)).resize({ width: 600, withoutEnlargement: true }).webp({ quality: 90 }).toFile("public/brand/logo.webp");
      console.log("→ logo saved: public/brand/logo.webp");
    } catch (e) {
      console.warn("! logo failed", (e as Error).message);
    }
  }
  console.log("→ theme color:", color?.themeColor?.theme_primary_color);

  // category images (their own icons) for the category bar
  const mega = await api("/api/v1/ecommerce-core/mega-categories", null);
  raw.mega = mega;
  const flat: { id: number; icon?: string; childs?: { data: unknown[] } }[] = [];
  const walk = (list: typeof flat) => list.forEach((c) => (flat.push(c), walk((c.childs?.data ?? []) as typeof flat)));
  walk(mega?.data ?? []);
  fs.mkdirSync("public/categories", { recursive: true });
  for (const c of flat) {
    const slug = CATEGORY_MAP[c.id];
    if ((!slug && !SCENES[c.id]) || !c.icon) continue;
    try {
      // "…250x250.webp" is a thumbnail; the same name without the suffix is the original
      const full = await download(c.icon.replace(/\d+x\d+(\.\w+)$/, "$1")).catch(() => download(c.icon!));
      if (slug) await writeCategoryImage(full, slug);
      if (SCENES[c.id]) await writeScene(full, SCENES[c.id]);
    } catch (e) {
      console.warn("  ! category icon failed", c.icon, (e as Error).message);
    }
  }
  console.log("→ category images:", fs.readdirSync("public/categories").join(", "));

  fs.writeFileSync("scripts/.laroz-raw.json", JSON.stringify(raw, null, 1));
  writeProductsFile(products, `Imported from ${SITE} on ${new Date().toISOString().slice(0, 10)} (scripts/import-laroz.ts).\n * Empty fields (notes, family, longevity…) were not available on the site.`);
  console.log(`✓ wrote data/products.ts (${products.length} products)`);
  await browser.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
