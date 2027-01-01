import type { Metadata } from "next";
import { Kept } from "@/components/shop/kept";

export const metadata: Metadata = { title: "علاقه‌مندی‌ها" };

export default function AccountFavourites() {
  return (
    <>
      <h2 className="mb-4">علاقه‌مندی‌ها</h2>
      <Kept shelf="shelf shelf-three" suggestions={0} />
    </>
  );
}
