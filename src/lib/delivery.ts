import { dayAndMonth, tehranMinutes, weekdayName } from "./fa";

/* When a bouquet can arrive: about three hours after it's ordered, inside one of four windows. Sample rules, to be replaced with the shop's own. */

const DAY = 86_400_000;
/** Minutes from the order to the door. */
export const PREP = 180;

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

export type DeliveryDay = { offset: number; id: string; name: string; date: string };

const nameOf = (offset: number, d: Date) => (offset === 0 ? "امروز" : offset === 1 ? "فردا" : weekdayName(d));

/** «فردا، ۱۳ دی، ساعت ۱۶ تا ۱۹», for an order that was placed earlier. */
export function sayWhen(day: string, slot: string, now: Date) {
  const d = new Date(`${day}T12:00:00Z`);
  const offset = Math.round((d.getTime() - new Date(`${dayId(now)}T12:00:00Z`).getTime()) / DAY);
  return `${nameOf(offset, d)}، ${dayAndMonth(d)}، ساعت ${SLOTS.find((s) => s.id === slot)?.label}`;
}

/** Today, if a slot is left, and the days after it. */
export function deliveryDays(now: Date, count = 6): DeliveryDay[] {
  const start = tehranMinutes(now) <= LAST_CALL ? 0 : 1;
  return Array.from({ length: count }, (_, i) => {
    const offset = start + i;
    const d = new Date(now.getTime() + offset * DAY);
    return {
      offset,
      id: dayId(d),
      name: nameOf(offset, d),
      date: dayAndMonth(d),
    };
  });
}

/** Where it goes, and what the ride costs in toman. */
export const AREAS = [
  { id: "city", label: "داخل شهر", fee: 150_000 },
  { id: "around", label: "حومه‌ی شهر", fee: 280_000 },
] as const;
export type AreaId = (typeof AREAS)[number]["id"];
