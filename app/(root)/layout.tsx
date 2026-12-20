import "../globals.css";
import { fontVars } from "@/lib/fonts";
import { bootScript, themeCss } from "@/lib/head";
import { site } from "@/site.config";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(site.url + "/"),
  title: site.name,
  robots: { index: false, follow: false },
};

// Root layout for "/" (redirect) and "/admin" (dashboard).
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={fontVars} suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss }} />
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
