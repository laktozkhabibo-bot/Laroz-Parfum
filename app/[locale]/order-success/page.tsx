import type { Metadata } from "next";
import { getMessages } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import type { Locale } from "@/lib/types";
import { OrderSuccess } from "@/components/OrderSuccess";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const m = getMessages(locale as Locale);
  return pageMeta({ locale: locale as Locale, path: "order-success", title: m.meta.successTitle, description: m.success.subtitle });
}
export default function SuccessPage() {
  return <OrderSuccess />;
}
