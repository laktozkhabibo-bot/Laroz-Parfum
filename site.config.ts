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
  // Address exactly as written in the footer of larozparfum.com
  address: {
    street: "تركيا _ مدينة شانلي اورفا بقجلولر شارع النفق جانب حلويات النواعير",
    district: "Şanlıurfa",
    city: "Şanlıurfa",
    country: "TR",
    postalCode: "63500",
    latin: "Sanlıurfa, Turkey, 63500",
  },
  // Approximate city-centre coordinates — used for schema.org only
  geo: { lat: 37.1591, lng: 38.7969 },
  // What Google Maps searches for (map + "directions" button). Replace with the exact pin if needed.
  mapQuery: "حلويات النواعير شانلي اورفا",
  // Social links from the footer of larozparfum.com
  instagram: "https://www.instagram.com/larozparfum",
  facebook: "https://www.facebook.com/share/1GuBtvLjza/",
  tiktok: "https://www.tiktok.com/@larozparfum",
  currency: "TRY",
  freeShippingThreshold: 1500,
  shippingFee: 90,
};
