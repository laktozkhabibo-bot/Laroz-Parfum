import type { Metadata } from "next";
import { getMessages } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import type { Locale } from "@/lib/types";
import { Checkout } from "@/components/Checkout";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const m = getMessages(locale as Locale);
  return pageMeta({ locale: locale as Locale, path: "checkout", title: m.meta.cartTitle, description: m.meta.homeDesc });
}
export default function CheckoutPage() {
  return <Checkout />;
}
