"use client";

import Link from "next/link";
import { createContext, use, useCallback, useState, type ReactNode } from "react";
import { photos, product, type Product, type SizeId } from "@/data/products";
import { cart } from "@/lib/cart";
import { money } from "@/lib/fa";
import { toast } from "@/lib/toast";
import { Photo } from "./photo";
import { SizePicker, WhenPicker } from "./shop/pickers";
import { Icon } from "./ui/icon";
import { CloseButton, Sheet } from "./ui/sheet";

const Look = createContext<(slug: string) => void>(() => {});
/** Opens a product over the page you're on. */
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
      <Sheet open={open} onClose={close} side="middle" title={p ? p.name : "نگاه سریع"} bare>
        {p && <Glance key={p.slug} product={p} onClose={close} />}
      </Sheet>
    </Look>
  );
}

function Glance({ product: p, onClose }: { product: Product; onClose: () => void }) {
  const [size, setSize] = useState<SizeId>("m");
  return (
    <div className="grid max-h-[inherit] overflow-y-auto sm:grid-cols-2">
      <Photo name={photos(p.slug)[0]} alt="" eager sizes="(min-width: 600px) 440px, 92vw" className="aspect-4/5 rounded-none! max-sm:aspect-[1.2]" />
      <div className="flex min-w-0 flex-col gap-5 p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2>{p.name}</h2>
            <p className="small text-soft">{p.kindOf}</p>
          </div>
          <CloseButton onClick={onClose} className="-me-3 -mt-1" />
        </div>
        <SizePicker product={p} size={size} onSize={setSize} name="look-size" />
        <WhenPicker name="look-" days={3} hours={false} />
        <div className="mt-auto grid gap-3">
          <p className="text-item font-semibold text-wine" aria-live="polite">
            {money(p.prices[size])}
          </p>
          <button
            type="button"
            className="btn"
            onClick={() => {
              cart.addProduct(p.slug, size);
              onClose();
              toast(`«${p.name}» به سبد اضافه شد`, "cart");
            }}
          >
            افزودن به سبد
          </button>
          <Link href={`/shop/${p.slug}`} onClick={onClose} className="more justify-self-start">
            دیدن صفحه‌ی محصول
            <Icon name="forward" />
          </Link>
        </div>
      </div>
    </div>
  );
}
