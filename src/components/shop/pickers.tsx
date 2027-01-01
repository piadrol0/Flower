"use client";

import { useState } from "react";
import { SIZES, sizeIds, type Product, type SizeId } from "@/data/products";
import { dayId, monthAt, NEAR_DAYS, SLOTS, WEEK, type DeliveryDay, type SlotId } from "@/lib/delivery";
import { digits, money, number } from "@/lib/fa";
import { setDay, setSlot, useDelivery } from "@/lib/use-delivery";
import { useNow } from "@/lib/use-now";
import { Icon } from "../ui/icon";
import { SizeDrawing } from "./size-drawing";

/* Size, day and hour look and work the same on a product, in the quick look and at the checkout. */

export function SizePicker({ product, size, onSize, name = "size" }: { product: Product; size: SizeId; onSize: (size: SizeId) => void; name?: string }) {
  return (
    <fieldset className="min-w-0">
      <legend className="legend">
        اندازه
        <span aria-live="polite">{product.sizeNotes?.[size] ?? SIZES[size].note}</span>
      </legend>
      <div className="tiles">
        {sizeIds.map((id) => (
          <label key={id} className="tile tile-drawn">
            <input type="radio" name={name} value={id} checked={size === id} onChange={() => onSize(id)} className="sr-only" />
            <SizeDrawing size={id} kind={product.kind} />
            {SIZES[id].label}
            <small>{money(product.prices[id])}</small>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** The day and the hour belong to the whole order, so every page changes the same ones. */
export function WhenPicker({ name = "", hours = true }: { name?: string; hours?: boolean }) {
  const when = useDelivery();
  const [calendar, setCalendar] = useState(false);
  const near = when?.days.slice(0, NEAR_DAYS);
  const later = when && !near?.includes(when.day) ? when.day : null;
  const pick = (id: string) => {
    setDay(id);
    setCalendar(false);
  };

  return (
    <>
      <fieldset className="min-w-0">
        <legend className="legend">
          روز تحویل
          <span aria-live="polite">{when?.day.date}</span>
        </legend>
        <div className="tiles min-h-16">
          {near?.map((d, i) => (
            <label key={d.id} className="tile">
              <input id={i ? undefined : `${name}day`} type="radio" name={`${name}day`} value={d.id} checked={d === when?.day} onChange={() => pick(d.id)} className="sr-only" />
              {d.name}
              <small>{d.date}</small>
            </label>
          ))}
          {when && when.days.length > NEAR_DAYS && (
            <button type="button" className="tile" data-on={later ? "" : undefined} aria-expanded={calendar} onClick={() => setCalendar(!calendar)}>
              {later ? later.name : <Icon name="calendar" />}
              <small>{later ? later.date : "روز دیگر"}</small>
            </button>
          )}
        </div>
        {when && calendar && <Calendar days={when.days} day={when.day.id} onDay={pick} />}
      </fieldset>
      {hours && (
        <fieldset className="min-w-0">
          <legend className="legend">ساعت تحویل</legend>
          <div className="tiles min-h-12">
            {when &&
              SLOTS.map((s) => (
                <label key={s.id} className="tile tile-low" title={when.open.includes(s) ? undefined : "برای این ساعت دیر شده است"}>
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

/** A Jalali month. Only the days we deliver on can be chosen. */
function Calendar({ days, day, onDay }: { days: readonly DeliveryDay[]; day: string; onDay: (id: string) => void }) {
  const now = useNow();
  const [ahead, setAhead] = useState(0);
  if (!now) return null;
  const month = monthAt(now, ahead);
  const last = days[days.length - 1].id;
  const further = !month.weeks.flat().some((c) => c?.id === last);

  return (
    <div className="calendar fresh">
      <div>
        <button type="button" className="icon-btn" disabled={ahead === 0} onClick={() => setAhead(ahead - 1)} aria-label="ماه قبل">
          <Icon name="previous" />
        </button>
        <span aria-live="polite">{`${month.name} ${digits(month.year)}`}</span>
        <button type="button" className="icon-btn" disabled={!further} onClick={() => setAhead(ahead + 1)} aria-label="ماه بعد">
          <Icon name="next" />
        </button>
      </div>
      <table>
        <thead>
          <tr>
            {WEEK.map((w) => (
              <th key={w} scope="col" abbr={w}>
                {w[0]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {month.weeks.map((week, i) => (
            <tr key={i}>
              {week.map((c, j) => (
                <td key={j}>
                  {c && (
                    <button type="button" disabled={!days.some((d) => d.id === c.id)} aria-pressed={c.id === day} aria-current={c.id === dayId(now) ? "date" : undefined} onClick={() => onDay(c.id)} aria-label={c.label}>
                      {number(c.day)}
                    </button>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="note mt-2">{`فعلاً برای همین ${number(days.length)} روز سفارش می‌گیریم.`}</p>
    </div>
  );
}
