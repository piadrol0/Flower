"use client";

import Link from "next/link";
import { product, products } from "@/data/products";
import { useFavourites } from "@/lib/favourites";
import { useReady } from "@/lib/stored";
import { ProductCard } from "../product-card";

/** What was kept for later, or how to keep something and a few to begin with. */
export function Kept({ shelf = "shelf", suggestions = 4, heading }: { shelf?: string; suggestions?: number; heading?: "h2" | "h3" }) {
  const kept = useFavourites().map((s) => product(s)!);
  // The list is in the browser, so the built page can't know it.
  if (!useReady()) return <div className="min-h-[60svh]" aria-busy="true" />;

  const cards = (list: readonly (typeof products)[number][], h?: "h2" | "h3") => (
    <ul className={shelf}>
      {list.map((p) => (
        <li key={p.slug}>
          <ProductCard product={p} heading={h} />
        </li>
      ))}
    </ul>
  );
  if (kept.length) return cards(kept, heading);

  return (
    <>
      <p className="mb-5 max-w-[72ch] text-soft">هنوز چیزی ذخیره نکرده‌اید. با زدن نشان قلب روی هر محصول، آن را اینجا نگه می‌دارید.</p>
      <Link href="/shop" className="btn">
        دیدن محصولات
      </Link>
      {suggestions > 0 && (
        <section aria-labelledby="maybe" className="mt-(--gap)">
          <h2 id="maybe" className="mb-6">
            شاید این‌ها را بپسندید
          </h2>
          {cards(products.slice(0, suggestions))}
        </section>
      )}
    </>
  );
}
