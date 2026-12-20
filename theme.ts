/**
 * ─────────────────────────────────────────────────────────────
 *  THEME — edit colors, logo and fonts here.
 *  These values become CSS variables (see app/[locale]/layout.tsx).
 * ─────────────────────────────────────────────────────────────
 */
export const theme = {
  colors: {
    // Dark luxury base
    ink: "#0f0c0a", // page background (dark)
    inkSoft: "#1a1512", // cards / sections on dark
    ivory: "#f5efe4", // light background / text on dark
    ivorySoft: "#ebe2d2",
    gold: "#c99832", // main accent — the shop's own brand colour (from larozparfum.com)
    goldLight: "#e5c77f",
    goldDeep: "#8c6518",
    rose: "#b5838d", // secondary accent (soft rose — "La Rose")
    muted: "#a39a8c", // secondary text on dark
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
  radius: "18px",
} as const;

export type Theme = typeof theme;
