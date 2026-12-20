/**
 * Data model — field names are snake_case so the same shape can be moved
 * to a Supabase table later (translations as jsonb columns).
 */
export type Locale = "ar" | "tr" | "en";
export type Localized = { ar: string; tr: string; en: string };

/** Category bar: رجالي، نسائي، مشترك، عود، شرقي، مسك */
export type CategorySlug = "oriental" | "families" | "unisex" | "men" | "women" | "oud" | "musk" | "gifts";
/** Fragrance family filter */
export type FamilySlug = "woody" | "floral" | "oriental" | "fresh" | "sweet";
export type Occasion = "daily" | "evening" | "special";

export type Variant = {
  size_ml: number;
  price: number; // ₺, current price
  compare_at_price?: number | null; // ₺, price before discount (shown struck through)
};

export type Product = {
  id: string;
  slug: string;
  name: Localized;
  /** null = not available from the shop's site → the UI hides the section */
  description: Localized | null;
  brand?: string | null;
  categories: CategorySlug[];
  family: FamilySlug | null;
  images: string[]; // paths under /public (e.g. /products/xxx.webp) or data: URLs from the admin
  variants: Variant[];
  /** Percentage discount applied on top of variant prices (admin "Discounts" tab) */
  discount_percent: number | null;
  notes: { top: string[]; heart: string[]; base: string[] } | null;
  longevity: number | null; // 1..5
  sillage: number | null; // 1..5
  occasions: Occasion[];
  is_bestseller: boolean;
  is_new: boolean;
  visible: boolean;
  created_at: string; // ISO date
  source_url?: string | null;
};

export type CartItem = {
  product_id: string;
  slug: string;
  name: Localized;
  image: string;
  size_ml: number;
  unit_price: number;
  qty: number;
};

export type OrderStatus = "new" | "processing" | "shipped" | "delivered";

export type Order = {
  id: string; // e.g. LRZ-24051
  created_at: string;
  customer_name: string;
  phone: string;
  province: string;
  district: string;
  address: string;
  notes: string;
  payment: "cod" | "bank";
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  demo?: boolean;
};
