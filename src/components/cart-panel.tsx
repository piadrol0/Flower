"use client";

import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2, Undo2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { GIFTS, type GiftId } from "@/data/gifts";
import { cart, MAX_QTY, useCart, type CartLine } from "@/lib/cart";
import { money, number } from "@/lib/fa";
import { useDelivery } from "@/lib/use-delivery";
import { Cut } from "./cut";
import { Photo } from "./photo";
import GradualBlur from "./reactbits/gradual-blur";
import { RollingPrice } from "./ui/price";
import { Sheet } from "./ui/sheet";

const Panel = createContext({ open: () => {} });
export const useCartPanel = () => use(Panel);

export function CartPanel({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const show = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ open: show }), [show]);
  return (
    <Panel value={value}>
      {children}
      <Sheet open={open} onClose={close} side="end" title="سبد خرید">
        <Contents onLeave={close} />
      </Sheet>
    </Panel>
  );
}

function Contents({ onLeave }: { onLeave: () => void }) {
  const { lines, total } = useCart();
  const when = useDelivery();
  const [gone, setGone] = useState<{ name: string; back: () => void } | null>(null);

  useEffect(() => {
    if (!gone) return;
    const t = setTimeout(() => setGone(null), 8000);
    return () => clearTimeout(t);
  }, [gone]);

  const remove = (line: CartLine) => setGone({ name: line.name, back: cart.remove(line.id) });
  // A vase is only offered when something comes without one.
  const offer: readonly GiftId[] = lines.some((l) => l.bare) ? ["vase", "choc", "candle"] : ["choc", "candle"];
  const undo = gone && (
    <div className="fresh on-wine mx-5 mb-3 flex items-center justify-between gap-3 rounded-full bg-[#5b1a2a] py-1.5 ps-5 pe-1.5">
      <p role="status" className="truncate">{`«${gone.name}» حذف شد.`}</p>
      <button
        type="button"
        className="btn btn-line btn-small shrink-0"
        onClick={() => {
          gone.back();
          setGone(null);
        }}
      >
        <Undo2 aria-hidden />
        بازگرداندن
      </button>
    </div>
  );

  if (!lines.length)
    return (
      <div className="relative isolate flex grow flex-col overflow-clip pt-1">
        {undo}
        <Cut name="cut/branch" sizes="24rem" className="-left-16 top-10 w-96" />
        <div className="mt-auto px-6 pb-10">
          <h3 className="t-2">سبد شما خالی است</h3>
          <p className="lede mt-2 mb-7 max-w-[30ch]">یکی از دسته‌گل‌ها را انتخاب کنید یا خودتان ترکیب دلخواهتان را بسازید.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/shop" onClick={onLeave} className="btn">
              دیدن دسته‌گل‌ها
            </Link>
            <Link href="/builder" onClick={onLeave} className="btn btn-line">
              ساخت دسته‌گل
            </Link>
          </div>
        </div>
      </div>
    );

  return (
    <>
      {undo}
      <div className="relative min-h-0 grow">
        <ul className="h-full overflow-y-auto overscroll-contain px-6 pb-12">
          {lines.map((line) => (
            <Row key={line.id} line={line} onLeave={onLeave} onRemove={() => remove(line)} />
          ))}
          {!lines.some((l) => l.gift) && (
            <li className="pt-5">
              <p className="font-medium text-wine">همراه گل بفرستید</p>
              <ul className="-mx-6 mt-3 flex gap-3 overflow-x-auto px-6 pb-2 [scrollbar-width:none]">
                {offer.map((id) => (
                  <li key={id} className="w-56 shrink-0">
                    <button type="button" onClick={() => cart.addGift(id)} className="gift">
                      <Photo name={GIFTS[id].picture} alt="" sizes="60px" />
                      <span className="min-w-0 grow text-[0.95rem]">
                        <span className="block">
                          <span className="sr-only">افزودن </span>
                          {GIFTS[id].name}
                        </span>
                        <span className="block text-sm text-soft">{money(GIFTS[id].price)}</span>
                      </span>
                      <Plus className="size-4 shrink-0 text-wine" strokeWidth={1.6} aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
            </li>
          )}
        </ul>
        {/* The list slips under frosted glass before it reaches the total. */}
        <GradualBlur position="bottom" height="3.5rem" strength={0.6} layers={4} curve="bezier" tint="#fbf1e6" autoHide zIndex={2} />
      </div>
      <div className="border-t border-line px-6 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        {when && (
          <p className="flex items-baseline justify-between gap-4 text-soft">
            <span>روز تحویل</span>
            <span>{`${when.day.name}، ${when.day.date}`}</span>
          </p>
        )}
        <p className="flex items-baseline justify-between gap-4 text-[1.2rem] font-medium">
          <span>جمع سبد</span>
          <RollingPrice value={total} className="text-wine" />
        </p>
        <p className="text-sm text-soft">هزینه‌ی ارسال در مرحله‌ی بعد اضافه می‌شود.</p>
        <Link href="/checkout" onClick={onLeave} className="btn mt-4 w-full">
          ادامه‌ی سفارش
          <ArrowLeft aria-hidden />
        </Link>
      </div>
    </>
  );
}

function Row({ line, onLeave, onRemove }: { line: CartLine; onLeave: () => void; onRemove: () => void }) {
  return (
    <li className="fresh flex gap-4 border-b border-line py-4">
      <Link href={line.href} onClick={onLeave} tabIndex={-1} aria-hidden className="photo h-29 w-25 shrink-0 rounded-thumb">
        <Image src={line.picture.src} alt="" fill sizes="110px" />
      </Link>
      <div className="flex min-w-0 grow flex-col">
        <div className="flex items-start justify-between gap-2">
          <Link href={line.href} onClick={onLeave} className="text-[1.15rem] font-medium transition-colors hover:text-berry">
            {line.name}
          </Link>
          <button type="button" onClick={onRemove} className="icon-btn -me-2.5 -mt-1 size-10 text-soft" aria-label={`حذف ${line.name}`}>
            <Trash2 className="size-4" strokeWidth={1.5} aria-hidden />
          </button>
        </div>
        <p className="text-[0.95rem] leading-relaxed text-soft">{line.detail}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pt-2">
          <Quantity line={line} least={1} />
          <p className="whitespace-nowrap">{money(line.price * line.qty)}</p>
        </div>
      </div>
    </li>
  );
}

/** In the cart a line goes away with its own button, so here one is the least. At the checkout there's no such button, and less than one removes it. */
export function Quantity({ line, least = 0 }: { line: Pick<CartLine, "id" | "qty" | "name">; least?: 0 | 1 }) {
  return (
    <div className="stepper" role="group" aria-label={`تعداد ${line.name}`}>
      <button type="button" className="icon-btn size-10 disabled:opacity-35" disabled={line.qty <= least} onClick={() => cart.setQty(line.id, line.qty - 1)} aria-label={line.qty > 1 || least ? "یکی کمتر" : `حذف ${line.name}`}>
        <Minus className="size-4" aria-hidden />
      </button>
      <span className="min-w-6 text-center font-medium" aria-live="polite">
        {number(line.qty)}
      </span>
      <button type="button" className="icon-btn size-10 disabled:opacity-35" disabled={line.qty >= MAX_QTY} onClick={() => cart.setQty(line.id, line.qty + 1)} aria-label="یکی بیشتر">
        <Plus className="size-4" aria-hidden />
      </button>
    </div>
  );
}

export function CartButton() {
  const { open } = useCartPanel();
  const { count } = useCart();
  return (
    <button type="button" onClick={open} className="icon-btn relative" aria-label={count ? `سبد خرید، ${number(count)} مورد` : "سبد خرید، خالی"}>
      <ShoppingBag className="size-5.5" strokeWidth={1.5} aria-hidden />
      {count > 0 && (
        <span key={count} className="count" aria-hidden>
          {number(count)}
        </span>
      )}
    </button>
  );
}
