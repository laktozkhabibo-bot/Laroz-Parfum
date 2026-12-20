"use client";
import Link from "next/link";
import { useI18n } from "@/components/I18nProvider";

export default function NotFound() {
  const { locale, t } = useI18n();
  return (
    <div className="py-32 text-center">
      <p className="gold-text font-display text-7xl">404</p>
      <p className="font-display mt-4 text-3xl">{t("common.notFound")}</p>
      <Link href={`/${locale}/`} className="btn-gold mt-8 inline-block rounded-full px-7 py-3.5 font-semibold">
        {t("common.backHome")}
      </Link>
    </div>
  );
}
