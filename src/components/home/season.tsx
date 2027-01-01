"use client";

import Link from "next/link";
import { product, SEASON_PICKS } from "@/data/products";
import { season, type SEASONS } from "@/lib/fa";
import { useNow } from "@/lib/use-now";
import { ProductCard } from "../product-card";
import { Icon } from "../ui/icon";

/** What's in season today. The built page knows the season it was built in, and the browser puts it right. */
export function Season({ built }: { built: (typeof SEASONS)[number] }) {
  const now = useNow();
  const name = now ? season(now) : built;
  const [big, ...two] = SEASON_PICKS[name].map((slug) => product(slug)!);

  return (
    <div className="season">
      <div className="big">
        <ProductCard product={big} photo={big.wide} sizes="(min-width: 1344px) 737px, (min-width: 1000px) 56vw, 100vw" />
      </div>
      <div className="lead">
        <h2 id="season">{`گل‌های ${name}`}</h2>
        <p>گل‌هایی که فصلشان همین روزهاست.</p>
        <Link href="/shop" className="more">
          همه‌ی محصولات
          <Icon name="forward" />
        </Link>
      </div>
      <div className="two">
        {two.map((p) => (
          <ProductCard key={p.slug} product={p} sizes="(min-width: 1344px) 230px, (min-width: 1000px) 18vw, 48vw" />
        ))}
      </div>
    </div>
  );
}
