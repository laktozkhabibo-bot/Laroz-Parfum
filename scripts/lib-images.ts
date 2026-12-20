import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

export const PRODUCTS_DIR = path.join(process.cwd(), "public", "products");

/**
 * Writes a square (1:1) WebP in two sizes: <name>.webp (900px) and <name>-400.webp.
 * The source is fitted inside the square ("contain") on a soft background so no
 * part of the bottle is cropped.
 */
export async function writeSquareWebp(input: Buffer | string, name: string, bg = "#f3ede3") {
  fs.mkdirSync(PRODUCTS_DIR, { recursive: true });
  const base = sharp(input).flatten({ background: bg });
  const meta = await sharp(input).metadata();
  const w = meta.width || 900;
  const h = meta.height || 900;
  const side = Math.max(w, h);
  const square = await base
    .extend({
      top: Math.floor((side - h) / 2),
      bottom: Math.ceil((side - h) / 2),
      left: Math.floor((side - w) / 2),
      right: Math.ceil((side - w) / 2),
      background: bg,
    })
    .toBuffer();
  await sharp(square).resize(900, 900).webp({ quality: 84 }).toFile(path.join(PRODUCTS_DIR, `${name}.webp`));
  await sharp(square).resize(400, 400).webp({ quality: 80 }).toFile(path.join(PRODUCTS_DIR, `${name}-400.webp`));
  return `/products/${name}.webp`;
}

/** Category card image: square crop, 800px + 400px. */
export async function writeCategoryImage(input: Buffer | string, slug: string) {
  const dir = path.join(process.cwd(), "public", "categories");
  fs.mkdirSync(dir, { recursive: true });
  const img = sharp(input).flatten({ background: "#ffffff" });
  await img.clone().resize(800, 800, { fit: "cover", position: "attention" }).webp({ quality: 80 }).toFile(path.join(dir, `${slug}.webp`));
  await img.clone().resize(400, 400, { fit: "cover", position: "attention" }).webp({ quality: 78 }).toFile(path.join(dir, `${slug}-400.webp`));
}

/** Hero background scene: wide crop for desktop (1600×1000) and tall crop for phones (800×1100). */
export async function writeScene(input: Buffer | string, name: string) {
  const dir = path.join(process.cwd(), "public", "scenes");
  fs.mkdirSync(dir, { recursive: true });
  const img = sharp(input).flatten({ background: "#000000" });
  await img.clone().resize(1600, 1000, { fit: "cover", position: "attention" }).webp({ quality: 70 }).toFile(path.join(dir, `${name}.webp`));
  await img.clone().resize(800, 1100, { fit: "cover", position: "attention" }).webp({ quality: 70 }).toFile(path.join(dir, `${name}-m.webp`));
}

/** Their category ids that make good full-screen hero scenes, in slideshow order. */
export const SCENES: Record<number, string> = { 6: "men", 9: "oud", 13: "world", 7: "women" };
