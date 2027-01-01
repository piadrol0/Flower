import { AREAS, deliveryDays, SLOTS, slotOpen } from "./delivery";
import { latinDigits } from "./fa";

export type Fields = { name: string; phone: string; to: string; toPhone: string; area: string; address: string; day: string; slot: string };
export type Problems = Partial<Record<keyof Fields, string>>;

/** ۰۹۱۲…, +98912… or 912…, with or without spaces, as 0912… */
export function mobile(text: string) {
  const n = latinDigits(text)
    .replace(/[\s\-()]/g, "")
    .replace(/^(\+98|0098|98(?=9\d{9}$))/, "0");
  return /^9\d{9}$/.test(n) ? `0${n}` : n;
}
const isMobile = (text: string) => /^09\d{9}$/.test(mobile(text));

/** Each problem says how to put it right. The order is the order on the page. */
export function check(f: Fields, now: Date): Problems {
  const out: Problems = {};
  const need = "شماره‌ی موبایل باید ۱۱ رقم باشد و با ۰۹ شروع شود.";
  const day = deliveryDays(now).find((d) => d.id === f.day);
  const slot = SLOTS.find((s) => s.id === f.slot);
  if (!day) out.day = "روز تحویل را انتخاب کنید.";
  if (!slot) out.slot = "ساعت تحویل را انتخاب کنید.";
  else if (day && !slotOpen(slot, day.offset, now)) out.slot = "برای این ساعت دیر شده است. ساعت یا روز دیگری را انتخاب کنید.";
  if (f.to.trim().length < 2) out.to = "نام گیرنده را وارد کنید.";
  if (!isMobile(f.toPhone)) out.toPhone = need;
  if (!AREAS.some((a) => a.id === f.area)) out.area = "محدوده‌ی ارسال را انتخاب کنید تا هزینه‌ی پیک مشخص شود.";
  if (f.address.trim().length < 10) out.address = "نشانی را کامل بنویسید: خیابان، کوچه، پلاک و واحد.";
  if (f.name.trim().length < 2) out.name = "نام خودتان را وارد کنید.";
  if (!isMobile(f.phone)) out.phone = need;
  return out;
}
