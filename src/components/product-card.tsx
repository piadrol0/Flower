"use client";

import { Check, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, ViewTransition } from "react";
import { photos, type Product } from "@/data/products";
import { cart } from "@/lib/cart";
import { money } from "@/lib/fa";
import { image } from "@/lib/images";
import { toast } from "@/lib/toast";
import { Favourite } from "./favourite";
import { Photo } from "./photo";
import { useLook } from "./quick-look";

type Props = { product: Product; sizes?: string; eager?: boolean; heading?: "h2" | "h3" };

export function ProductCard({ product: p, sizes = "(min-width: 75rem) 24rem, (min-width: 64rem) 30vw, 46vw", eager, heading: H = "h3" }: Props) {
  const look = useLook();
  // The closer photo is only fetched for a mouse that has come near.
  const [near, setNear] = useState(false);

  return (
    <article className="card item">
      <div className="relative" onPointerEnter={(e) => e.pointerType === "mouse" && setNear(true)}>
        <Link href={`/shop/${p.slug}`} tabIndex={-1} aria-hidden className="block">
          <ViewTransition name={`photo-${p.slug}`} share="photo-share" default="none">
            <span className="block">
              <Photo name={photos(p.slug)[0]} alt="" sizes={sizes} eager={eager}>
                {near && (
                  <Image
                    src={image(photos(p.slug)[1]).src}
                    alt=""
                    fill
                    sizes={sizes}
                    loading="eager"
                    className="closeup"
                    onLoad={(e) => {
                      e.currentTarget.dataset.ready = "";
                    }}
                  />
                )}
              </Photo>
            </span>
          </ViewTransition>
        </Link>
        <Favourite slug={p.slug} name={p.name} className="round round-photo item-heart" />
        <div className="item-actions">
          <button type="button" onClick={() => look(p.slug)} className="round round-photo item-look" aria-label={`نگاه سریع به «${p.name}»`}>
            نگاه سریع
          </button>
          <QuickAdd product={p} />
        </div>
      </div>
      <div className="item-words">
        <H className="text-[1.1rem] text-ink sm:text-[1.3rem]">
          <Link href={`/shop/${p.slug}`} className="transition-colors hover:text-berry">
            {p.name}
          </Link>
        </H>
        <p className="font-medium whitespace-nowrap text-wine max-sm:order-last max-sm:mt-1 max-sm:text-[0.98rem]">{money(p.prices.m)}</p>
        <p className="text-soft max-sm:min-h-[3.4em] max-sm:text-[0.88rem] max-sm:leading-[1.7] sm:col-span-full sm:text-[0.98rem]">{p.kindOf}</p>
      </div>
    </article>
  );
}

/** Puts the middle size in the cart without leaving the page. */
function QuickAdd({ product: p }: { product: Product }) {
  const [added, setAdded] = useState(false);
  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1800);
    return () => clearTimeout(t);
  }, [added]);

  return (
    <button
      type="button"
      data-added={added || undefined}
      onClick={() => {
        cart.addProduct(p.slug, "m");
        setAdded(true);
        toast({ text: `«${p.name}» به سبد اضافه شد.`, picture: photos(p.slug)[0], cart: true });
      }}
      className="round round-photo"
      aria-label={`افزودن «${p.name}»، اندازه‌ی متوسط، به سبد`}
    >
      {added ? <Check aria-hidden /> : <Plus aria-hidden />}
    </button>
  );
}
