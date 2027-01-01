import type { Metadata } from "next";
import { Kept } from "@/components/shop/kept";
import { Crumbs } from "@/components/ui/crumbs";

export const metadata: Metadata = { title: "علاقه‌مندی‌ها", description: "محصولاتی که ذخیره کرده‌اید.", robots: { index: false } };

export default function Favourites() {
  return (
    <div className="shell pb-(--gap)">
      <Crumbs here="علاقه‌مندی‌ها" />
      <div className="page-head">
        <div>
          <h1>علاقه‌مندی‌ها</h1>
          <p>محصولاتی که ذخیره کرده‌اید، در همین مرورگر می‌مانند.</p>
        </div>
      </div>
      <Kept heading="h2" />
    </div>
  );
}
