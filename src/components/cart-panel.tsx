"use client";

import Link from "next/link";
import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { GIFTS, type GiftId } from "@/data/gifts";
import { cart, MAX_QTY, useCart, type CartLine } from "@/lib/cart";
import { money, number } from "@/lib/fa";
import { useDelivery } from "@/lib/use-delivery";
import { Photo, Thumb } from "./photo";
import { Icon } from "./ui/icon";
import { Sheet } from "./ui/sheet";
import { Stepper } from "./ui/stepper";

const Panel = createContext({ open: () => {} });
export const useCartPanel = () => use(Panel);

export function CartPanel({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const show = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ open: show }), [show]);
  const { lines } = useCart();
  return (
    <Panel value={value}>
      {children}
      <Sheet open={open} onClose={close} side="end" title="سبد خرید" foot={lines.length > 0 && <Sum onLeave={close} />}>
        <Contents onLeave={close} />
      </Sheet>
    </Panel>
  );
}

function Contents({ onLeave }: { onLeave: () => void }) {
  const { lines } = useCart();
  const [gone, setGone] = useState<{ name: string; back: () => void } | null>(null);

  useEffect(() => {
    if (!gone) return;
    const t = setTimeout(() => setGone(null), 8000);
    return () => clearTimeout(t);
  }, [gone]);

  // A vase is only offered when something comes without one.
  const offer: readonly GiftId[] = lines.some((l) => l.bare) ? ["choc", "candle", "vase"] : ["choc", "candle"];

  return (
    <>
      <div role="status">
        {gone && (
          <p className="fresh label mb-2 flex items-center justify-between gap-3 rounded-photo bg-blush ps-4 pe-1 font-normal!">
            <span className="truncate">{`«${gone.name}» از سبد حذف شد`}</span>
            <button
              type="button"
              className="min-h-11 shrink-0 px-3 font-medium text-wine"
              onClick={() => {
                gone.back();
                setGone(null);
              }}
            >
              بازگرداندن
            </button>
          </p>
        )}
      </div>

      {lines.length ? (
        <>
          <ul>
            {lines.map((line) => (
              <Row key={line.id} line={line} onLeave={onLeave} onRemove={() => setGone({ name: line.name, back: cart.remove(line.id) })} />
            ))}
          </ul>
          {!lines.some((l) => l.gift) && (
            <section aria-labelledby="gifts" className="pt-6">
              <h3 id="gifts" className="legend">
                همراه گل بفرستید
              </h3>
              <ul className="grid grid-cols-3 gap-3">
                {offer.map((id) => (
                  <li key={id}>
                    <button type="button" onClick={() => cart.addGift(id)} className="gift">
                      <Photo name={GIFTS[id].picture} alt="" sizes="130px" />
                      <Icon name="plus" />
                      <span className="block font-medium">
                        <span className="sr-only">افزودن </span>
                        {GIFTS[id].name}
                        <span className="block font-normal text-soft">{money(GIFTS[id].price)}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      ) : (
        <div>
          <p>هنوز گلی انتخاب نکرده‌اید. یکی از دسته‌گل‌ها را بردارید یا خودتان بسازید.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/shop" onClick={onLeave} className="btn">
              دیدن دسته‌گل‌ها
            </Link>
            <Link href="/builder" onClick={onLeave} className="btn btn-line">
              ساخت دسته‌گل
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

function Sum({ onLeave }: { onLeave: () => void }) {
  const { total } = useCart();
  const when = useDelivery();
  return (
    <>
      <dl className="sum">
        {when && (
          <div>
            <dt>تحویل</dt>
            <dd>{`${when.day.name}، ${when.day.date}، ساعت ${when.slot.label}`}</dd>
          </div>
        )}
        <div className="whole">
          <dt>جمع سبد</dt>
          <dd aria-live="polite">{money(total)}</dd>
        </div>
      </dl>
      <p className="note mb-4">هزینه‌ی ارسال، متن کارت و نشانی گیرنده در مرحله‌ی بعد.</p>
      <Link href="/checkout" onClick={onLeave} className="btn w-full">
        ادامه‌ی سفارش
        <Icon name="forward" />
      </Link>
    </>
  );
}

function Row({ line, onLeave, onRemove }: { line: CartLine; onLeave: () => void; onRemove: () => void }) {
  return (
    <li className="line-item">
      <Thumb of={line} />
      <div className="min-w-0">
        <h3>
          <Link href={line.href} onClick={onLeave} className="hover:underline hover:decoration-dusty hover:decoration-1 hover:underline-offset-8">
            {line.name}
          </Link>
        </h3>
        <p className="note">{line.detail}</p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3">
          <Stepper value={line.qty} max={MAX_QTY} onStep={(by) => cart.setQty(line.id, line.qty + by)} of={line.name} />
          <p className="label whitespace-nowrap">{money(line.price * line.qty)}</p>
        </div>
        <button type="button" onClick={onRemove} className="quiet underlined" aria-label={`حذف ${line.name}`}>
          حذف
        </button>
      </div>
    </li>
  );
}

/** How many things are in the basket, as a small mark on its icon. */
export function CartCount() {
  const { count } = useCart();
  if (!count) return null;
  return (
    <span className="badge">
      <span aria-hidden>{number(count)}</span>
      <span className="sr-only">{`، ${number(count)} مورد`}</span>
    </span>
  );
}
