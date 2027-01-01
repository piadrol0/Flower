import { dayAndMonth, jalali, MONTHS, tehranMinutes, weekdayName } from "./fa";

/* When a bouquet can arrive: about three hours after it's ordered, inside one of four windows. Sample rules, to be replaced with the shop's own. */

const DAY = 86_400_000;
/** Minutes from the order to the door. */
export const PREP = 180;
/** How many days can be chosen, counted from the first one that's left. The calendar opens as far as this says. */
export const DAYS_AHEAD = 5;
/** How many of them stand beside each other before the calendar. */
export const NEAR_DAYS = 3;

export const SLOTS = [
  { id: "10-13", label: "۱۰ تا ۱۳", from: 600, to: 780 },
  { id: "13-16", label: "۱۳ تا ۱۶", from: 780, to: 960 },
  { id: "16-19", label: "۱۶ تا ۱۹", from: 960, to: 1140 },
  { id: "19-22", label: "۱۹ تا ۲۲", from: 1140, to: 1320 },
] as const;
export type SlotId = (typeof SLOTS)[number]["id"];

/** The last minute an order can still go out the same day. */
const LAST_CALL = SLOTS[SLOTS.length - 1].to - PREP;

export const slotOpen = (slot: (typeof SLOTS)[number], dayOffset: number, now: Date) => dayOffset > 0 || tehranMinutes(now) + PREP <= slot.to;

/** The day in Tehran, as 2027-01-02. */
export const dayId = (d: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tehran" }).format(d);

export type DeliveryDay = { offset: number; id: string; name: string; weekday: string; date: string };

const nameOf = (offset: number, d: Date) => (offset === 0 ? "امروز" : offset === 1 ? "فردا" : weekdayName(d));

/** «فردا، ۱۳ دی، ساعت ۱۶ تا ۱۹», for an order that was placed earlier. */
export function sayWhen(day: string, slot: string, now: Date) {
  const d = new Date(`${day}T12:00:00Z`);
  const offset = Math.round((d.getTime() - new Date(`${dayId(now)}T12:00:00Z`).getTime()) / DAY);
  return `${nameOf(offset, d)}، ${dayAndMonth(d)}، ساعت ${SLOTS.find((s) => s.id === slot)?.label}`;
}

/** Today, if a slot is left, and the days after it. */
export function deliveryDays(now: Date, count = DAYS_AHEAD): DeliveryDay[] {
  const start = tehranMinutes(now) <= LAST_CALL ? 0 : 1;
  return Array.from({ length: count }, (_, i) => {
    const offset = start + i;
    const d = new Date(now.getTime() + offset * DAY);
    return {
      offset,
      id: dayId(d),
      name: nameOf(offset, d),
      weekday: weekdayName(d),
      date: dayAndMonth(d),
    };
  });
}

/** From Saturday to Friday, as the head of a calendar. */
export const WEEK = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنج‌شنبه", "جمعه"] as const;

/** One Jalali month as weeks. `ahead` counts months from this one; the empty places belong to the months beside it. */
export function monthAt(now: Date, ahead: number) {
  const at = (d: Date, days: number) => new Date(d.getTime() + days * DAY);
  const startOf = (d: Date) => at(d, 1 - jalali(d).day);
  let first = startOf(new Date(`${dayId(now)}T12:00:00Z`));
  // No Jalali month is longer than 31 days.
  for (let i = 0; i < ahead; i++) first = startOf(at(first, 32));
  const { year, month } = jalali(first);

  const cells: (null | { id: string; day: number; label: string })[] = Array.from({ length: (first.getUTCDay() + 1) % 7 }, () => null);
  for (let d = first; jalali(d).month === month; d = at(d, 1)) cells.push({ id: dayId(d), day: jalali(d).day, label: `${weekdayName(d)} ${dayAndMonth(d)}` });
  while (cells.length % 7) cells.push(null);
  return { name: MONTHS[month], year, weeks: Array.from({ length: cells.length / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7)) };
}

/** Where it goes, and what the ride costs in toman. */
export const AREAS = [
  { id: "city", label: "داخل شهر", fee: 150_000 },
  { id: "around", label: "حومه‌ی شهر", fee: 280_000 },
] as const;
export type AreaId = (typeof AREAS)[number]["id"];
