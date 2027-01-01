import type { Metadata } from "next";
import { Receipt } from "@/components/checkout/receipt";

export const metadata: Metadata = { title: "سفارش شما", robots: { index: false } };

export default function OrderPage() {
  return <Receipt />;
}
