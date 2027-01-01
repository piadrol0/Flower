import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopBrowser, ShopStill } from "@/components/shop/browser";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "محصولات",
  description: "دسته‌گل، گلدان و سبد گل برای تولد، سالگرد، تبریک، تشکر و همدردی. بر اساس مناسبت، رنگ و قیمت انتخاب کنید.",
};

export default function Shop() {
  return (
    <Suspense fallback={<ShopStill products={products} />}>
      <ShopBrowser />
    </Suspense>
  );
}
