import { dayAndMonth, tehranMinutes, weekdayName } from "./fa";

/* When a bouquet can arrive: about three hours after it's ordered, inside one of four windows. Sample rules, to be replaced with the shop's own. */

const DAY = 86_400_000;
const PREP = 180;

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

export type DeliveryDay = { offset: number; id: string; name: string; date: string };

/** Today, if a slot is left, and the days after it. */
export function deliveryDays(now: Date, count = 6): DeliveryDay[] {
  const start = tehranMinutes(now) <= LAST_CALL ? 0 : 1;
  return Array.from({ length: count }, (_, i) => {
    const offset = start + i;
    const d = new Date(now.getTime() + offset * DAY);
    return {
      offset,
      id: new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tehran" }).format(d),
      name: offset === 0 ? "امروز" : offset === 1 ? "فردا" : weekdayName(d),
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
