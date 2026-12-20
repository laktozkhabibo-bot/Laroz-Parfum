/**
 * ─────────────────────────────────────────────────────────────
 *  THEME — edit colors, logo and fonts here.
 *  These values become CSS variables (see app/[locale]/layout.tsx).
 * ─────────────────────────────────────────────────────────────
 */
export const theme = {
  colors: {
    paper: "#faf7f1", // page background (warm cream)
    card: "#ffffff", // cards and panels
    fg: "#232323", // main text (charcoal)
    well: "#ffffff", // background behind product photos
    night: "#232323", // dark sections, primary buttons (charcoal, as on larozparfum.com)
    nightSoft: "#2f2f2f", // lighter shade for dark sections
    sand: "#f2eadb", // soft alternate section background
    gold: "#c99832", // the shop's own brand gold (from larozparfum.com)
    goldInk: "#94701f", // gold for text on light backgrounds (readable)
    goldSoft: "#f1dfb4", // pale gold: ribbon, tints
    rose: "#b4655c", // discount badge
    muted: "#6b6760", // secondary text
  },
  logo: {
    // Full logo image (PNG/SVG/WebP in /public/brand/). Leave "" to use mark + text below.
    image: "",
    // Small emblem shown next to the text logo (also used as favicon: app/icon.svg)
    mark: "/brand/mark.webp", // swan emblem cropped from the shop's logo (scripts/brand-assets.ts)
    // Full original logo (used in the footer)
    full: "/brand/logo.webp",
    text: "LAROZ",
    tagline: "PARFUM",
  },
  // Big image in the home page hero (inside the golden arch)
  heroImage: "/hero/hero.webp",
  heroImageSmall: "/hero/hero-700.webp",
  radius: "22px",
} as const;

export type Theme = typeof theme;
