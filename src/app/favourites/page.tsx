import type { Metadata } from "next";
import { Kept } from "@/components/shop/kept";

export const metadata: Metadata = { title: "علاقه‌مندی‌ها", description: "دسته‌گل‌هایی که ذخیره کرده‌اید.", robots: { index: false } };

export default function Favourites() {
  return <Kept />;
}
