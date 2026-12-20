/**
 * Generates elegant placeholder bottle images (used only until real photos exist).
 *   npx tsx scripts/make-placeholders.ts
 */
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { writeSquareWebp } from "./lib-images";

type Spec = { name: string; liquid: [string, string]; cap: "gold" | "black" | "wood" | "crystal"; shape: "rect" | "round" | "tall" | "facet" | "flask"; bg: [string, string]; label: string };

function bottleSvg(s: Spec, size = 900) {
  const capFill = { gold: "url(#gold)", black: "#16110e", wood: "url(#wood)", crystal: "url(#glass)" }[s.cap];
  const cx = size / 2;
  let body = "";
  let capY = 0;
  if (s.shape === "rect") {
    body = `<rect x="${cx - 165}" y="330" width="330" height="390" rx="34"/>`;
    capY = 330;
  } else if (s.shape === "round") {
    body = `<circle cx="${cx}" cy="545" r="190"/>`;
    capY = 365;
  } else if (s.shape === "tall") {
    body = `<rect x="${cx - 115}" y="290" width="230" height="440" rx="26"/>`;
    capY = 290;
  } else if (s.shape === "facet") {
    body = `<path d="M${cx - 120} 340 L${cx + 120} 340 L${cx + 185} 470 L${cx + 150} 720 L${cx - 150} 720 L${cx - 185} 470 Z"/>`;
    capY = 340;
  } else {
    body = `<path d="M${cx - 60} 330 L${cx + 60} 330 L${cx + 60} 380 Q${cx + 200} 430 ${cx + 200} 560 Q${cx + 200} 725 ${cx} 725 Q${cx - 200} 725 ${cx - 200} 560 Q${cx - 200} 430 ${cx - 60} 380 Z"/>`;
    capY = 330;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <defs>
    <radialGradient id="bg" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="${s.bg[0]}"/><stop offset="1" stop-color="${s.bg[1]}"/></radialGradient>
    <linearGradient id="liq" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${s.liquid[0]}"/><stop offset="1" stop-color="${s.liquid[1]}"/></linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f6b2e"/><stop offset=".35" stop-color="#f1d79c"/><stop offset=".6" stop-color="#c8a15a"/><stop offset="1" stop-color="#7a5a24"/></linearGradient>
    <linearGradient id="wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3b2516"/><stop offset=".5" stop-color="#7a4f31"/><stop offset="1" stop-color="#2e1c10"/></linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity=".25"/><stop offset=".3" stop-color="#ffffff" stop-opacity=".7"/><stop offset="1" stop-color="#ffffff" stop-opacity=".15"/></linearGradient>
    <linearGradient id="shine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <clipPath id="b">${body}</clipPath>
    <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>
  </defs>
  <rect width="100%" height="100%" fill="url(#bg)"/>
  <ellipse cx="${cx}" cy="760" rx="230" ry="26" fill="#000" opacity=".22" filter="url(#soft)"/>
  <g clip-path="url(#b)">
    <rect width="100%" height="100%" fill="url(#liq)"/>
    <rect x="0" y="0" width="100%" height="${capY + 40}" fill="#fff" opacity=".18"/>
    <rect x="${cx - 120}" y="300" width="60" height="480" fill="url(#shine)" transform="rotate(8 ${cx} 540)"/>
  </g>
  <g fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3">${body}</g>
  <rect x="${cx - 42}" y="${capY - 40}" width="84" height="44" fill="#d9cfc0" opacity=".9"/>
  <rect x="${cx - 70}" y="${capY - 170}" width="140" height="132" rx="${s.cap === "crystal" ? 60 : 14}" fill="${capFill}" stroke="#000" stroke-opacity=".15"/>
  <rect x="${cx - 60}" y="${capY - 160}" width="22" height="112" rx="10" fill="#fff" opacity=".25"/>
  <g transform="translate(${cx} 560)">
    <rect x="-105" y="-46" width="210" height="92" rx="6" fill="#f7f1e6" opacity=".92"/>
    <rect x="-98" y="-39" width="196" height="78" rx="4" fill="none" stroke="#b8924d" stroke-width="1.5"/>
    <text y="-6" text-anchor="middle" font-family="Georgia, 'DejaVu Serif', serif" font-size="26" letter-spacing="6" fill="#2a1f17">LAROZ</text>
    <text y="24" text-anchor="middle" font-family="Georgia, 'DejaVu Serif', serif" font-size="15" letter-spacing="3" fill="#8f6b2e">${s.label}</text>
  </g>
</svg>`;
}

export const SPECS: Spec[] = [
  { name: "ph-oud-royal", liquid: ["#5a2e14", "#1d0d05"], cap: "gold", shape: "rect", bg: ["#efe6d6", "#cdbb9c"], label: "OUD ROYAL" },
  { name: "ph-rose-taifi", liquid: ["#e7a9b0", "#a64a5c"], cap: "gold", shape: "round", bg: ["#f6ece8", "#dfc3bd"], label: "ROSE TAIFI" },
  { name: "ph-white-musk", liquid: ["#fbf7ef", "#e2d6c3"], cap: "crystal", shape: "tall", bg: ["#f4f1ec", "#d9d2c6"], label: "WHITE MUSK" },
  { name: "ph-amber-night", liquid: ["#e0a24a", "#7a3f0c"], cap: "black", shape: "facet", bg: ["#ede2cf", "#c7ae86"], label: "AMBER NIGHT" },
  { name: "ph-sultan", liquid: ["#3d1f2b", "#120609"], cap: "gold", shape: "flask", bg: ["#e9dfd2", "#b9a48a"], label: "SULTAN" },
  { name: "ph-marine", liquid: ["#9fd0e0", "#2f6f8f"], cap: "black", shape: "tall", bg: ["#edf1f2", "#c9d4d8"], label: "MARINE" },
  { name: "ph-jasmine", liquid: ["#f6e6a8", "#d1a63e"], cap: "gold", shape: "round", bg: ["#f7f1e2", "#e1d1aa"], label: "JASMINE" },
  { name: "ph-black-oud", liquid: ["#2b2420", "#050403"], cap: "gold", shape: "facet", bg: ["#e6ddd0", "#a99883"], label: "BLACK OUD" },
  { name: "ph-vanilla", liquid: ["#f3d9b1", "#b9834a"], cap: "wood", shape: "rect", bg: ["#f6efe4", "#dcc7a8"], label: "VANILLA" },
  { name: "ph-musk-tahara", liquid: ["#fdf4f4", "#efd3d8"], cap: "crystal", shape: "flask", bg: ["#f7f0ef", "#e4d2d1"], label: "MUSK TAHARA" },
  { name: "ph-saffron", liquid: ["#e8792b", "#8a2c08"], cap: "gold", shape: "tall", bg: ["#f1e5d3", "#d2b48c"], label: "SAFFRON" },
  { name: "ph-citrus", liquid: ["#eef3a0", "#9fb43a"], cap: "black", shape: "rect", bg: ["#f2f2e6", "#d3d5b6"], label: "CITRUS" },
  { name: "ph-leather", liquid: ["#8a5a3a", "#3a2214"], cap: "wood", shape: "facet", bg: ["#ece3d6", "#bba68c"], label: "LEATHER" },
  { name: "ph-bakhoor", liquid: ["#7a3d2a", "#2a120b"], cap: "gold", shape: "round", bg: ["#ebe1d2", "#c2aa88"], label: "BAKHOOR" },
];

async function main() {
  for (const s of SPECS) {
    const svg = Buffer.from(bottleSvg(s));
    const png = await sharp(svg).png().toBuffer();
    await writeSquareWebp(png, s.name);
    // second gallery angle: same bottle on a darker backdrop
    const alt = Buffer.from(bottleSvg({ ...s, bg: ["#2a221c", "#0f0c0a"] }));
    await writeSquareWebp(await sharp(alt).png().toBuffer(), `${s.name}-b`, "#0f0c0a");
  }
  // Hero image (wide composition: three bottles)
  const hero = `<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="1400" viewBox="0 0 1400 1400">
    <image href="data:image/svg+xml;base64,${Buffer.from(bottleSvg({ ...SPECS[7], bg: ["#00000000", "#00000000"] })).toString("base64")}" x="40" y="380" width="620" height="620" opacity=".9"/>
    <image href="data:image/svg+xml;base64,${Buffer.from(bottleSvg({ ...SPECS[0], bg: ["#00000000", "#00000000"] })).toString("base64")}" x="290" y="150" width="860" height="860"/>
    <image href="data:image/svg+xml;base64,${Buffer.from(bottleSvg({ ...SPECS[1], bg: ["#00000000", "#00000000"] })).toString("base64")}" x="760" y="420" width="600" height="600" opacity=".95"/>
  </svg>`;
  fs.mkdirSync(path.join(process.cwd(), "public", "hero"), { recursive: true });
  const heroPng = await sharp(Buffer.from(hero)).png().toBuffer();
  await sharp(heroPng).resize(1200, 1200).webp({ quality: 85, alphaQuality: 90 }).toFile("public/hero/hero.webp");
  await sharp(heroPng).resize(700, 700).webp({ quality: 82, alphaQuality: 85 }).toFile("public/hero/hero-700.webp");
  console.log("placeholders written");
}

if (process.argv[1]?.endsWith("make-placeholders.ts")) main();
