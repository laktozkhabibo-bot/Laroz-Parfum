/**
 * Generates Open Graph images (1200×630) for link previews on WhatsApp/Instagram:
 *   public/og/home.jpg and public/og/<slug>.jpg (perfume photo + name + price).
 * Runs automatically before every build (npm run build → prebuild).
 */
import fs from "node:fs";
import path from "node:path";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import sharp from "sharp";
import { products } from "../data/products";
import { theme } from "../theme";
import { minPrice, variantPrice } from "../lib/catalog";
const hasArabic = (s: string) => /[\u0600-\u06FF]/.test(s);

const OUT = path.join(process.cwd(), "public", "og");
const C = theme.colors;
const fonts = [
  { name: "Cormorant", data: fs.readFileSync("assets/fonts/Cormorant.ttf"), weight: 500 as const, style: "normal" as const },
  { name: "Jost", data: fs.readFileSync("assets/fonts/Jost.ttf"), weight: 400 as const, style: "normal" as const },
  { name: "Amiri", data: fs.readFileSync("assets/fonts/Amiri.ttf"), weight: 400 as const, style: "normal" as const },
];
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type El = any;
const h = (type: string, style: Record<string, unknown>, children?: El, extra: Record<string, unknown> = {}): El => ({ type, props: { style, children, ...extra } });

async function imgData(p: string) {
  const file = path.join(process.cwd(), "public", p);
  if (!fs.existsSync(file)) return null;
  const png = await sharp(file).resize(520, 520).png().toBuffer();
  return `data:image/png;base64,${png.toString("base64")}`;
}

function layout(img: string | null, title: string, line: string, price: string, sub = "") {
  const ar = hasArabic(title);
  return h(
    "div",
    { width: 1200, height: 630, display: "flex", alignItems: "center", background: `radial-gradient(circle at 28% 50%, ${C.goldDeep}66 0%, ${C.ink} 55%)`, color: C.ivory, fontFamily: "Jost", padding: "0 70px", gap: 60 },
    [
      h("div", { display: "flex", width: 430, height: 520, borderRadius: "215px 215px 24px 24px", border: `3px solid ${C.gold}`, background: C.ivory, overflow: "hidden", alignItems: "center", justifyContent: "center", flexShrink: 0 }, img ? h("img", { width: 430, height: 520, objectFit: "cover" }, undefined, { src: img }) : null),
      h("div", { display: "flex", flexDirection: "column", flex: 1 }, [
        h("div", { display: "flex", fontSize: 22, letterSpacing: 10, color: C.gold }, "LAROZ PARFUM"),
        h("div", { display: "flex", width: 70, height: 2, background: C.gold, margin: "26px 0" }),
        h("div", { display: "flex", fontFamily: ar ? "Amiri" : "Cormorant", fontSize: title.length > 18 ? 70 : 88, lineHeight: ar ? 1.4 : 1.02 }, title),
        sub ? h("div", { display: "flex", fontFamily: "Cormorant", fontSize: 40, color: C.goldLight, marginTop: 4 }, sub) : null,
        h("div", { display: "flex", fontSize: 28, color: C.muted, marginTop: 22 }, line),
        h("div", { display: "flex", fontSize: 60, color: C.goldLight, marginTop: 30 }, price),
      ]),
    ],
  );
}

async function render(el: El, file: string) {
  const svg = await satori(el, { width: 1200, height: 630, fonts });
  const png = new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
  await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toFile(path.join(OUT, file));
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const fmt = (n: number) => `₺${n.toLocaleString("tr-TR")}`;
  await render(layout(await imgData(theme.heroImage), "لاروز للعطور", "Oud · Misk · Oryantal — Şanlıurfa", "Laroz Parfum"), "home.jpg");
  for (const p of products) {
    const prices = p.variants.map((v) => variantPrice(p, v).price);
    const price = prices.length > 1 ? `${fmt(Math.min(...prices))} – ${fmt(Math.max(...prices))}` : fmt(minPrice(p).price);
    const sizes = p.variants.filter((v) => v.size_ml > 0).map((v) => v.size_ml);
    const brand = (p.brand ?? "").split(/\s+ـ\s+/).find((s) => /[A-Za-z]/.test(s) && !/[\u0600-\u06FF]/.test(s)) ?? "";
    const line = sizes.length ? sizes.join(" · ") + " ml" + (brand ? ` · ${brand}` : "") : brand || "Şanlıurfa";
    const latin = [p.name.tr, p.name.en].find((n) => n && !hasArabic(n)) ?? "";
    await render(layout(await imgData(p.images[0]), p.name.ar || latin, line, price, latin && latin !== p.name.ar ? latin : ""), `${p.slug}.jpg`);
  }
  console.log(`og: ${products.length + 1} images`);
}
main();
