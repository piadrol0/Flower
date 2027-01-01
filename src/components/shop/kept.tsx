"use client";

import Link from "next/link";
import { product, products } from "@/data/products";
import { useFavourites } from "@/lib/favourites";
import { useReady } from "@/lib/stored";
import { ProductCard } from "../product-card";

/** What was kept for later, or how to keep something and a few to begin with. */
export function Kept({ narrow = false, suggestions = 4, heading }: { /** Beside the menu of the account. */ narrow?: boolean; suggestions?: number; heading?: "h2" | "h3" }) {
  const kept = useFavourites().map((s) => product(s)!);
  // The list is in the browser, so the built page can't know it.
  if (!useReady()) return <div className="min-h-[60svh]" aria-busy="true" />;

  const cards = (list: readonly (typeof products)[number][], h?: "h2" | "h3") => (
    <ul className={narrow ? "cards" : "cards cards-four"}>
      {list.map((p) => (
        <li key={p.slug}>
          <ProductCard product={p} heading={h} sizes="(min-width: 1344px) 302px, (min-width: 1000px) 23vw, 48vw" />
        </li>
      ))}
    </ul>
  );
  if (kept.length) return cards(kept, heading);

  return (
    <>
      <p className="mb-6 max-w-[62ch]">هنوز چیزی ذخیره نکرده‌اید. با زدن نشان قلب روی هر محصول، آن را اینجا نگه می‌دارید.</p>
      <Link href="/shop" className="btn">
        دیدن محصولات
      </Link>
      {suggestions > 0 && (
        <section aria-labelledby="maybe" className="section">
          <h2 id="maybe" className="mb-6">
            شاید این‌ها را بپسندید
          </h2>
          {cards(products.slice(0, suggestions))}
        </section>
      )}
    </>
  );
}
