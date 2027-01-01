"use client";

import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { createContext, use, useCallback, useState, type ReactNode } from "react";
import { photos, product, type Product, type SizeId } from "@/data/products";
import { cart } from "@/lib/cart";
import { toast } from "@/lib/toast";
import { Favourite } from "./favourite";
import { Photo } from "./photo";
import { DayPicker } from "./shop/day-picker";
import { SizePicker } from "./shop/size-picker";
import { SwapPhoto } from "./swap-photo";
import { RollingPrice } from "./ui/price";
import { Sheet } from "./ui/sheet";

const Look = createContext<(slug: string) => void>(() => {});
/** Opens a bouquet over the page you're on. */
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
  const [at, setAt] = useState(0);
  const all = photos(p.slug);

  return (
    <div className="grid max-h-[inherit] grid-cols-[minmax(0,1fr)] overflow-y-auto overscroll-contain md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="p-3 md:order-last">
        <SwapPhoto name={all[at]} sizes="(min-width: 768px) 30rem, 92vw" className="aspect-square rounded-[calc(var(--radius-panel)-0.6rem)] md:aspect-[0.86]" />
        <div className="thumbs mb-1">
          {all.map((name, i) => (
            <button key={name} type="button" aria-current={i === at} aria-label={`عکس ${["اول", "دوم", "سوم"][i]}`} onClick={() => setAt(i)}>
              <Photo name={name} alt="" eager sizes="140px" />
            </button>
          ))}
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-5 px-6 pt-3 pb-6 md:px-8 md:pt-9 md:pb-8">
        <div>
          <h2 className="t-2">{p.name}</h2>
          <p className="lede">{p.kindOf}</p>
        </div>
        <SizePicker product={p} size={size} onSize={setSize} name="look-size" />
        <DayPicker name="look-day" days={4} />
        <div className="mt-auto pt-2">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
            <RollingPrice value={p.prices[size]} className="text-[1.5rem] font-medium text-wine" />
            <button
              type="button"
              className="btn grow sm:grow-0"
              onClick={() => {
                cart.addProduct(p.slug, size);
                onClose();
                toast({ text: `«${p.name}» به سبد اضافه شد.`, picture: all[0], cart: true });
              }}
            >
              افزودن به سبد
              <ShoppingBag aria-hidden />
            </button>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4">
            <Link href={`/shop/${p.slug}`} onClick={onClose} className="link">
              جزئیات، کارت و هدیه
            </Link>
            <Favourite slug={p.slug} name={p.name} text className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-berry" />
          </div>
        </div>
      </div>
    </div>
  );
}
