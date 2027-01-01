import type { Metadata } from "next";
import { Suspense } from "react";
import { Shop, ShopBrowser } from "@/components/shop/browser";
import { NO_FILTER } from "@/lib/shop-filter";

export const metadata: Metadata = {
  title: "محصولات",
  description: "دسته‌گل، گلدان و سبد گل برای تولد، سالگرد، تبریک، تشکر و همدردی. بر اساس مناسبت، رنگ و قیمت انتخاب کنید.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<Shop filter={NO_FILTER} />}>
      <ShopBrowser />
    </Suspense>
  );
}
