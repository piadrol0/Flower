"use client";

import { SIZES, sizeIds, type Product, type SizeId } from "@/data/products";
import { SLOTS, type SlotId } from "@/lib/delivery";
import { number } from "@/lib/fa";
import { setDay, setSlot, useDelivery } from "@/lib/use-delivery";

/* Size, day and hour look and work the same on a product, in the quick look and at the checkout. */

export function SizePicker({ product, size, onSize, name = "size" }: { product: Product; size: SizeId; onSize: (size: SizeId) => void; name?: string }) {
  return (
    <fieldset className="min-w-0">
      <legend className="legend">
        اندازه
        <span aria-live="polite">{product.sizeNotes?.[size] ?? SIZES[size].note}</span>
      </legend>
      <div className="opts opts-even">
        {sizeIds.map((id) => (
          <label key={id} className="opt">
            <input type="radio" name={name} value={id} checked={size === id} onChange={() => onSize(id)} className="sr-only" />
            {SIZES[id].label}
            <small>
              {number(product.prices[id])}
              <span className="sr-only"> تومان</span>
            </small>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** The day and the hour belong to the whole order, so every page changes the same ones. */
export function WhenPicker({ name = "", days = 5, hours = true }: { name?: string; days?: number; hours?: boolean }) {
  const when = useDelivery();
  // A later day that was chosen elsewhere stays in the row.
  const shown = when?.days.filter((d, i) => i < days || d.id === when.day.id);

  return (
    <>
      <fieldset className="min-w-0">
        <legend className="legend">روز تحویل</legend>
        <div className="opts opts-even opts-slide min-h-16">
          {shown?.map((d, i) => (
            <label key={d.id} className="opt">
              <input id={i ? undefined : `${name}day`} type="radio" name={`${name}day`} value={d.id} checked={d.id === when?.day.id} onChange={() => setDay(d.id)} className="sr-only" />
              {d.name}
              <small>{d.date}</small>
            </label>
          ))}
        </div>
      </fieldset>
      {hours && (
        <fieldset className="min-w-0">
          <legend className="legend">ساعت تحویل</legend>
          <div className="opts opts-even opts-hours min-h-11">
            {when &&
              SLOTS.map((s) => (
                <label key={s.id} className="opt" title={when.open.includes(s) ? undefined : "برای این ساعت دیر شده است"}>
                  <input
                    id={s === when.open[0] ? `${name}slot` : undefined}
                    type="radio"
                    name={`${name}slot`}
                    value={s.id}
                    checked={s === when.slot}
                    disabled={!when.open.includes(s)}
                    onChange={() => setSlot(s.id as SlotId)}
                    className="sr-only"
                  />
                  {s.label}
                </label>
              ))}
          </div>
        </fieldset>
      )}
    </>
  );
}
