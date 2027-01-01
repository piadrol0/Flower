"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { photos, type Product } from "@/data/products";
import { cart } from "@/lib/cart";
import { money } from "@/lib/fa";
import { toast } from "@/lib/toast";
import { Favourite } from "./favourite";
import { Photo } from "./photo";
import { useLook } from "./quick-look";
import { Icon } from "./ui/icon";

type Props = { product: Product; sizes?: string; eager?: boolean; heading?: "h2" | "h3" };

export function ProductCard({ product: p, sizes = "(min-width: 1081px) 300px, (min-width: 600px) 32vw, 46vw", eager, heading: H = "h3" }: Props) {
  const look = useLook();
  return (
    <article className="item">
      <div className="relative">
        <Photo name={photos(p.slug)[0]} alt="" sizes={sizes} eager={eager} />
        <button type="button" onClick={() => look(p.slug)} className="item-look" aria-label={`نگاه سریع به «${p.name}»`}>
          نگاه سریع
        </button>
      </div>
      <H>
        <Link href={`/shop/${p.slug}`} className="item-link">
          {p.name}
        </Link>
      </H>
      <p className="item-kind">{p.kindOf}</p>
      <div className="item-foot">
        <p>{money(p.prices.m)}</p>
        <QuickAdd product={p} />
      </div>
      <Favourite slug={p.slug} name={p.name} className="item-heart" />
    </article>
  );
}

/** Puts the middle size in the basket without leaving the page. */
function QuickAdd({ product: p }: { product: Product }) {
  const [added, setAdded] = useState(false);
  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1600);
    return () => clearTimeout(t);
  }, [added]);

  return (
    <button
      type="button"
      data-added={added ? "" : undefined}
      onClick={() => {
        cart.addProduct(p.slug, "m");
        setAdded(true);
        toast(`«${p.name}» به سبد اضافه شد`, "cart");
      }}
      className="item-add"
      aria-label={`افزودن «${p.name}»، اندازه‌ی متوسط، به سبد`}
    >
      <Icon name={added ? "check" : "plus"} />
    </button>
  );
}
