import type { Address } from "@/lib/account";
import { describe, type Line } from "@/lib/cart";
import { AREAS, dayId } from "@/lib/delivery";
import { digits } from "@/lib/fa";
import type { Order } from "@/lib/order";
import type { SizeId } from "./products";

/* What an account looks like once it's in use. It stands in until the visitor has something of their own, and the page says so. */

export const SAMPLE_ADDRESSES: readonly Address[] = [
  { id: "sample-1", title: "خانه", to: "سارا رضایی", phone: "", area: "city", text: "تهران، خیابان شریعتی، کوچه‌ی بهار، پلاک ۱۲" },
  { id: "sample-2", title: "خانه‌ی مادر", to: "مریم رضایی", phone: "", area: "city", text: "تهران، خیابان آزادی، خیابان شادمان، پلاک ۸" },
];

const line = (slug: string, size: SizeId): Line => ({ id: `${slug}:${size}`, kind: "product", slug, size, qty: 1 });
const order = (code: number, placed: Date, arrives: Date, items: Line[]): Order => ({
  code: digits(code),
  at: placed.getTime(),
  items,
  card: "botanic",
  note: "",
  to: "مریم",
  where: SAMPLE_ADDRESSES[1].text,
  day: dayId(arrives),
  slot: "16-19",
  surprise: false,
  fee: AREAS[0].fee,
  total: items.map(describe).reduce<number>((sum, l) => sum + l.price, AREAS[0].fee),
});

/** One on its way and three from before, counted back from today. */
export function sampleOrders(now: Date): Order[] {
  const day = (offset: number) => new Date(now.getTime() + offset * 86_400_000);
  return [
    order(24817, day(0), day(1), [line("nasim", "m"), line("shahrivar", "s")]),
    order(21360, day(-47), day(-46), [line("khatereh", "m")]),
    order(19042, day(-85), day(-84), [line("parvaneh", "s")]),
    order(15276, day(-206), day(-205), [line("aram", "m")]),
  ];
}
