"use client";

import { createContext, use, useState, type ReactNode } from "react";
import { SIZES, type Product, type SizeId } from "@/data/products";
import { cart, MAX_QTY } from "@/lib/cart";
import { money } from "@/lib/fa";
import { useDelivery } from "@/lib/use-delivery";
import { useCartPanel } from "../cart-panel";
import { Favourite } from "../favourite";
import { Stepper } from "../ui/stepper";
import { SizePicker, WhenPicker } from "./pickers";

type Choice = { product: Product; size: SizeId; setSize: (size: SizeId) => void; qty: number; setQty: (qty: number) => void };
const Chosen = createContext<Choice | null>(null);
const useChosen = () => use(Chosen)!;

/** The form beside the photos and the bar at the foot of a phone sell the same thing. */
export function SizeChoice({ product, children }: { product: Product; children: ReactNode }) {
  const [size, setSize] = useState<SizeId>("m");
  const [qty, setQty] = useState(1);
  return <Chosen value={{ product, size, setSize, qty, setQty }}>{children}</Chosen>;
}

/** Puts it in the basket and shows the basket, where gifts and the checkout wait. */
function useAdd() {
  const { product, size, qty } = useChosen();
  const { open } = useCartPanel();
  return () => {
    cart.addProduct(product.slug, size, qty);
    open();
  };
}

export function Price() {
  const { product, size } = useChosen();
  return (
    <p className="mt-2 mb-3 text-section leading-normal font-semibold text-wine" aria-live="polite">
      {money(product.prices[size])}
    </p>
  );
}

export function Buy() {
  const { product, size, setSize, qty, setQty } = useChosen();
  const add = useAdd();
  return (
    <div className="choices">
      <SizePicker product={product} size={size} onSize={setSize} />
      <WhenPicker />
      <div>
        <div className="order">
          <Stepper value={qty} max={MAX_QTY} onStep={(by) => setQty(qty + by)} of={product.name} />
          <button type="button" className="btn" onClick={add}>
            افزودن به سبد
            <b>{money(product.prices[size] * qty)}</b>
          </button>
          <Favourite slug={product.slug} name={product.name} />
        </div>
        <p className="note mt-3">متن کارت و نشانی گیرنده را در مرحله‌ی بعد می‌نویسید.</p>
      </div>
    </div>
  );
}

/** On a phone the price and the button stay in view. */
export function BuyBar() {
  const { product, size, qty } = useChosen();
  const when = useDelivery();
  const add = useAdd();
  return (
    <div className="buy-bar">
      <p>
        <span className="note">{when ? `${SIZES[size].label}، ${when.day.name}` : SIZES[size].label}</span>
        <b>{money(product.prices[size] * qty)}</b>
      </p>
      <button type="button" className="btn" onClick={add}>
        افزودن به سبد
      </button>
    </div>
  );
}
