"use client";

import Link from "next/link";
import { useAccount } from "@/lib/account";
import { describe } from "@/lib/cart";
import { sayWhen } from "@/lib/delivery";
import { money, number } from "@/lib/fa";
import { useOrder } from "@/lib/order";
import { instagram } from "@/lib/site";
import { useNow } from "@/lib/use-now";
import { CardFront } from "../card-writer";
import { Thumb } from "../photo";
import { Quiet } from "../ui/quiet";

export function Receipt() {
  const order = useOrder();
  const account = useAccount();
  const now = useNow();
  if (order === undefined || !now) return <div className="min-h-[70svh]" aria-busy="true" />;
  if (!order)
    return (
      <Quiet title="سفارشی برای نمایش نیست" text="خلاصه‌ی سفارش فقط تا وقتی این پنجره باز است نمایش داده می‌شود.">
        <Link href="/shop" className="btn">
          دیدن دسته‌گل‌ها
        </Link>
      </Quiet>
    );

  const facts = [
    ["زمان تحویل", sayWhen(order.day, order.slot, now)],
    ["نشانی", order.where],
    ["هماهنگی", order.surprise ? "گیرنده خبر ندارد و فقط با شما هماهنگ می‌شود." : "پیش از تحویل با گیرنده تماس گرفته می‌شود."],
  ];

  return (
    <div className="shell pt-10 pb-(--gap)">
      <div className="checkout">
        <div className="min-w-0">
          <h1>{`خلاصه‌ی سفارش برای ${order.to}`}</h1>
          <p className="mt-2 max-w-[62ch] text-soft">
            {`کد سفارش ${order.code}. این وب‌سایت نسخه‌ی نمونه است، پس سفارشی فرستاده نشده و پرداختی انجام نشده است. برای سفارش واقعی، در `}
            <a href={instagram.href} target="_blank" rel="noopener" className="underlined">
              اینستاگرام لوتو
            </a>
            {" پیام بدهید."}
          </p>

          <dl className="mt-7 border-t border-line">
            {facts.map(([term, text]) => (
              <div key={term} className="grid gap-x-8 border-b border-line py-3.5 sm:grid-cols-[120px_1fr]">
                <dt className="font-medium text-wine">{term}</dt>
                <dd className="min-w-0 break-words">{text}</dd>
              </div>
            ))}
            <div className="grid gap-x-8 gap-y-2 border-b border-line py-3.5 sm:grid-cols-[120px_1fr]">
              <dt className="font-medium text-wine">کارت</dt>
              <dd className="flex min-w-0 items-start gap-4">
                <span className="card-front shrink-0">
                  <CardFront id={order.card} />
                </span>
                <span className="min-w-0 break-words whitespace-pre-wrap">{order.note || "بدون نوشته"}</span>
              </dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/shop" className="btn">
              بازگشت به محصولات
            </Link>
            {account && (
              <Link href="/account" className="btn btn-line">
                سفارش‌های من
              </Link>
            )}
          </div>
        </div>

        <aside aria-labelledby="bought" className="totals max-md:mt-6">
          <h2 id="bought">آنچه انتخاب کردید</h2>
          <ul className="mt-2">
            {order.items.map(describe).map((l) => (
              <li key={l.id} className="mini">
                <Thumb of={l} />
                <span className="min-w-0">
                  {l.name}
                  <span className="small block text-soft">{l.qty > 1 ? `${l.detail}، ${number(l.qty)} عدد` : l.detail}</span>
                </span>
                <span className="small">{number(l.price * l.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="sum">
            <div>
              <dt>هزینه‌ی ارسال</dt>
              <dd>{money(order.fee)}</dd>
            </div>
            <div className="whole">
              <dt>مبلغ کل</dt>
              <dd>{money(order.total)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
