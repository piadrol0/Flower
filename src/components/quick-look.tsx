"use client";

import Link from "next/link";
import { createContext, use, useCallback, useState, type ReactNode } from "react";
import { photos, product, type Product, type SizeId } from "@/data/products";
import { cart } from "@/lib/cart";
import { list, money } from "@/lib/fa";
import { useCartPanel } from "./cart-panel";
import { Photo } from "./photo";
import { SizePicker, WhenPicker } from "./shop/pickers";
import { Icon } from "./ui/icon";
import { CloseButton, Sheet } from "./ui/sheet";

const Look = createContext<(slug: string) => void>(() => {});
/** Opens a product beside the page you're on. */
export const useLook = () => use(Look);

export function QuickLook({ children }: { children: ReactNode }) {
  const [slug, setSlug] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const look = useCallback((s: string) => {
    setSlug(s);
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);
  const p = slug ? product(slug) : undefined;

  return (
    <Look value={look}>
      {children}
      <Sheet open={open} onClose={close} side="end" title={p ? p.name : "نگاه سریع"} bare>
        {p && <Glance key={p.slug} product={p} onClose={close} />}
      </Sheet>
    </Look>
  );
}

function Glance({ product: p, onClose }: { product: Product; onClose: () => void }) {
  const [size, setSize] = useState<SizeId>("m");
  const basket = useCartPanel();
  return (
    <div className="sheet-body">
      <div className="sheet-head">
        <h2>{p.name}</h2>
        <CloseButton onClick={onClose} />
      </div>
      <div className="sheet-scroll">
        <Photo name={photos(p.slug)[0]} eager sizes="(min-width: 440px) 392px, 90vw" className="aspect-square" />
        <p className="mt-4">{p.kindOf}</p>
        <p className="note">{list(p.contents)}</p>
        <div className="choices">
          <SizePicker product={p} size={size} onSize={setSize} name="look-size" />
          <WhenPicker name="look-" hours={false} />
        </div>
        <Link href={`/shop/${p.slug}`} onClick={onClose} className="more mt-3">
          همه‌ی جزئیات
          <Icon name="forward" />
        </Link>
      </div>
      <div className="sheet-foot">
        <button
          type="button"
          className="btn w-full justify-between!"
          onClick={() => {
            cart.addProduct(p.slug, size);
            onClose();
            basket.open();
          }}
        >
          افزودن به سبد
          <span>{money(p.prices[size])}</span>
        </button>
      </div>
    </div>
  );
}
