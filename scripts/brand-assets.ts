/**
 * Builds brand assets from the imported logo and product photos:
 *   public/brand/mark.webp  (the swan emblem, cropped from the logo)
 *   app/icon.png            (favicon)
 *   public/hero/hero*.webp  (home hero: three of the shop's perfumes)
 *   npx tsx scripts/brand-assets.ts
 */
import sharp from "sharp";
import fs from "node:fs";

const HERO = ["laroz-11-1", "shaghaf-oud-1", "ramaq-1"]; // left, centre, right (files in public/products)

async function main() {
  // emblem: top part of the logo (above the "LAROZ PARFUM" text), trimmed
  const meta = await sharp("public/brand/logo.webp").metadata();
  const mark = await sharp("public/brand/logo.webp")
    .extract({ left: 0, top: 0, width: meta.width!, height: Math.round(meta.height! * 0.645) })
    .toBuffer();
  const trimmed = await sharp(mark).trim().toBuffer();
  await sharp(trimmed).resize(160, 160, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).webp({ quality: 92 }).toFile("public/brand/mark.webp");
  // favicon: emblem on dark round background
  const emblem = await sharp(trimmed).resize(150, 150, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  const circle = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192"><circle cx="96" cy="96" r="96" fill="#0f0c0a"/></svg>`);
  await sharp(circle).composite([{ input: emblem, left: 21, top: 18 }]).png().toFile("app/icon.png");
  if (fs.existsSync("app/icon.svg")) fs.unlinkSync("app/icon.svg");

  // hero: three product photos on white, blended with "multiply" so their white backgrounds disappear
  const W = 1200;
  const [l, c, r] = await Promise.all(HERO.map((n, i) => sharp(`public/products/${n}.webp`).resize(i === 1 ? 760 : 520).png().toBuffer()));
  const hero = await sharp({ create: { width: W, height: W, channels: 3, background: "#ffffff" } })
    .composite([
      { input: l, left: -40, top: 600, blend: "multiply" },
      { input: r, left: W - 480, top: 600, blend: "multiply" },
      { input: c, left: (W - 760) / 2, top: 230, blend: "multiply" },
    ])
    .png()
    .toBuffer();
  fs.mkdirSync("public/hero", { recursive: true });
  await sharp(hero).webp({ quality: 84 }).toFile("public/hero/hero.webp");
  await sharp(hero).resize(700, 700).webp({ quality: 80 }).toFile("public/hero/hero-700.webp");
  console.log("brand assets written");
}
main();
