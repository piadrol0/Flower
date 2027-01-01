import type { PictureName } from "@/lib/images";

/* Small things that go along with the flowers. */

export const GIFTS = {
  candle: { name: "شمع معطر", note: "در ظرف شیشه‌ای کهربایی", price: 640_000, picture: "gift/candle" },
  choc: { name: "شکلات دست‌ساز", note: "جعبه‌ی دوازده‌تایی", price: 860_000, picture: "gift/choc" },
  vase: { name: "گلدان سرامیکی", note: "برای دسته‌گل‌های بی‌گلدان", price: 980_000, picture: "gift/vase" },
} as const satisfies Record<string, { name: string; note: string; price: number; picture: PictureName }>;

export type GiftId = keyof typeof GIFTS;
export const giftIds = Object.keys(GIFTS) as GiftId[];
