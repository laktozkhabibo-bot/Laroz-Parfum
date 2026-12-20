import type { Metadata } from "next";
import { ClientProduct } from "@/components/ClientProduct";

// Product pages for perfumes added from the admin on this device (/p/?id=...)
export const metadata: Metadata = { title: "…" };

export default function ClientProductPage() {
  return <ClientProduct />;
}
