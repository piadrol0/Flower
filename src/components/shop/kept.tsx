"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { product, products } from "@/data/products";
import { useFavourites } from "@/lib/favourites";
import { useNow } from "@/lib/use-now";
import { PageHead } from "../page-head";
import { ProductCard } from "../product-card";

export function Kept() {
  const slugs = useFavourites();
  // The list is in the browser, so the first answer from the server can't know it.
  const ready = useNow() !== null;
  const kept = slugs.map((s) => product(s)!);
  const shown = kept.length ? kept : products.slice(0, 4);

  return (
    <>
      <PageHead title="علاقه‌مندی‌ها">
        <p className="lede mt-3 max-w-[40ch]">{kept.length ? "دسته‌گل‌هایی که ذخیره کرده‌اید، در همین مرورگر می‌مانند." : "با زدن نشان قلب روی هر دسته‌گل، آن را اینجا ذخیره می‌کنید."}</p>
      </PageHead>
      <section aria-labelledby="kept" className="shell pt-8 pb-20 lg:pb-28" aria-busy={!ready}>
        <h2 id="kept" className={kept.length ? "sr-only" : "t-2 mb-8"}>
          {kept.length ? "دسته‌گل‌های ذخیره‌شده" : "شاید این‌ها را بپسندید"}
        </h2>
        <ul className="shelf">
          {shown.map((p, i) => (
            <li key={p.slug} className={!kept.length && i === 3 ? "lg:hidden" : undefined}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
        <Link href="/shop" className="btn btn-line mt-12">
          همه‌ی محصولات
          <ArrowLeft aria-hidden />
        </Link>
      </section>
    </>
  );
}
