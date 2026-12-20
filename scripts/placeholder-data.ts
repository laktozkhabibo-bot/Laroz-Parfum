/**
 * PLACEHOLDER catalogue — only used if importing from the shop's site fails.
 *   npx tsx scripts/placeholder-data.ts   → rewrites data/products.ts
 */
import fs from "node:fs";
import type { Product, CategorySlug, FamilySlug, Occasion } from "../lib/types";

type Row = [slug: string, ar: string, tr: string, en: string, cats: CategorySlug[], fam: FamilySlug, base: number, opts: Partial<Product> & { img: string }];

const sizes = (p: number, disc?: number) =>
  [30, 50, 100].map((ml, i) => {
    const price = Math.round((p * [1, 1.45, 2.2][i]) / 10) * 10;
    return disc ? { size_ml: ml, price: Math.round((price * (100 - disc)) / 1000) * 10, compare_at_price: price } : { size_ml: ml, price, compare_at_price: null };
  });

const rows: Row[] = [
  ["oud-royal", "عود رويال", "Oud Royal", "Oud Royal", ["men", "oud", "oriental"], "woody", 450, { img: "ph-oud-royal", is_bestseller: true, notes: { top: ["زعفران", "هيل"], heart: ["عود", "ورد"], base: ["عنبر", "مسك", "صندل"] }, longevity: 5, sillage: 4, occasions: ["evening", "special"] }],
  ["rose-taifi", "ورد طائفي", "Taif Gülü", "Taif Rose", ["women", "oriental"], "floral", 420, { img: "ph-rose-taifi", is_bestseller: true, notes: { top: ["برغموت", "ليتشي"], heart: ["ورد طائفي", "فاوانيا"], base: ["مسك أبيض", "عنبر"] }, longevity: 4, sillage: 3, occasions: ["daily", "evening"] }],
  ["white-musk", "مسك أبيض", "Beyaz Misk", "White Musk", ["unisex", "musk"], "fresh", 350, { img: "ph-white-musk", is_bestseller: true, notes: { top: ["ألدهيدات"], heart: ["زنبق", "مسك"], base: ["مسك أبيض", "خشب الأرز"] }, longevity: 3, sillage: 2, occasions: ["daily"] }],
  ["amber-night", "ليالي العنبر", "Amber Gecesi", "Amber Night", ["unisex", "oriental"], "sweet", 480, { img: "ph-amber-night", is_new: true, discount: 20 } as never],
  ["sultan", "سلطان", "Sultan", "Sultan", ["men", "oriental", "oud"], "oriental", 520, { img: "ph-sultan", is_bestseller: true, longevity: 5, sillage: 5, occasions: ["special"], notes: { top: ["فلفل وردي", "قرفة"], heart: ["عود", "جلد"], base: ["عنبر", "بخور", "باتشولي"] } }],
  ["marine", "مارين", "Marine", "Marine", ["men"], "fresh", 380, { img: "ph-marine", is_new: true, longevity: 3, sillage: 3, occasions: ["daily"] }],
  ["jasmine", "ياسمين الشام", "Şam Yasemini", "Damask Jasmine", ["women"], "floral", 400, { img: "ph-jasmine", discount: 15 } as never],
  ["black-oud", "عود أسود", "Siyah Oud", "Black Oud", ["unisex", "oud"], "woody", 560, { img: "ph-black-oud", is_new: true, longevity: 5, sillage: 4, occasions: ["evening", "special"] }],
  ["vanilla-cashmere", "فانيلا كشمير", "Vanilya Kaşmir", "Vanilla Cashmere", ["women"], "sweet", 430, { img: "ph-vanilla", is_bestseller: true, discount: 10 } as never],
  ["musk-tahara", "مسك الطهارة", "Tahara Miski", "Musk Tahara", ["unisex", "musk"], "fresh", 250, { img: "ph-musk-tahara", is_bestseller: true, longevity: 3, sillage: 2, occasions: ["daily"] }],
  ["saffron-gold", "زعفران ذهبي", "Altın Safran", "Golden Saffron", ["unisex", "oriental"], "oriental", 500, { img: "ph-saffron", is_new: true }],
  ["citrus-bloom", "سيتروس", "Narenciye", "Citrus Bloom", ["men", "unisex"], "fresh", 360, { img: "ph-citrus", discount: 25 } as never],
  ["leather-oud", "جلد وعود", "Deri & Oud", "Leather & Oud", ["men", "oud"], "woody", 540, { img: "ph-leather" }],
  ["bakhoor", "بخور", "Buhur", "Bakhoor", ["unisex", "oriental", "oud"], "oriental", 470, { img: "ph-bakhoor", is_new: true }],
];

const products: Product[] = rows.map(([slug, ar, tr, en, cats, fam, base, o], i) => {
  const disc = (o as { discount?: number }).discount;
  return {
    id: `p${String(i + 1).padStart(3, "0")}`,
    slug,
    name: { ar, tr, en },
    description: {
      ar: `${ar}: وصف مؤقت — سيُستبدل بالوصف الحقيقي للعطر.`,
      tr: `${tr}: geçici açıklama — gerçek açıklama ile değiştirilecek.`,
      en: `${en}: placeholder description — will be replaced with the real one.`,
    },
    brand: null,
    categories: cats,
    family: fam,
    images: [`/products/${o.img}.webp`, `/products/${o.img}-b.webp`],
    variants: sizes(base, disc),
    discount_percent: null,
    notes: o.notes ?? null,
    longevity: o.longevity ?? null,
    sillage: o.sillage ?? null,
    occasions: (o.occasions ?? []) as Occasion[],
    is_bestseller: !!o.is_bestseller,
    is_new: !!o.is_new,
    visible: true,
    created_at: new Date(Date.UTC(2026, 10, 1 + i * 3)).toISOString(),
    source_url: null,
  };
});

export function writeProductsFile(list: Product[], header: string) {
  const out = `/**
 * ${header}
 *
 * ── HOW TO EDIT ──────────────────────────────────────────────
 *  • name / description: { ar, tr, en }
 *  • variants: sizes in ml + price in ₺ (compare_at_price = old price, struck through)
 *  • images: files in /public/products/ (WebP, 1:1)
 *  • notes / family / longevity / sillage: null = hidden on the site
 *  Field names match the future Supabase table.
 * ─────────────────────────────────────────────────────────────
 */
import type { Product } from "@/lib/types";

export const products: Product[] = ${JSON.stringify(list, null, 2)};
`;
  fs.writeFileSync("data/products.ts", out);
}

if (process.argv[1]?.endsWith("placeholder-data.ts")) {
  writeProductsFile(products, "⚠️ PLACEHOLDER DATA (temporary names, prices and images).");
  console.log(`wrote ${products.length} placeholder products`);
}
