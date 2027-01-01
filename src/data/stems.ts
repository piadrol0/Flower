import type { PictureName } from "@/lib/images";
import type { Bouquet } from "@/lib/cart";

/* Single stems, for the bouquet people put together themselves, and what each of them needs at home. */

type Entry = {
  name: string;
  price: number;
  /** One line for the card in the builder. */
  about: string;
  days: string;
  water: string;
  tip: string;
};

export const STEMS = {
  rose: {
    name: "رز قرمز",
    price: 145_000,
    about: "کلاسیک و مطمئن؛ نشانه‌ی عشق",
    days: "۷ تا ۱۰ روز",
    water: "تا دوسوم گلدان",
    tip: "اگر گل سرش را خم کرد، ساقه را کوتاه کنید و نیم ساعت در آب ولرم بخوابانید. بیشتر وقت‌ها دوباره جان می‌گیرد.",
  },
  dustyrose: {
    name: "رز کالباسی",
    price: 165_000,
    about: "رنگی کهنه و آرام، میان صورتی و قهوه‌ای",
    days: "۷ تا ۱۰ روز",
    water: "تا دوسوم گلدان",
    tip: "برگ‌هایی را که زیر آب می‌مانند بچینید. آب گلدان از همان برگ‌ها کدر می‌شود.",
  },
  whiterose: {
    name: "رز سفید",
    price: 150_000,
    about: "با هر گلی کنار می‌آید",
    days: "۷ تا ۱۰ روز",
    water: "تا دوسوم گلدان",
    tip: "گلبرگ‌های بیرونی اگر کمی سبز یا کدر بودند، جدایشان کنید. آن‌ها فقط محافظ گل‌اند.",
  },
  gardenrose: {
    name: "رز باغی",
    price: 260_000,
    about: "پرگلبرگ و معطر",
    days: "۵ تا ۷ روز",
    water: "تا دوسوم گلدان",
    tip: "زودتر از رزهای دیگر باز می‌شود. برای ماندگاری بیشتر، شب‌ها گلدان را در جای خنک بگذارید.",
  },
  ranunculus: {
    name: "آلاله",
    price: 120_000,
    about: "گلبرگ‌های نازک و لایه‌لایه",
    days: "۷ تا ۹ روز",
    water: "یک‌سوم گلدان",
    tip: "ساقه‌اش توخالی است و در آب زیاد نرم می‌شود. آب کم بریزید و هر روز عوضش کنید.",
  },
  tulip: {
    name: "لاله",
    price: 130_000,
    about: "ساده، کشیده و بهاری",
    days: "۵ تا ۷ روز",
    water: "یک‌سوم گلدان، خنک",
    tip: "در گلدان هم قد می‌کشد و سمت نور خم می‌شود. هر روز گلدان را نیم دور بچرخانید.",
  },
  poppy: {
    name: "شقایق",
    price: 150_000,
    about: "گلبرگ‌هایی به نازکی کاغذ",
    days: "۴ تا ۶ روز",
    water: "یک‌سوم گلدان",
    tip: "ته ساقه را ده ثانیه در آب داغ بگیرید و بعد در آب خنک بگذارید. شیره‌ی ساقه بند می‌آید و گل بیشتر می‌ماند.",
  },
  anemone: {
    name: "شقایق نعمانی",
    price: 140_000,
    about: "پنج گلبرگ باز و یک دل روشن",
    days: "۵ تا ۷ روز",
    water: "نصف گلدان",
    tip: "شب‌ها بسته می‌شود و صبح دوباره باز. در جای خنک، این کار را روزهای بیشتری تکرار می‌کند.",
  },
  peony: {
    name: "صدتومانی",
    price: 390_000,
    about: "پرحجم و باشکوه",
    days: "۵ تا ۷ روز",
    water: "نصف گلدان",
    tip: "غنچه‌ی سفت را در اتاق گرم بگذارید تا باز شود. بعد از باز شدن، جای خنک عمرش را بیشتر می‌کند.",
  },
  hydrangea: {
    name: "هورتانسیا",
    price: 420_000,
    about: "یک شاخه‌اش نیمی از دسته را پر می‌کند",
    days: "۷ تا ۱۰ روز",
    water: "تا دوسوم گلدان",
    tip: "اگر بی‌حال شد، سر گل را نیم ساعت در آب خنک فرو ببرید. از گلبرگ‌هایش هم آب می‌گیرد.",
  },
  calla: {
    name: "شیپوری",
    price: 190_000,
    about: "خط‌های تمیز و امروزی",
    days: "۸ تا ۱۲ روز",
    water: "چند سانت کف گلدان",
    tip: "ساقه‌ی آبدارش در آب زیاد نرم می‌شود. فقط چند سانت آب بریزید و هر دو روز ته ساقه را کوتاه کنید.",
  },
  eucalyptus: {
    name: "اکالیپتوس",
    price: 60_000,
    about: "میان گل‌ها فاصله می‌اندازد تا بهتر دیده شوند",
    days: "۲ تا ۳ هفته",
    water: "نصف گلدان",
    tip: "بعد از رفتن گل‌ها دورش نریزید. بدون آب خشک می‌شود و ماه‌ها می‌ماند.",
  },
} as const satisfies Record<string, Entry>;

export type StemId = keyof typeof STEMS;
export const stemIds = Object.keys(STEMS) as StemId[];
export const isStem = (id: string | null | undefined): id is StemId => Boolean(id && Object.hasOwn(STEMS, id));
export const stemPhoto = (id: StemId): PictureName => `stem/${id}`;

export const WRAPS = {
  ivory: { label: "شیری", price: 90_000, swatch: "#e9dcc6" },
  kraft: { label: "کرافت", price: 90_000, swatch: "#b3865b" },
  rose: { label: "گلبهی", price: 110_000, swatch: "#c79d90" },
  wine: { label: "زرشکی", price: 110_000, swatch: "#5c1628" },
} as const;
export type WrapId = keyof typeof WRAPS;
export const wrapIds = Object.keys(WRAPS) as WrapId[];

export const TYING = 180_000;
export const MIN_STEMS = 5;
export const MAX_STEMS = 31;

/** What's in it, in the order of the list above. */
export const stemsIn = (b: Bouquet) => stemIds.flatMap((id) => (b.stems[id] ? [[id, b.stems[id]] as const] : []));
export const stemCount = (b: Bouquet) => stemsIn(b).reduce((sum, [, n]) => sum + n, 0);
/** Stems, paper, and the work of tying it. */
export const bouquetPrice = (b: Bouquet) => stemsIn(b).reduce((sum, [id, n]) => sum + STEMS[id].price * n, 0) + WRAPS[b.wrap].price + TYING;

/* Flowers chosen on one page arrive in the builder through its address: `?stems=tulip.3,rose.2`. */
export const writeStems = (b: Bouquet) =>
  stemsIn(b)
    .map(([id, n]) => `${id}.${n}`)
    .join(",");
/** Whatever isn't a flower, or doesn't fit in one bouquet, is left out. */
export function readStems(text: string | null): Bouquet["stems"] {
  const stems: Bouquet["stems"] = {};
  let room = MAX_STEMS;
  for (const part of (text ?? "").split(",")) {
    const [id, count] = part.split(".");
    const n = Math.min(Number(count), room);
    if (!isStem(id) || stems[id] || !Number.isInteger(n) || n < 1) continue;
    stems[id] = n;
    room -= n;
  }
  return stems;
}

/** Somewhere to begin. */
export const STARTS = {
  soft: { label: "ملایم", stems: { dustyrose: 4, whiterose: 3, peony: 2, ranunculus: 3, eucalyptus: 5 }, wrap: "ivory" },
  red: { label: "قرمز", stems: { rose: 9, eucalyptus: 5 }, wrap: "wine" },
  white: { label: "سفید", stems: { whiterose: 6, gardenrose: 3, eucalyptus: 6 }, wrap: "kraft" },
  spring: { label: "بهاری", stems: { tulip: 6, poppy: 4, ranunculus: 4, eucalyptus: 3 }, wrap: "rose" },
} as const satisfies Record<string, Bouquet & { label: string }>;
export type StartId = keyof typeof STARTS;
export const startIds = Object.keys(STARTS) as StartId[];
