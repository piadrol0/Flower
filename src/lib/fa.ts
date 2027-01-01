/* Everything that turns data into Persian text: digits, money, dates, lists. */

const FA = "۰۱۲۳۴۵۶۷۸۹";

export const digits = (text: string | number) => String(text).replace(/\d/g, (d) => FA[Number(d)]);

/** What a phone keyboard may send: Persian or Arabic digits, as Latin ones. */
export const latinDigits = (text: string) => text.replace(/[۰-۹]/g, (d) => String(FA.indexOf(d))).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));

const grouped = new Intl.NumberFormat("fa-IR");
export const number = (n: number) => grouped.format(n);
export const money = (toman: number) => `${number(toman)} تومان`;

/** «نرگس، شب‌بو و رز» */
export const list = (items: readonly string[]) => (items.length < 2 ? (items[0] ?? "") : `${items.slice(0, -1).join("، ")} و ${items.at(-1)}`);

const zone = { timeZone: "Asia/Tehran" } as const;
const persian = "fa-IR-u-ca-persian";
const dayMonth = new Intl.DateTimeFormat(persian, { day: "numeric", month: "long", ...zone });
const weekday = new Intl.DateTimeFormat(persian, { weekday: "long", ...zone });
const parts = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  year: "numeric",
  month: "numeric",
  day: "numeric",
  ...zone,
});
const clock = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, ...zone });

/** ۱۰ دی */
export const dayAndMonth = (d: Date) => dayMonth.format(d);
const withYear = new Intl.DateTimeFormat(persian, { day: "numeric", month: "long", year: "numeric", ...zone });
/** ۲۴ آبان ۱۴۰۵ */
export const fullDate = (d: Date) => {
  const part = Object.fromEntries(withYear.formatToParts(d).map((p) => [p.type, p.value]));
  return `${part.day} ${part.month} ${part.year}`;
};
/** پنجشنبه, written the way the rest of the site writes it. */
export const weekdayName = (d: Date) => weekday.format(d).replace("پنجشنبه", "پنج‌شنبه");

/** The Jalali date in Tehran. The month runs from 0 (فروردین) to 11 (اسفند). */
export function jalali(d: Date) {
  const part = (type: string) => Number(parts.formatToParts(d).find((p) => p.type === type)?.value);
  return { year: part("year"), month: part("month") - 1, day: part("day") };
}
export const jalaliMonth = (d: Date) => jalali(d).month;
/** بهار is 0, زمستان is 3. */
export const SEASONS = ["بهار", "تابستان", "پاییز", "زمستان"] as const;
export const season = (d: Date) => SEASONS[Math.floor(jalaliMonth(d) / 3)];

/** Minutes since midnight in Tehran. */
export function tehranMinutes(d: Date) {
  const [h, m] = clock.format(d).split(":").map(Number);
  return h * 60 + m;
}

export const MONTHS = ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور", "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"] as const;
