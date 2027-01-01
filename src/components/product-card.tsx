"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { photos, SIZES, sizeIds, type Product, type SizeId } from "@/data/products";
import { cart } from "@/lib/cart";
import { money } from "@/lib/fa";
import type { PictureName } from "@/lib/images";
import { toast } from "@/lib/toast";
import { Favourite } from "./favourite";
import { Photo } from "./photo";
import { useLook } from "./quick-look";
import { Icon } from "./ui/icon";

type Props = {
  product: Product;
  heading?: "h2" | "h3";
  sizes?: string;
  eager?: boolean;
  /** Another photo of the same flowers, where the card has another shape. */
  photo?: PictureName;
  /** The size whose price is shown. Without one it's the smallest. */
  fits?: SizeId;
  /** Has its story ready, for the places where the card is a wide one. */
  tale?: boolean;
};

export function ProductCard({ product: p, heading: H = "h3", sizes = "(min-width: 1344px) 411px, (min-width: 1000px) 31vw, 48vw", eager, photo, fits = "s", tale = false }: Props) {
  const look = useLook();
  const [choosing, setChoosing] = useState(false);
  const add = useRef<HTMLButtonElement>(null);
  const close = () => {
    setChoosing(false);
    add.current?.focus();
  };

  return (
    <article className="card">
      <Photo name={photo ?? photos(p.slug)[0]} alt="" sizes={sizes} eager={eager} />
      <div className="card-words">
        <H>
          <Link href={`/shop/${p.slug}`} className="card-link">
            {p.name}
          </Link>
        </H>
        <p className="card-kind">{p.kindOf}</p>
        {tale && <p className="card-tale">{p.story}</p>}
        <div className="card-foot">
          <p>{fits === "s" ? `از ${money(p.prices.s)}` : `${SIZES[fits].label}، ${money(p.prices[fits])}`}</p>
          <button ref={add} type="button" aria-expanded={choosing} onClick={() => setChoosing(true)} className="card-add" aria-label={`افزودن «${p.name}» به سبد، انتخاب اندازه`}>
            <span>افزودن</span>
            <Icon name="plus" />
          </button>
        </div>
      </div>
      <div className="card-look">
        <button type="button" onClick={() => look(p.slug)} aria-label={`نگاه سریع به «${p.name}»`}>
          نگاه سریع
        </button>
      </div>
      <Favourite slug={p.slug} name={p.name} className="card-heart" />
      {choosing && <Sizes product={p} onClose={close} onLeave={() => setChoosing(false)} />}
    </article>
  );
}

/** Which size goes in the basket, asked on the card itself. */
function Sizes({ product: p, onClose, onLeave }: { product: Product; onClose: () => void; onLeave: () => void }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    box.current?.querySelector<HTMLElement>("li button")?.focus({ preventScroll: true });
    const away = (e: PointerEvent) => !box.current?.contains(e.target as Node) && onLeave();
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [onLeave]);

  return (
    <div ref={box} role="group" aria-label={`اندازه‌ی «${p.name}»`} className="card-sizes fresh" onKeyDown={(e) => e.key === "Escape" && onClose()} onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && onLeave()}>
      <div>
        کدام اندازه؟
        <button type="button" onClick={onClose} className="icon-btn" aria-label="بستن">
          <Icon name="close" />
        </button>
      </div>
      <ul>
        {sizeIds.map((id) => (
          <li key={id}>
            <button
              type="button"
              onClick={() => {
                cart.addProduct(p.slug, id);
                onClose();
                toast(`«${p.name}»، اندازه‌ی ${SIZES[id].label}، به سبد اضافه شد`, "cart");
              }}
            >
              <span>{SIZES[id].label}</span>
              <span>{money(p.prices[id])}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
