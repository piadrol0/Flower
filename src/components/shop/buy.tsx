"use client";

import { createContext, use, useState, type ReactNode } from "react";
import { SIZES, type Product, type SizeId } from "@/data/products";
import { cart } from "@/lib/cart";
import { money } from "@/lib/fa";
import { useDelivery } from "@/lib/use-delivery";
import { useCartPanel } from "../cart-panel";
import { Favourite } from "../favourite";
import { SizePicker, WhenPicker } from "./pickers";

type Choice = { product: Product; size: SizeId; setSize: (size: SizeId) => void };
const Chosen = createContext<Choice | null>(null);
const useChosen = () => use(Chosen)!;

/** The form beside the photos and the bar at the foot of a phone sell the same size. */
export function SizeChoice({ product, children }: { product: Product; children: ReactNode }) {
  const [size, setSize] = useState<SizeId>("m");
  return <Chosen value={{ product, size, setSize }}>{children}</Chosen>;
}

/** Puts it in the basket and shows the basket, where gifts and the checkout wait. */
function useAdd() {
  const { product, size } = useChosen();
  const { open } = useCartPanel();
  return () => {
    cart.addProduct(product.slug, size);
    open();
  };
}

export function Price() {
  const { product, size } = useChosen();
  return (
    <p className="mt-1.5 mb-2.5 text-section font-semibold text-wine" aria-live="polite">
      {money(product.prices[size])}
    </p>
  );
}

export function Buy() {
  const { product, size, setSize } = useChosen();
  const add = useAdd();
  return (
    <div className="choices">
      <SizePicker product={product} size={size} onSize={setSize} />
      <WhenPicker />
      <div className="flex gap-3">
        <button type="button" className="btn grow max-md:hidden" onClick={add}>
          افزودن به سبد
        </button>
        <Favourite slug={product.slug} name={product.name} className="size-12! border border-edge max-md:hidden" />
      </div>
      <p className="small text-soft max-md:-mt-5">متن کارت و نشانی گیرنده را در مرحله‌ی بعد می‌نویسید.</p>
    </div>
  );
}

/** On a phone the price and the button stay in view. */
export function BuyBar() {
  const { product, size } = useChosen();
  const when = useDelivery();
  const add = useAdd();
  return (
    <div className="buy-bar">
      <div>
        <p className="small text-soft">{when ? `${SIZES[size].label}، ${when.day.name}` : SIZES[size].label}</p>
        <p className="font-semibold text-wine">{money(product.prices[size])}</p>
      </div>
      <div className="flex items-center gap-1">
        <Favourite slug={product.slug} name={product.name} />
        <button type="button" className="btn max-sm:px-5" onClick={add}>
          افزودن به سبد
        </button>
      </div>
    </div>
  );
}
