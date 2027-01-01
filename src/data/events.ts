import type { PictureName } from "@/lib/images";

export type EventId = "wedding" | "engagement" | "birthday" | "opening" | "weekly";
export type EventKind = {
  id: EventId;
  name: string;
  parts: string;
  picture: PictureName;
  /** In toman: what every job of this kind starts from, and what each table adds. */
  base: number;
  table: number;
};

export const events: readonly EventKind[] = [
  { id: "wedding", name: "عروسی", parts: "دسته‌ی عروس، جایگاه، مسیر ورود و گل میزها", picture: "scene/table", base: 28_000_000, table: 2_400_000 },
  { id: "engagement", name: "عقد و نامزدی", parts: "سفره‌ی عقد، میز پذیرایی و گل‌های کوچک کنار آینه", picture: "scene/garden", base: 16_000_000, table: 1_900_000 },
  { id: "birthday", name: "تولد", parts: "میز کیک، ورودی و چند گلدان کوچک برای میزها", picture: "scene/party", base: 5_000_000, table: 900_000 },
  { id: "opening", name: "افتتاحیه", parts: "ورودی، پیشخان و دسته‌گل برای مهمان‌ها", picture: "scene/opening", base: 8_000_000, table: 1_100_000 },
  { id: "weekly", name: "گل هفتگی", parts: "گلدان تازه برای دفتر، رستوران و هتل، هر هفته", picture: "scene/weekly", base: 1_200_000, table: 350_000 },
];

const SEATS = 8;
export const tablesFor = (guests: number) => Math.ceil(guests / SEATS);

/** A first guess, rounded so that nobody mistakes it for an invoice. */
export function estimate(kind: EventKind, guests: number) {
  const exact = kind.base + kind.table * tablesFor(guests);
  const step = exact < 10_000_000 ? 500_000 : 1_000_000;
  return { from: Math.round(exact / step) * step, to: Math.round((exact * 1.35) / step) * step };
}

/** How the work goes, told by how long is left. */
export const countdown: readonly { when: string; what: string }[] = [
  { when: "گفت‌وگوی اول", what: "از سلیقه، فضای مراسم و بودجه حرف می‌زنیم و چند ترکیب متناسب با فصل پیشنهاد می‌دهیم." },
  { when: "چیدمان نمونه", what: "یک میز را کامل می‌چینیم تا رنگ‌ها، ارتفاع گل‌ها و نور را از نزدیک ببینید." },
  { when: "روز مراسم", what: "گل‌ها صبح همان روز آماده می‌شوند و چیدمان پیش از رسیدن مهمان‌ها تمام شده است." },
  { when: "روز بعد", what: "گل‌های سالم را جمع می‌کنیم و اگر بخواهید، از آن‌ها دسته‌های کوچک برای هدیه می‌بندیم." },
];
