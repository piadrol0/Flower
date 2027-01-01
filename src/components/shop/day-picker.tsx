"use client";

import { setDay, useDelivery } from "@/lib/use-delivery";

/** When it should arrive. The same day waits at the checkout, where the hour and the address are added. */
export function DayPicker({ name = "day", days = 5 }: { name?: string; days?: number }) {
  const when = useDelivery();
  // A later day, chosen at the checkout, stays in the row.
  const shown = when?.days.filter((d, i) => i < days || d.id === when.day.id);

  return (
    <fieldset className="min-w-0">
      <legend className="float-start font-medium text-wine">روز تحویل</legend>
      <p className="min-h-[1.9em] text-end text-soft">{when && `از ساعت ${when.open[0].label}`}</p>
      <div className="options options-long clear-both mt-3 min-h-19">
        {shown?.map((d) => (
          <label key={d.id} className="option">
            <input type="radio" name={name} value={d.id} checked={d.id === when?.day.id} onChange={() => setDay(d.id)} className="sr-only" />
            {d.name}
            <small>{d.date}</small>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
