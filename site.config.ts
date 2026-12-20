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
  // From the contact widget on larozparfum.com
  whatsapp: "905387455049",
  phoneDisplay: "+90 538 745 50 49",
  email: "info@larozparfum.com",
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
  instagram: "https://www.instagram.com/larozparfum",
  currency: "TRY",
  freeShippingThreshold: 1500,
  shippingFee: 90,
};
