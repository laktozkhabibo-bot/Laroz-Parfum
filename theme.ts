/**
 * ─────────────────────────────────────────────────────────────
 *  THEME — edit colors, logo and fonts here.
 *  These values become CSS variables (see app/[locale]/layout.tsx).
 * ─────────────────────────────────────────────────────────────
 */
export const theme = {
  colors: {
    // Calm, light palette. The names are roles, not literal colours:
    ink: "#f6f2ec", // page background (soft warm off-white)
    inkSoft: "#eee8df", // cards / sections
    ivory: "#2f2a26", // main text (warm charcoal) — also the main button colour
    ivorySoft: "#fbf9f6", // background behind product photos
    gold: "#8b7355", // accent (muted bronze, a quieter take on the shop's gold #c99832)
    goldLight: "#6f5a42", // prices and accent text
    goldDeep: "#a8916f", // light end of accent gradients (bars, size pill)
    rose: "#9a7470", // discount badge (dusty rose)
    muted: "#776e66", // secondary text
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
