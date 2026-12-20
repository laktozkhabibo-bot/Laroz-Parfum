import type { Metadata } from "next";
import { getMessages } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import type { Locale } from "@/lib/types";
import { ShopView } from "@/components/ShopView";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const m = getMessages(locale as Locale);
  return pageMeta({ locale: locale as Locale, path: "shop", title: m.meta.shopTitle, description: m.meta.shopDesc });
}

export default async function ShopPage({ params }: Props) {
  const { locale } = await params;
  return <ShopView title={getMessages(locale as Locale).shop.title} />;
}
