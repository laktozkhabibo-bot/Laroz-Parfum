# متجر عطور — نموذج عرض (Demo)

متجر ثابت (Next.js 15 + Tailwind + Motion) يُصدَّر إلى GitHub Pages. كل المحتوى موجود في HTML (SSG)، والسلة والطلبات ولوحة التحكم تعمل في المتصفح (localStorage).

## أين أعدّل؟

| ماذا | الملف |
|---|---|
| العطور: الأسماء، الأسعار، الأحجام، الأقسام، الصور | `data/products.ts` |
| صور العطور (WebP مربعة 1:1) | `public/products/` |
| الألوان، الشعار، صورة الواجهة الرئيسية | `theme.ts` (+ `public/brand/`, `public/hero/`) |
| رقم واتساب، العنوان، رسوم الشحن، وضع العرض (noindex) | `site.config.ts` |
| النصوص بالعربية / التركية / الإنجليزية | `messages/ar.json`, `messages/tr.json`, `messages/en.json` |
| أيقونة المتصفح | `app/icon.svg` |
| صور الخلفيات في الصفحات الداخلية (من Unsplash، رخصة مجانية للاستخدام التجاري) | `public/photos/` |

## أوامر

```bash
npm install
npm run dev            # تطوير محلي → http://localhost:3000/ar
npm run build          # تصدير ثابت إلى out/ (يولّد صور المعاينة og أولاً)
npm run import:laroz   # استيراد المنتجات من الموقع الحالي (Playwright)
```

- لوحة التحكم: `/admin` — كلمة المرور التجريبية من `NEXT_PUBLIC_ADMIN_PASSWORD` (الافتراضية `laroz2026`).
- النشر: `.github/workflows/deploy.yml` يبني وينشر على Pages عند كل push.
