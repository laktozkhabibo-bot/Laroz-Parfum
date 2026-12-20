import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { fontVars } from "@/lib/fonts";
import { bootScript, themeCss } from "@/lib/head";
import { dir, getMessages, isLocale, locales, ogLocale } from "@/lib/i18n";
import { site } from "@/site.config";
import { theme } from "@/theme";
import type { Locale } from "@/lib/types";
import { I18nProvider } from "@/components/I18nProvider";
import { MotionProvider } from "@/components/MotionProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { CartDrawer } from "@/components/CartDrawer";
import { BackToTop } from "@/components/BackToTop";
import { WhatsAppFab } from "@/components/WhatsAppFab";

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = { themeColor: theme.colors.night, width: "device-width", initialScale: 1, viewportFit: "cover" };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = (isLocale(locale) ? locale : "ar") as Locale;
  return {
    metadataBase: new URL(site.url + "/"),
    title: { template: `%s | ${l === "ar" ? site.nameAr : site.name}`, default: l === "ar" ? site.nameAr : site.name },
    applicationName: site.name,
    robots: site.isDemo ? { index: false, follow: false, googleBot: { index: false, follow: false } } : { index: true, follow: true },
    openGraph: { siteName: l === "ar" ? site.nameAr : site.name, locale: ogLocale[l], type: "website" },
    twitter: { card: "summary_large_image" },
    formatDetection: { telephone: false },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = getMessages(locale);
  return (
    <html lang={locale} dir={dir(locale)} className={fontVars} suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss }} />
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}.img-fade{opacity:1!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-dvh">
        <I18nProvider locale={locale} messages={messages}>
          <MotionProvider>
            <AnnouncementBar locale={locale} />
            <Header />
            <main id="main">{children}</main>
            <Footer locale={locale} />
            <CartDrawer />
            <WhatsAppFab />
            <BackToTop />
          </MotionProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
