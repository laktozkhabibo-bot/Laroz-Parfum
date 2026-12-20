/**
 * ⚠️ PLACEHOLDER DATA (temporary names, prices and images).
 *
 * ── HOW TO EDIT ──────────────────────────────────────────────
 *  • name / description: { ar, tr, en }
 *  • variants: sizes in ml + price in ₺ (compare_at_price = old price, struck through)
 *  • images: files in /public/products/ (WebP, 1:1)
 *  • notes / family / longevity / sillage: null = hidden on the site
 *  Field names match the future Supabase table.
 * ─────────────────────────────────────────────────────────────
 */
import type { Product } from "@/lib/types";

export const products: Product[] = [
  {
    "id": "p001",
    "slug": "oud-royal",
    "name": {
      "ar": "عود رويال",
      "tr": "Oud Royal",
      "en": "Oud Royal"
    },
    "description": {
      "ar": "عود رويال: وصف مؤقت — سيُستبدل بالوصف الحقيقي للعطر.",
      "tr": "Oud Royal: geçici açıklama — gerçek açıklama ile değiştirilecek.",
      "en": "Oud Royal: placeholder description — will be replaced with the real one."
    },
    "brand": null,
    "categories": [
      "men",
      "oud",
      "oriental"
    ],
    "family": "woody",
    "images": [
      "/products/ph-oud-royal.webp",
      "/products/ph-oud-royal-b.webp"
    ],
    "variants": [
      {
        "size_ml": 30,
        "price": 450,
        "compare_at_price": null
      },
      {
        "size_ml": 50,
        "price": 650,
        "compare_at_price": null
      },
      {
        "size_ml": 100,
        "price": 990,
        "compare_at_price": null
      }
    ],
    "discount_percent": null,
    "notes": {
      "top": [
        "زعفران",
        "هيل"
      ],
      "heart": [
        "عود",
        "ورد"
      ],
      "base": [
        "عنبر",
        "مسك",
        "صندل"
      ]
    },
    "longevity": 5,
    "sillage": 4,
    "occasions": [
      "evening",
      "special"
    ],
    "is_bestseller": true,
    "is_new": false,
    "visible": true,
    "created_at": "2026-11-01T00:00:00.000Z",
    "source_url": null
  },
  {
    "id": "p002",
    "slug": "rose-taifi",
    "name": {
      "ar": "ورد طائفي",
      "tr": "Taif Gülü",
      "en": "Taif Rose"
    },
    "description": {
      "ar": "ورد طائفي: وصف مؤقت — سيُستبدل بالوصف الحقيقي للعطر.",
      "tr": "Taif Gülü: geçici açıklama — gerçek açıklama ile değiştirilecek.",
      "en": "Taif Rose: placeholder description — will be replaced with the real one."
    },
    "brand": null,
    "categories": [
      "women",
      "oriental"
    ],
    "family": "floral",
    "images": [
      "/products/ph-rose-taifi.webp",
      "/products/ph-rose-taifi-b.webp"
    ],
    "variants": [
      {
        "size_ml": 30,
        "price": 420,
        "compare_at_price": null
      },
      {
        "size_ml": 50,
        "price": 610,
        "compare_at_price": null
      },
      {
        "size_ml": 100,
        "price": 920,
        "compare_at_price": null
      }
    ],
    "discount_percent": null,
    "notes": {
      "top": [
        "برغموت",
        "ليتشي"
      ],
      "heart": [
        "ورد طائفي",
        "فاوانيا"
      ],
      "base": [
        "مسك أبيض",
        "عنبر"
      ]
    },
    "longevity": 4,
    "sillage": 3,
    "occasions": [
      "daily",
      "evening"
    ],
    "is_bestseller": true,
    "is_new": false,
    "visible": true,
    "created_at": "2026-11-04T00:00:00.000Z",
    "source_url": null
  },
  {
    "id": "p003",
    "slug": "white-musk",
    "name": {
      "ar": "مسك أبيض",
      "tr": "Beyaz Misk",
      "en": "White Musk"
    },
    "description": {
      "ar": "مسك أبيض: وصف مؤقت — سيُستبدل بالوصف الحقيقي للعطر.",
      "tr": "Beyaz Misk: geçici açıklama — gerçek açıklama ile değiştirilecek.",
      "en": "White Musk: placeholder description — will be replaced with the real one."
    },
    "brand": null,
    "categories": [
      "unisex",
      "musk"
    ],
    "family": "fresh",
    "images": [
      "/products/ph-white-musk.webp",
      "/products/ph-white-musk-b.webp"
    ],
    "variants": [
      {
        "size_ml": 30,
        "price": 350,
        "compare_at_price": null
      },
      {
        "size_ml": 50,
        "price": 510,
        "compare_at_price": null
      },
      {
        "size_ml": 100,
        "price": 770,
        "compare_at_price": null
      }
    ],
    "discount_percent": null,
    "notes": {
      "top": [
        "ألدهيدات"
      ],
      "heart": [
        "زنبق",
        "مسك"
      ],
      "base": [
        "مسك أبيض",
        "خشب الأرز"
      ]
    },
    "longevity": 3,
    "sillage": 2,
    "occasions": [
      "daily"
    ],
    "is_bestseller": true,
    "is_new": false,
    "visible": true,
    "created_at": "2026-11-07T00:00:00.000Z",
    "source_url": null
  },
  {
    "id": "p004",
    "slug": "amber-night",
    "name": {
      "ar": "ليالي العنبر",
      "tr": "Amber Gecesi",
      "en": "Amber Night"
    },
    "description": {
      "ar": "ليالي العنبر: وصف مؤقت — سيُستبدل بالوصف الحقيقي للعطر.",
      "tr": "Amber Gecesi: geçici açıklama — gerçek açıklama ile değiştirilecek.",
      "en": "Amber Night: placeholder description — will be replaced with the real one."
    },
    "brand": null,
    "categories": [
      "unisex",
      "oriental"
    ],
    "family": "sweet",
    "images": [
      "/products/ph-amber-night.webp",
      "/products/ph-amber-night-b.webp"
    ],
    "variants": [
      {
        "size_ml": 30,
        "price": 380,
        "compare_at_price": 480
      },
      {
        "size_ml": 50,
        "price": 560,
        "compare_at_price": 700
      },
      {
        "size_ml": 100,
        "price": 850,
        "compare_at_price": 1060
      }
    ],
    "discount_percent": null,
    "notes": null,
    "longevity": null,
    "sillage": null,
    "occasions": [],
    "is_bestseller": false,
    "is_new": true,
    "visible": true,
    "created_at": "2026-11-10T00:00:00.000Z",
    "source_url": null
  },
  {
    "id": "p005",
    "slug": "sultan",
    "name": {
      "ar": "سلطان",
      "tr": "Sultan",
      "en": "Sultan"
    },
    "description": {
      "ar": "سلطان: وصف مؤقت — سيُستبدل بالوصف الحقيقي للعطر.",
      "tr": "Sultan: geçici açıklama — gerçek açıklama ile değiştirilecek.",
      "en": "Sultan: placeholder description — will be replaced with the real one."
    },
    "brand": null,
    "categories": [
      "men",
      "oriental",
      "oud"
    ],
    "family": "oriental",
    "images": [
      "/products/ph-sultan.webp",
      "/products/ph-sultan-b.webp"
    ],
    "variants": [
      {
        "size_ml": 30,
        "price": 520,
        "compare_at_price": null
      },
      {
        "size_ml": 50,
        "price": 750,
        "compare_at_price": null
      },
      {
        "size_ml": 100,
        "price": 1140,
        "compare_at_price": null
      }
    ],
    "discount_percent": null,
    "notes": {
      "top": [
        "فلفل وردي",
        "قرفة"
      ],
      "heart": [
        "عود",
        "جلد"
      ],
      "base": [
        "عنبر",
        "بخور",
        "باتشولي"
      ]
    },
    "longevity": 5,
    "sillage": 5,
    "occasions": [
      "special"
    ],
    "is_bestseller": true,
    "is_new": false,
    "visible": true,
    "created_at": "2026-11-13T00:00:00.000Z",
    "source_url": null
  },
  {
    "id": "p006",
    "slug": "marine",
    "name": {
      "ar": "مارين",
      "tr": "Marine",
      "en": "Marine"
    },
    "description": {
      "ar": "مارين: وصف مؤقت — سيُستبدل بالوصف الحقيقي للعطر.",
      "tr": "Marine: geçici açıklama — gerçek açıklama ile değiştirilecek.",
      "en": "Marine: placeholder description — will be replaced with the real one."
    },
    "brand": null,
    "categories": [
      "men"
    ],
    "family": "fresh",
    "images": [
      "/products/ph-marine.webp",
      "/products/ph-marine-b.webp"
    ],
    "variants": [
      {
        "size_ml": 30,
        "price": 380,
        "compare_at_price": null
      },
      {
        "size_ml": 50,
        "price": 550,
        "compare_at_price": null
      },
      {
        "size_ml": 100,
        "price": 840,
        "compare_at_price": null
      }
    ],
    "discount_percent": null,
    "notes": null,
    "longevity": 3,
    "sillage": 3,
    "occasions": [
      "daily"
    ],
    "is_bestseller": false,
    "is_new": true,
    "visible": true,
    "created_at": "2026-11-16T00:00:00.000Z",
    "source_url": null
  },
  {
    "id": "p007",
    "slug": "jasmine",
    "name": {
      "ar": "ياسمين الشام",
      "tr": "Şam Yasemini",
      "en": "Damask Jasmine"
    },
    "description": {
      "ar": "ياسمين الشام: وصف مؤقت — سيُستبدل بالوصف الحقيقي للعطر.",
      "tr": "Şam Yasemini: geçici açıklama — gerçek açıklama ile değiştirilecek.",
      "en": "Damask Jasmine: placeholder description — will be replaced with the real one."
    },
    "brand": null,
    "categories": [
      "women"
    ],
    "family": "floral",
    "images": [
      "/products/ph-jasmine.webp",
      "/products/ph-jasmine-b.webp"
    ],
    "variants": [
      {
        "size_ml": 30,
        "price": 340,
        "compare_at_price": 400
      },
      {
        "size_ml": 50,
        "price": 490,
        "compare_at_price": 580
      },
      {
        "size_ml": 100,
        "price": 750,
        "compare_at_price": 880
      }
    ],
    "discount_percent": null,
    "notes": null,
    "longevity": null,
    "sillage": null,
    "occasions": [],
    "is_bestseller": false,
    "is_new": false,
    "visible": true,
    "created_at": "2026-11-19T00:00:00.000Z",
    "source_url": null
  },
  {
    "id": "p008",
    "slug": "black-oud",
    "name": {
      "ar": "عود أسود",
      "tr": "Siyah Oud",
      "en": "Black Oud"
    },
    "description": {
      "ar": "عود أسود: وصف مؤقت — سيُستبدل بالوصف الحقيقي للعطر.",
      "tr": "Siyah Oud: geçici açıklama — gerçek açıklama ile değiştirilecek.",
      "en": "Black Oud: placeholder description — will be replaced with the real one."
    },
    "brand": null,
    "categories": [
      "unisex",
      "oud"
    ],
    "family": "woody",
    "images": [
      "/products/ph-black-oud.webp",
      "/products/ph-black-oud-b.webp"
    ],
    "variants": [
      {
        "size_ml": 30,
        "price": 560,
        "compare_at_price": null
      },
      {
        "size_ml": 50,
        "price": 810,
        "compare_at_price": null
      },
      {
        "size_ml": 100,
        "price": 1230,
        "compare_at_price": null
      }
    ],
    "discount_percent": null,
    "notes": null,
    "longevity": 5,
    "sillage": 4,
    "occasions": [
      "evening",
      "special"
    ],
    "is_bestseller": false,
    "is_new": true,
    "visible": true,
    "created_at": "2026-11-22T00:00:00.000Z",
    "source_url": null
  },
  {
    "id": "p009",
    "slug": "vanilla-cashmere",
    "name": {
      "ar": "فانيلا كشمير",
      "tr": "Vanilya Kaşmir",
      "en": "Vanilla Cashmere"
    },
    "description": {
      "ar": "فانيلا كشمير: وصف مؤقت — سيُستبدل بالوصف الحقيقي للعطر.",
      "tr": "Vanilya Kaşmir: geçici açıklama — gerçek açıklama ile değiştirilecek.",
      "en": "Vanilla Cashmere: placeholder description — will be replaced with the real one."
    },
    "brand": null,
    "categories": [
      "women"
    ],
    "family": "sweet",
    "images": [
      "/products/ph-vanilla.webp",
      "/products/ph-vanilla-b.webp"
    ],
    "variants": [
      {
        "size_ml": 30,
        "price": 390,
        "compare_at_price": 430
      },
      {
        "size_ml": 50,
        "price": 560,
        "compare_at_price": 620
      },
      {
        "size_ml": 100,
        "price": 860,
        "compare_at_price": 950
      }
    ],
    "discount_percent": null,
    "notes": null,
    "longevity": null,
    "sillage": null,
    "occasions": [],
    "is_bestseller": true,
    "is_new": false,
    "visible": true,
    "created_at": "2026-11-25T00:00:00.000Z",
    "source_url": null
  },
  {
    "id": "p010",
    "slug": "musk-tahara",
    "name": {
      "ar": "مسك الطهارة",
      "tr": "Tahara Miski",
      "en": "Musk Tahara"
    },
    "description": {
      "ar": "مسك الطهارة: وصف مؤقت — سيُستبدل بالوصف الحقيقي للعطر.",
      "tr": "Tahara Miski: geçici açıklama — gerçek açıklama ile değiştirilecek.",
      "en": "Musk Tahara: placeholder description — will be replaced with the real one."
    },
    "brand": null,
    "categories": [
      "unisex",
      "musk"
    ],
    "family": "fresh",
    "images": [
      "/products/ph-musk-tahara.webp",
      "/products/ph-musk-tahara-b.webp"
    ],
    "variants": [
      {
        "size_ml": 30,
        "price": 250,
        "compare_at_price": null
      },
      {
        "size_ml": 50,
        "price": 360,
        "compare_at_price": null
      },
      {
        "size_ml": 100,
        "price": 550,
        "compare_at_price": null
      }
    ],
    "discount_percent": null,
    "notes": null,
    "longevity": 3,
    "sillage": 2,
    "occasions": [
      "daily"
    ],
    "is_bestseller": true,
    "is_new": false,
    "visible": true,
    "created_at": "2026-11-28T00:00:00.000Z",
    "source_url": null
  },
  {
    "id": "p011",
    "slug": "saffron-gold",
    "name": {
      "ar": "زعفران ذهبي",
      "tr": "Altın Safran",
      "en": "Golden Saffron"
    },
    "description": {
      "ar": "زعفران ذهبي: وصف مؤقت — سيُستبدل بالوصف الحقيقي للعطر.",
      "tr": "Altın Safran: geçici açıklama — gerçek açıklama ile değiştirilecek.",
      "en": "Golden Saffron: placeholder description — will be replaced with the real one."
    },
    "brand": null,
    "categories": [
      "unisex",
      "oriental"
    ],
    "family": "oriental",
    "images": [
      "/products/ph-saffron.webp",
      "/products/ph-saffron-b.webp"
    ],
    "variants": [
      {
        "size_ml": 30,
        "price": 500,
        "compare_at_price": null
      },
      {
        "size_ml": 50,
        "price": 730,
        "compare_at_price": null
      },
      {
        "size_ml": 100,
        "price": 1100,
        "compare_at_price": null
      }
    ],
    "discount_percent": null,
    "notes": null,
    "longevity": null,
    "sillage": null,
    "occasions": [],
    "is_bestseller": false,
    "is_new": true,
    "visible": true,
    "created_at": "2026-12-01T00:00:00.000Z",
    "source_url": null
  },
  {
    "id": "p012",
    "slug": "citrus-bloom",
    "name": {
      "ar": "سيتروس",
      "tr": "Narenciye",
      "en": "Citrus Bloom"
    },
    "description": {
      "ar": "سيتروس: وصف مؤقت — سيُستبدل بالوصف الحقيقي للعطر.",
      "tr": "Narenciye: geçici açıklama — gerçek açıklama ile değiştirilecek.",
      "en": "Citrus Bloom: placeholder description — will be replaced with the real one."
    },
    "brand": null,
    "categories": [
      "men",
      "unisex"
    ],
    "family": "fresh",
    "images": [
      "/products/ph-citrus.webp",
      "/products/ph-citrus-b.webp"
    ],
    "variants": [
      {
        "size_ml": 30,
        "price": 270,
        "compare_at_price": 360
      },
      {
        "size_ml": 50,
        "price": 390,
        "compare_at_price": 520
      },
      {
        "size_ml": 100,
        "price": 590,
        "compare_at_price": 790
      }
    ],
    "discount_percent": null,
    "notes": null,
    "longevity": null,
    "sillage": null,
    "occasions": [],
    "is_bestseller": false,
    "is_new": false,
    "visible": true,
    "created_at": "2026-12-04T00:00:00.000Z",
    "source_url": null
  },
  {
    "id": "p013",
    "slug": "leather-oud",
    "name": {
      "ar": "جلد وعود",
      "tr": "Deri & Oud",
      "en": "Leather & Oud"
    },
    "description": {
      "ar": "جلد وعود: وصف مؤقت — سيُستبدل بالوصف الحقيقي للعطر.",
      "tr": "Deri & Oud: geçici açıklama — gerçek açıklama ile değiştirilecek.",
      "en": "Leather & Oud: placeholder description — will be replaced with the real one."
    },
    "brand": null,
    "categories": [
      "men",
      "oud"
    ],
    "family": "woody",
    "images": [
      "/products/ph-leather.webp",
      "/products/ph-leather-b.webp"
    ],
    "variants": [
      {
        "size_ml": 30,
        "price": 540,
        "compare_at_price": null
      },
      {
        "size_ml": 50,
        "price": 780,
        "compare_at_price": null
      },
      {
        "size_ml": 100,
        "price": 1190,
        "compare_at_price": null
      }
    ],
    "discount_percent": null,
    "notes": null,
    "longevity": null,
    "sillage": null,
    "occasions": [],
    "is_bestseller": false,
    "is_new": false,
    "visible": true,
    "created_at": "2026-12-07T00:00:00.000Z",
    "source_url": null
  },
  {
    "id": "p014",
    "slug": "bakhoor",
    "name": {
      "ar": "بخور",
      "tr": "Buhur",
      "en": "Bakhoor"
    },
    "description": {
      "ar": "بخور: وصف مؤقت — سيُستبدل بالوصف الحقيقي للعطر.",
      "tr": "Buhur: geçici açıklama — gerçek açıklama ile değiştirilecek.",
      "en": "Bakhoor: placeholder description — will be replaced with the real one."
    },
    "brand": null,
    "categories": [
      "unisex",
      "oriental",
      "oud"
    ],
    "family": "oriental",
    "images": [
      "/products/ph-bakhoor.webp",
      "/products/ph-bakhoor-b.webp"
    ],
    "variants": [
      {
        "size_ml": 30,
        "price": 470,
        "compare_at_price": null
      },
      {
        "size_ml": 50,
        "price": 680,
        "compare_at_price": null
      },
      {
        "size_ml": 100,
        "price": 1030,
        "compare_at_price": null
      }
    ],
    "discount_percent": null,
    "notes": null,
    "longevity": null,
    "sillage": null,
    "occasions": [],
    "is_bestseller": false,
    "is_new": true,
    "visible": true,
    "created_at": "2026-12-10T00:00:00.000Z",
    "source_url": null
  }
];
