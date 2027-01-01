"use client";

import { ShoppingBag } from "lucide-react";
import { useState } from "react";
import { giftIds, GIFTS, type GiftId } from "@/data/gifts";
import type { Product, SizeId } from "@/data/products";
import { cart, useCart } from "@/lib/cart";
import { list, money } from "@/lib/fa";
import { useCartPanel } from "../cart-panel";
import { CardWriter } from "../card-writer";
import { Favourite } from "../favourite";
import { Photo } from "../photo";
import { Fold } from "../ui/fold";
import { RollingPrice } from "../ui/price";
import { DayPicker } from "./day-picker";
import { SizePicker } from "./size-picker";

export function Buy({ product }: { product: Product }) {
  const [size, setSize] = useState<SizeId>("m");
  const [gifts, setGifts] = useState<readonly GiftId[]>([]);
  const { open } = useCartPanel();
  const { note } = useCart();
  const total = product.prices[size] + gifts.reduce((n, g) => n + GIFTS[g].price, 0);

  return (
    <form
      className="grid grid-cols-[minmax(0,1fr)] gap-6"
      onSubmit={(e) => {
        e.preventDefault();
        cart.addProduct(product.slug, size);
        gifts.forEach(cart.addGift);
        setGifts([]);
        open();
      }}
    >
      <SizePicker product={product} size={size} onSize={setSize} />
      <DayPicker />

      <div className="folds">
        <Fold title="متن کارت" now={note || "چند کلمه همراه گل بنویسید"}>
          <CardWriter occasion={product.for[0]} />
        </Fold>
        <Fold title="همراه گل بفرستید" now={gifts.length ? list(gifts.map((g) => GIFTS[g].name)) : "شکلات، شمع یا گلدان"}>
          <fieldset className="min-w-0">
            <legend className="sr-only">هدیه‌ها</legend>
            <div className="grid gap-2.5">
              {giftIds.map((id) => {
                const on = gifts.includes(id);
                return (
                  <label key={id} className="gift">
                    <Photo name={GIFTS[id].picture} alt="" sizes="64px" />
                    <span className="min-w-0 grow">
                      <span className="block">{GIFTS[id].name}</span>
                      <span className="block text-sm text-soft">{`${GIFTS[id].note}، ${money(GIFTS[id].price)}`}</span>
                    </span>
                    <input type="checkbox" checked={on} onChange={() => setGifts(on ? gifts.filter((g) => g !== id) : [...gifts, id])} className="tick me-2" />
                  </label>
                );
              })}
            </div>
          </fieldset>
        </Fold>
        <Fold title="ارسال" now="پیش از تحویل هماهنگ می‌کنیم">
          <p className="max-w-[52ch] text-soft">
            {product.kind === "hand" ? "بدون گلدان ارسال می‌شود و ته ساقه‌ها تا رسیدن به گیرنده در آب می‌ماند." : "همراه همین ظرف ارسال می‌شود و آماده‌ی گذاشتن روی میز است."} اگر شاخه‌ای در دسترس نباشد، پیش از بستن با شما هماهنگ می‌کنیم.
          </p>
        </Fold>
      </div>

      <div className="buy-bar lg:pt-1">
        <RollingPrice value={total} className="text-[1.25rem] font-medium text-wine lg:me-auto lg:text-[1.6rem]" />
        <Favourite slug={product.slug} name={product.name} className="round size-14 max-lg:hidden" />
        <button type="submit" className="btn">
          افزودن به سبد
          <ShoppingBag aria-hidden className="max-xs:hidden" />
        </button>
      </div>
      <Favourite slug={product.slug} name={product.name} text className="inline-flex min-h-11 items-center gap-2 justify-self-start text-wine lg:hidden" />
    </form>
  );
}
