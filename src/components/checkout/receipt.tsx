"use client";

import Image from "next/image";
import Link from "next/link";
import { money, number } from "@/lib/fa";
import { useOrder } from "@/lib/order";
import { CardFront } from "../card-writer";
import { Quiet } from "../quiet";
import { Shapes } from "../shapes";

export function Receipt() {
  const order = useOrder();
  if (order === undefined) return <div className="min-h-[70svh]" aria-busy="true" />;
  if (!order)
    return (
      <Quiet title="سفارشی برای نمایش نیست" text="خلاصه‌ی سفارش فقط تا وقتی این پنجره باز است نمایش داده می‌شود.">
        <Link href="/shop" className="btn">
          دیدن دسته‌گل‌ها
        </Link>
      </Quiet>
    );

  return (
    <div className="product">
      <Shapes box="0 0 1440 1000" paths={["M-40 120C160 40 420 60 640 170C820 262 800 560 690 700C560 860 220 900 -40 800Z"]} hold="xMinYMin" />
      <div className="shell grid items-start gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div>
          <h1 className="t-1">{`خلاصه‌ی سفارش برای ${order.to}`}</h1>
          <p className="lede mt-5 max-w-[46ch]">شماره‌ی سفارش: {order.code}. این وب‌سایت نسخه‌ی نمونه است، پس سفارش ارسال نشده و پرداختی انجام نشده است. برای سفارش واقعی، در اینستاگرام لوتو پیام بدهید.</p>
          <dl className="tile mt-10 grid gap-5 rounded-panel p-6 sm:p-8">
            {[
              ["زمان تحویل", order.when],
              ["نشانی", order.where],
              ["هماهنگی", order.surprise ? "گیرنده خبر ندارد و فقط با شما هماهنگ می‌شود" : "پیش از تحویل با گیرنده تماس گرفته می‌شود"],
            ].map(([term, text]) => (
              <div key={term} className="grid gap-x-6 gap-y-1 sm:grid-cols-[8rem_1fr]">
                <dt className="font-medium text-wine">{term}</dt>
                <dd className="break-words text-soft">{text}</dd>
              </div>
            ))}
          </dl>
          <Link href="/shop" className="btn mt-9">
            بازگشت به دسته‌گل‌ها
          </Link>
        </div>

        <div>
          <div className="flex items-stretch gap-4">
            <div className="w-32 shrink-0 self-start sm:w-44">
              <span className="card-front cursor-default!">
                <CardFront id={order.card} sizes="176px" />
              </span>
            </div>
            <div className="card-paper flex min-h-44 min-w-0 grow flex-col">
              <p className="text-lg leading-loose break-words whitespace-pre-wrap text-wine sm:text-xl sm:leading-loose">{order.note || "کارت بدون نوشته"}</p>
              <p className="mt-auto pt-3 text-soft">{`برای ${order.to}`}</p>
            </div>
          </div>
          <ul className="mt-6 grid gap-2">
            {order.lines.map((l, i) => (
              <li key={i} className="tile flex items-center gap-4 p-2.5 pe-5">
                <div className="photo h-20 w-16 shrink-0 rounded-thumb">
                  <Image src={l.picture} alt="" fill sizes="64px" />
                </div>
                <div className="min-w-0 grow">
                  <p className="font-medium text-wine">{l.qty > 1 ? `${l.name}، ${number(l.qty)} عدد` : l.name}</p>
                  <p className="text-[0.95rem] text-soft">{l.detail}</p>
                </div>
                <p className="whitespace-nowrap">{money(l.price)}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 flex justify-between gap-4 px-2 text-soft">
            <span>هزینه‌ی ارسال</span>
            <span>{money(order.fee)}</span>
          </p>
          <p className="mt-2 flex justify-between gap-4 px-2 text-xl font-medium text-wine">
            <span>مبلغ کل</span>
            <span>{money(order.total)}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
