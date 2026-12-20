/**
 * Imported from https://larozparfum.com on 2026-12-20 (scripts/import-laroz.ts).
 * Empty fields (notes, family, longevity…) were not available on the site.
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
    "id": "lrz-12",
    "slug": "tha-collector",
    "name": {
      "ar": "ذا كوليكتر عتيج",
      "tr": "Tha Collector",
      "en": "Tha Collector"
    },
    "description": {
      "ar": "بكج ذا كولكتر من عتيجمكونات البكج :\n1- عطر ذا كوليكتور اصدار محدود - 200 مل\n- مقدمة العطر: زهر البرتقال، نبات العبقة- قلب العطر: عنبر، فانيلا- قاعدة العطر: نجيل الهند، أخشاب نادرة، مسك\n2- عطر ذا كوليكتور عود - 200 مل\n- مقدمة العطر: زعفران، اليوسفي، برتقال، برغموت، الكاسيس، البيتيتغرين- قلب العطر: الفاوانيا، سويد ابيض، ليذر، ياسمين، اوراق البنفسج، ورد- قاعدة العطر: عود، الأمبروكسان، خشب الأرز من فيرجينيا، باتشولي، نجيل الهند، مسك",
      "tr": "بكج ذا كولكتر من عتيجمكونات البكج :\n1- عطر ذا كوليكتور اصدار محدود - 200 مل\n- مقدمة العطر: زهر البرتقال، نبات العبقة- قلب العطر: عنبر، فانيلا- قاعدة العطر: نجيل الهند، أخشاب نادرة، مسك\n2- عطر ذا كوليكتور عود - 200 مل\n- مقدمة العطر: زعفران، اليوسفي، برتقال، برغموت، الكاسيس، البيتيتغرين- قلب العطر: الفاوانيا، سويد ابيض، ليذر، ياسمين، اوراق البنفسج، ورد- قاعدة العطر: عود، الأمبروكسان، خشب الأرز من فيرجينيا، باتشولي، نجيل الهند، مسك",
      "en": "بكج ذا كولكتر من عتيجمكونات البكج :\n1- عطر ذا كوليكتور اصدار محدود - 200 مل\n- مقدمة العطر: زهر البرتقال، نبات العبقة- قلب العطر: عنبر، فانيلا- قاعدة العطر: نجيل الهند، أخشاب نادرة، مسك\n2- عطر ذا كوليكتور عود - 200 مل\n- مقدمة العطر: زعفران، اليوسفي، برتقال، برغموت، الكاسيس، البيتيتغرين- قلب العطر: الفاوانيا، سويد ابيض، ليذر، ياسمين، اوراق البنفسج، ورد- قاعدة العطر: عود، الأمبروكسان، خشب الأرز من فيرجينيا، باتشولي، نجيل الهند، مسك"
    },
    "brand": "عتيج ـ Ateej",
    "categories": [],
    "family": null,
    "images": [
      "/products/tha-collector-1.webp"
    ],
    "variants": [
      {
        "size_ml": 200,
        "price": 7000,
        "compare_at_price": null
      }
    ],
    "discount_percent": null,
    "notes": null,
    "longevity": null,
    "sillage": null,
    "occasions": [],
    "is_bestseller": true,
    "is_new": true,
    "visible": true,
    "created_at": "2026-02-12T00:00:00.000Z",
    "source_url": "https://larozparfum.com/products/ذا-كوليكتر-عتيج-ـ-tha-collector"
  },
  {
    "id": "lrz-11",
    "slug": "laroz-11",
    "name": {
      "ar": "ماهر بلاك",
      "tr": "ماهر بلاك",
      "en": "ماهر بلاك"
    },
    "description": {
      "ar": "عطر ماهر… ليس مجرد رائحة، بل حكاية تُروى على مهل، ونغمة تُعزف بثقة، وحضور يسبق الخطوات.\n\nفي اللحظة الأولى، يهمس ماهر بانتعاشٍ أنيق، كنسمة صباحٍ تلامس الروح قبل الحواس. تتفتح نوتاته برقيٍّ هادئ، فتمنحك شعورًا بالنقاء والثقة، وكأنك ترتدي هالةً من الضوء لا تُرى… لكنها تُحَسّ.\n\nثم يبدأ القلب بالخفقان؛ دفءٌ متوازن ينساب بسلاسة، يجمع بين القوة والنعومة في تناغمٍ ساحر. هنا تكمن شخصية ماهر: عطرٌ يعرف كيف يكون جريئًا دون صخب، وفخمًا دون مبالغة.\n\nأما القاعدة… فهي الوعد الذي لا يخلفه. عمقٌ ثابت، أثرٌ يدوم، وبصمةٌ تبقى في الذاكرة حتى بعد الغياب. إنه العطر الذي يختصر الحضور في كلمة واحدة: تميّز.\nمكونات العطر:افتتاحية العطر الفلفل الأسود, الفلفل الوردي و الزعفران; قلب العطر زيت الكاد, اللابدانوم, بلسم غرجان و الراوند; قاعدة العطر تتكون من الجلود, خشب الأرز, أخشاب الغاياك, الباتشولي, الطحالب و المسك.\nماهر… لأنك لا تبحث عن عطرٍ عابر، بل عن توقيعٍ يعبّر",
      "tr": "عطر ماهر… ليس مجرد رائحة، بل حكاية تُروى على مهل، ونغمة تُعزف بثقة، وحضور يسبق الخطوات.\n\nفي اللحظة الأولى، يهمس ماهر بانتعاشٍ أنيق، كنسمة صباحٍ تلامس الروح قبل الحواس. تتفتح نوتاته برقيٍّ هادئ، فتمنحك شعورًا بالنقاء والثقة، وكأنك ترتدي هالةً من الضوء لا تُرى… لكنها تُحَسّ.\n\nثم يبدأ القلب بالخفقان؛ دفءٌ متوازن ينساب بسلاسة، يجمع بين القوة والنعومة في تناغمٍ ساحر. هنا تكمن شخصية ماهر: عطرٌ يعرف كيف يكون جريئًا دون صخب، وفخمًا دون مبالغة.\n\nأما القاعدة… فهي الوعد الذي لا يخلفه. عمقٌ ثابت، أثرٌ يدوم، وبصمةٌ تبقى في الذاكرة حتى بعد الغياب. إنه العطر الذي يختصر الحضور في كلمة واحدة: تميّز.\nمكونات العطر:افتتاحية العطر الفلفل الأسود, الفلفل الوردي و الزعفران; قلب العطر زيت الكاد, اللابدانوم, بلسم غرجان و الراوند; قاعدة العطر تتكون من الجلود, خشب الأرز, أخشاب الغاياك, الباتشولي, الطحالب و المسك.\nماهر… لأنك لا تبحث عن عطرٍ عابر، بل عن توقيعٍ يعبّر",
      "en": "عطر ماهر… ليس مجرد رائحة، بل حكاية تُروى على مهل، ونغمة تُعزف بثقة، وحضور يسبق الخطوات.\n\nفي اللحظة الأولى، يهمس ماهر بانتعاشٍ أنيق، كنسمة صباحٍ تلامس الروح قبل الحواس. تتفتح نوتاته برقيٍّ هادئ، فتمنحك شعورًا بالنقاء والثقة، وكأنك ترتدي هالةً من الضوء لا تُرى… لكنها تُحَسّ.\n\nثم يبدأ القلب بالخفقان؛ دفءٌ متوازن ينساب بسلاسة، يجمع بين القوة والنعومة في تناغمٍ ساحر. هنا تكمن شخصية ماهر: عطرٌ يعرف كيف يكون جريئًا دون صخب، وفخمًا دون مبالغة.\n\nأما القاعدة… فهي الوعد الذي لا يخلفه. عمقٌ ثابت، أثرٌ يدوم، وبصمةٌ تبقى في الذاكرة حتى بعد الغياب. إنه العطر الذي يختصر الحضور في كلمة واحدة: تميّز.\nمكونات العطر:افتتاحية العطر الفلفل الأسود, الفلفل الوردي و الزعفران; قلب العطر زيت الكاد, اللابدانوم, بلسم غرجان و الراوند; قاعدة العطر تتكون من الجلود, خشب الأرز, أخشاب الغاياك, الباتشولي, الطحالب و المسك.\nماهر… لأنك لا تبحث عن عطرٍ عابر، بل عن توقيعٍ يعبّر"
    },
    "brand": null,
    "categories": [],
    "family": null,
    "images": [
      "/products/laroz-11-1.webp"
    ],
    "variants": [
      {
        "size_ml": 100,
        "price": 2000,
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
    "created_at": "2026-02-11T00:00:00.000Z",
    "source_url": "https://larozparfum.com/products/ماهر-بلاك"
  },
  {
    "id": "lrz-10",
    "slug": "laroz-10",
    "name": {
      "ar": "احلام العرب",
      "tr": "احلام العرب",
      "en": "احلام العرب"
    },
    "description": {
      "ar": "عطر احلام العرب من ارض الزعفران مع دودران",
      "tr": "عطر احلام العرب من ارض الزعفران مع دودران",
      "en": "عطر احلام العرب من ارض الزعفران مع دودران"
    },
    "brand": "ارض الزعفران ـ Ard Al Zaafaran",
    "categories": [
      "oriental"
    ],
    "family": null,
    "images": [
      "/products/laroz-10-1.webp"
    ],
    "variants": [
      {
        "size_ml": 0,
        "price": 2000,
        "compare_at_price": null
      }
    ],
    "discount_percent": null,
    "notes": null,
    "longevity": null,
    "sillage": null,
    "occasions": [],
    "is_bestseller": true,
    "is_new": true,
    "visible": true,
    "created_at": "2026-02-10T00:00:00.000Z",
    "source_url": "https://larozparfum.com/products/احلام-العرب"
  },
  {
    "id": "lrz-9",
    "slug": "ehsas-khas",
    "name": {
      "ar": "أحساس خاص",
      "tr": "Ehsas Khas",
      "en": "Ehsas Khas"
    },
    "description": {
      "ar": "يجسد شعوراً فريداً، عطر شرقي تابلي دافئ. يمزج هذا العطر بين نضارة التوابل مع عمق العود وقاعدة دافئة من العنبر والفانيليا. يفتتح العطر بنفحات حارة من التوابل، تليها طبقات من الورد والعود، ليستقر على قاعدة عنبرية حلوة ودافئة",
      "tr": "يجسد شعوراً فريداً، عطر شرقي تابلي دافئ. يمزج هذا العطر بين نضارة التوابل مع عمق العود وقاعدة دافئة من العنبر والفانيليا. يفتتح العطر بنفحات حارة من التوابل، تليها طبقات من الورد والعود، ليستقر على قاعدة عنبرية حلوة ودافئة",
      "en": "يجسد شعوراً فريداً، عطر شرقي تابلي دافئ. يمزج هذا العطر بين نضارة التوابل مع عمق العود وقاعدة دافئة من العنبر والفانيليا. يفتتح العطر بنفحات حارة من التوابل، تليها طبقات من الورد والعود، ليستقر على قاعدة عنبرية حلوة ودافئة"
    },
    "brand": null,
    "categories": [],
    "family": null,
    "images": [
      "/products/ehsas-khas-1.webp"
    ],
    "variants": [
      {
        "size_ml": 100,
        "price": 2660,
        "compare_at_price": 3800
      }
    ],
    "discount_percent": null,
    "notes": null,
    "longevity": null,
    "sillage": null,
    "occasions": [],
    "is_bestseller": true,
    "is_new": true,
    "visible": true,
    "created_at": "2026-02-09T00:00:00.000Z",
    "source_url": "https://larozparfum.com/products/أحساس-خاص-ehsas-khas"
  },
  {
    "id": "lrz-8",
    "slug": "cambodian-oud",
    "name": {
      "ar": "دهن العود كمبودي",
      "tr": "Cambodian Oud",
      "en": "Cambodian Oud"
    },
    "description": {
      "ar": "عطر صُمم ليجسد الفخامة والرقي في كل نفحة، حيث تمتزج المكونات المختارة بعناية لتمنحك تجربة عطرية غنية تدوم طوال اليوم. يبدأ العطر بنفحات جذابة تترك انطباعًا أوليًا قويًا، ثم يتطور إلى قلب متوازن يعكس الأناقة والدفء، ويستقر على قاعدة عميقة تمنح ثباتًا وفوحانًا مميزين. خيار مثالي لأصحاب الذوق الرفيع الباحثين عن التميز والحضور اللافت في كل مناسبة.",
      "tr": "A fragrance crafted to embody luxury and sophistication in every spray. Carefully selected notes blend harmoniously to create a rich scent experience that lasts all day. It opens with captivating top notes that leave a powerful first impression, evolves into a refined and warm heart, and settles into a deep base that ensures remarkable longevity and projection. An ideal choice for those who appreciate elegance, distinction, and a memorable presence.",
      "en": "A fragrance crafted to embody luxury and sophistication in every spray. Carefully selected notes blend harmoniously to create a rich scent experience that lasts all day. It opens with captivating top notes that leave a powerful first impression, evolves into a refined and warm heart, and settles into a deep base that ensures remarkable longevity and projection. An ideal choice for those who appreciate elegance, distinction, and a memorable presence."
    },
    "brand": "عبدالصمد القرشي ـ  Abdul Samad Al Qurashi",
    "categories": [],
    "family": null,
    "images": [
      "/products/cambodian-oud-1.webp"
    ],
    "variants": [
      {
        "size_ml": 0,
        "price": 70,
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
    "created_at": "2026-02-08T00:00:00.000Z",
    "source_url": "https://larozparfum.com/products/دهن-العود-كمبودي"
  },
  {
    "id": "lrz-7",
    "slug": "wisper",
    "name": {
      "ar": "ويسبر",
      "tr": "Wisper",
      "en": "Wisper"
    },
    "description": {
      "ar": "عطر صُمم ليجسد الفخامة والرقي في كل نفحة، حيث تمتزج المكونات المختارة بعناية لتمنحك تجربة عطرية غنية تدوم طوال اليوم. يبدأ العطر بنفحات جذابة تترك انطباعًا أوليًا قويًا، ثم يتطور إلى قلب متوازن يعكس الأناقة والدفء، ويستقر على قاعدة عميقة تمنح ثباتًا وفوحانًا مميزين. خيار مثالي لأصحاب الذوق الرفيع الباحثين عن التميز والحضور اللافت في كل مناسبة.",
      "tr": "A fragrance crafted to embody luxury and sophistication in every spray. Carefully selected notes blend harmoniously to create a rich scent experience that lasts all day. It opens with captivating top notes that leave a powerful first impression, evolves into a refined and warm heart, and settles into a deep base that ensures remarkable longevity and projection. An ideal choice for those who appreciate elegance, distinction, and a memorable presence.",
      "en": "A fragrance crafted to embody luxury and sophistication in every spray. Carefully selected notes blend harmoniously to create a rich scent experience that lasts all day. It opens with captivating top notes that leave a powerful first impression, evolves into a refined and warm heart, and settles into a deep base that ensures remarkable longevity and projection. An ideal choice for those who appreciate elegance, distinction, and a memorable presence."
    },
    "brand": "أجمل ـ AJMAL",
    "categories": [
      "unisex",
      "men"
    ],
    "family": null,
    "images": [
      "/products/wisper-1.webp"
    ],
    "variants": [
      {
        "size_ml": 0,
        "price": 9,
        "compare_at_price": null
      }
    ],
    "discount_percent": null,
    "notes": null,
    "longevity": null,
    "sillage": null,
    "occasions": [],
    "is_bestseller": true,
    "is_new": true,
    "visible": true,
    "created_at": "2026-02-07T00:00:00.000Z",
    "source_url": "https://larozparfum.com/products/ويسبر"
  },
  {
    "id": "lrz-6",
    "slug": "royal-oud",
    "name": {
      "ar": "عود ملكي",
      "tr": "Royal Oud",
      "en": "Royal Oud"
    },
    "description": {
      "ar": "عطر صُمم ليجسد الفخامة والرقي في كل نفحة، حيث تمتزج المكونات المختارة بعناية لتمنحك تجربة عطرية غنية تدوم طوال اليوم. يبدأ العطر بنفحات جذابة تترك انطباعًا أوليًا قويًا، ثم يتطور إلى قلب متوازن يعكس الأناقة والدفء، ويستقر على قاعدة عميقة تمنح ثباتًا وفوحانًا مميزين. خيار مثالي لأصحاب الذوق الرفيع الباحثين عن التميز والحضور اللافت في كل مناسبة.",
      "tr": "A fragrance crafted to embody luxury and sophistication in every spray. Carefully selected notes blend harmoniously to create a rich scent experience that lasts all day. It opens with captivating top notes that leave a powerful first impression, evolves into a refined and warm heart, and settles into a deep base that ensures remarkable longevity and projection. An ideal choice for those who appreciate elegance, distinction, and a memorable presence.",
      "en": "A fragrance crafted to embody luxury and sophistication in every spray. Carefully selected notes blend harmoniously to create a rich scent experience that lasts all day. It opens with captivating top notes that leave a powerful first impression, evolves into a refined and warm heart, and settles into a deep base that ensures remarkable longevity and projection. An ideal choice for those who appreciate elegance, distinction, and a memorable presence."
    },
    "brand": null,
    "categories": [
      "men"
    ],
    "family": null,
    "images": [
      "/products/royal-oud-1.webp"
    ],
    "variants": [
      {
        "size_ml": 0,
        "price": 100,
        "compare_at_price": 200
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
    "created_at": "2026-02-06T00:00:00.000Z",
    "source_url": "https://larozparfum.com/products/عود-ملكي"
  },
  {
    "id": "lrz-5",
    "slug": "la-yuqawam",
    "name": {
      "ar": "لا يوكم",
      "tr": "La Yuqawam",
      "en": "La Yuqawam"
    },
    "description": {
      "ar": "عطر صُمم ليجسد الفخامة والرقي في كل نفحة، حيث تمتزج المكونات المختارة بعناية لتمنحك تجربة عطرية غنية تدوم طوال اليوم. يبدأ العطر بنفحات جذابة تترك انطباعًا أوليًا قويًا، ثم يتطور إلى قلب متوازن يعكس الأناقة والدفء، ويستقر على قاعدة عميقة تمنح ثباتًا وفوحانًا مميزين. خيار مثالي لأصحاب الذوق الرفيع الباحثين عن التميز والحضور اللافت في كل مناسبة.",
      "tr": "A fragrance crafted to embody luxury and sophistication in every spray. Carefully selected notes blend harmoniously to create a rich scent experience that lasts all day. It opens with captivating top notes that leave a powerful first impression, evolves into a refined and warm heart, and settles into a deep base that ensures remarkable longevity and projection. An ideal choice for those who appreciate elegance, distinction, and a memorable presence.",
      "en": "A fragrance crafted to embody luxury and sophistication in every spray. Carefully selected notes blend harmoniously to create a rich scent experience that lasts all day. It opens with captivating top notes that leave a powerful first impression, evolves into a refined and warm heart, and settles into a deep base that ensures remarkable longevity and projection. An ideal choice for those who appreciate elegance, distinction, and a memorable presence."
    },
    "brand": "الرصاصي ـ Rasasi",
    "categories": [
      "oriental",
      "men"
    ],
    "family": null,
    "images": [
      "/products/la-yuqawam-1.webp"
    ],
    "variants": [
      {
        "size_ml": 0,
        "price": 10.5,
        "compare_at_price": 15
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
    "created_at": "2026-02-05T00:00:00.000Z",
    "source_url": "https://larozparfum.com/products/لا-يوكم"
  },
  {
    "id": "lrz-4",
    "slug": "shaghaf-oud",
    "name": {
      "ar": "شغف عود",
      "tr": "Shaghaf Oud",
      "en": "Shaghaf Oud"
    },
    "description": {
      "ar": "عطر صُمم ليجسد الفخامة والرقي في كل نفحة، حيث تمتزج المكونات المختارة بعناية لتمنحك تجربة عطرية غنية تدوم طوال اليوم. يبدأ العطر بنفحات جذابة تترك انطباعًا أوليًا قويًا، ثم يتطور إلى قلب متوازن يعكس الأناقة والدفء، ويستقر على قاعدة عميقة تمنح ثباتًا وفوحانًا مميزين. خيار مثالي لأصحاب الذوق الرفيع الباحثين عن التميز والحضور اللافت في كل مناسبة.",
      "tr": "A fragrance crafted to embody luxury and sophistication in every spray. Carefully selected notes blend harmoniously to create a rich scent experience that lasts all day. It opens with captivating top notes that leave a powerful first impression, evolves into a refined and warm heart, and settles into a deep base that ensures remarkable longevity and projection. An ideal choice for those who appreciate elegance, distinction, and a memorable presence.",
      "en": "A fragrance crafted to embody luxury and sophistication in every spray. Carefully selected notes blend harmoniously to create a rich scent experience that lasts all day. It opens with captivating top notes that leave a powerful first impression, evolves into a refined and warm heart, and settles into a deep base that ensures remarkable longevity and projection. An ideal choice for those who appreciate elegance, distinction, and a memorable presence."
    },
    "brand": "العز للعود ـ ALEZZ OUD",
    "categories": [
      "men"
    ],
    "family": null,
    "images": [
      "/products/shaghaf-oud-1.webp"
    ],
    "variants": [
      {
        "size_ml": 0,
        "price": 800,
        "compare_at_price": null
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
    "created_at": "2026-02-04T00:00:00.000Z",
    "source_url": "https://larozparfum.com/products/شغف-عود"
  },
  {
    "id": "lrz-3",
    "slug": "interlude",
    "name": {
      "ar": "إنترلود",
      "tr": "Interlude",
      "en": "Interlude"
    },
    "description": {
      "ar": "عطر صُمم ليجسد الفخامة والرقي في كل نفحة، حيث تمتزج المكونات المختارة بعناية لتمنحك تجربة عطرية غنية تدوم طوال اليوم. يبدأ العطر بنفحات جذابة تترك انطباعًا أوليًا قويًا، ثم يتطور إلى قلب متوازن يعكس الأناقة والدفء، ويستقر على قاعدة عميقة تمنح ثباتًا وفوحانًا مميزين. خيار مثالي لأصحاب الذوق الرفيع الباحثين عن التميز والحضور اللافت في كل مناسبة.",
      "tr": "A fragrance crafted to embody luxury and sophistication in every spray. Carefully selected notes blend harmoniously to create a rich scent experience that lasts all day. It opens with captivating top notes that leave a powerful first impression, evolves into a refined and warm heart, and settles into a deep base that ensures remarkable longevity and projection. An ideal choice for those who appreciate elegance, distinction, and a memorable presence.",
      "en": "A fragrance crafted to embody luxury and sophistication in every spray. Carefully selected notes blend harmoniously to create a rich scent experience that lasts all day. It opens with captivating top notes that leave a powerful first impression, evolves into a refined and warm heart, and settles into a deep base that ensures remarkable longevity and projection. An ideal choice for those who appreciate elegance, distinction, and a memorable presence."
    },
    "brand": "لافيرن ـ LAVERNE",
    "categories": [
      "unisex"
    ],
    "family": null,
    "images": [
      "/products/interlude-1.webp"
    ],
    "variants": [
      {
        "size_ml": 0,
        "price": 297.5,
        "compare_at_price": 350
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
    "created_at": "2026-02-03T00:00:00.000Z",
    "source_url": "https://larozparfum.com/products/إنترلود"
  },
  {
    "id": "lrz-2",
    "slug": "ramaq",
    "name": {
      "ar": "رماق",
      "tr": "Ramaq",
      "en": "Ramaq"
    },
    "description": {
      "ar": "عطر صُمم ليجسد الفخامة والرقي في كل نفحة، حيث تمتزج المكونات المختارة بعناية لتمنحك تجربة عطرية غنية تدوم طوال اليوم. يبدأ العطر بنفحات جذابة تترك انطباعًا أوليًا قويًا، ثم يتطور إلى قلب متوازن يعكس الأناقة والدفء، ويستقر على قاعدة عميقة تمنح ثباتًا وفوحانًا مميزين. خيار مثالي لأصحاب الذوق الرفيع الباحثين عن التميز والحضور اللافت في كل مناسبة.",
      "tr": "A fragrance crafted to embody luxury and sophistication in every spray. Carefully selected notes blend harmoniously to create a rich scent experience that lasts all day. It opens with captivating top notes that leave a powerful first impression, evolves into a refined and warm heart, and settles into a deep base that ensures remarkable longevity and projection. An ideal choice for those who appreciate elegance, distinction, and a memorable presence.",
      "en": "A fragrance crafted to embody luxury and sophistication in every spray. Carefully selected notes blend harmoniously to create a rich scent experience that lasts all day. It opens with captivating top notes that leave a powerful first impression, evolves into a refined and warm heart, and settles into a deep base that ensures remarkable longevity and projection. An ideal choice for those who appreciate elegance, distinction, and a memorable presence."
    },
    "brand": "دخون الاماراتية ـ دخوني DKHOON ELEMAIRAT",
    "categories": [
      "oriental"
    ],
    "family": null,
    "images": [
      "/products/ramaq-1.webp"
    ],
    "variants": [
      {
        "size_ml": 0,
        "price": 451,
        "compare_at_price": 550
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
    "created_at": "2026-02-02T00:00:00.000Z",
    "source_url": "https://larozparfum.com/products/رماق"
  }
];
