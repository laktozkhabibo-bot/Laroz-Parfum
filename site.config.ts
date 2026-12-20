/**
 * ─────────────────────────────────────────────────────────────
 *  SHOP INFO — phone, WhatsApp, address, social links.
 * ─────────────────────────────────────────────────────────────
 */
export const site = {
  name: "Laroz Parfum",
  nameAr: "لاروز للعطور",
  // Demo build: keep true until this becomes the official site.
  // true  → every page gets <meta name="robots" content="noindex,nofollow">
  isDemo: true,
  // Public URL of the deployed site (set automatically by the deploy workflow)
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  // WhatsApp number in international format, digits only (90 = Türkiye)
  // TODO: replace with the shop's real WhatsApp number
  whatsapp: "905000000000",
  phoneDisplay: "+90 500 000 00 00",
  address: {
    street: "Cengiz Topel Caddesi",
    district: "Haliliye",
    city: "Şanlıurfa",
    country: "TR",
    postalCode: "63000",
  },
  // Coordinates are approximate (Haliliye, Şanlıurfa) — used for the map and schema.org
  geo: { lat: 37.1591, lng: 38.7969 },
  mapQuery: "Cengiz Topel Caddesi, Haliliye, Şanlıurfa",
  instagram: "",
  currency: "TRY",
  freeShippingThreshold: 1500,
  shippingFee: 90,
};
