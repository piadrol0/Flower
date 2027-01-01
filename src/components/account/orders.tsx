"use client";

import { sampleOrders } from "@/data/sample-account";
import { useAccount } from "@/lib/account";
import { cart, describe } from "@/lib/cart";
import { sayWhen } from "@/lib/delivery";
import { fullDate, list, money, number } from "@/lib/fa";
import { stageOf, STAGES, type Order } from "@/lib/order";
import { toast } from "@/lib/toast";
import { useNow } from "@/lib/use-now";
import { Thumb } from "../photo";

const names = (o: Order) => list(o.items.map(describe).map((l) => (l.qty > 1 ? `${number(l.qty)} ${l.name}` : l.name)));

/** What's on its way, and what came before. Until there's a first order, the page shows what it will look like. */
export function Orders() {
  const account = useAccount();
  const now = useNow();
  if (!account || !now) return null;

  const own = account.orders.length > 0;
  const all = (own ? account.orders : sampleOrders(now)).map((order) => ({ order, stage: stageOf(order, now) }));
  const open = all.filter((o) => o.stage < 3);
  const past = all.filter((o) => o.stage === 3);

  return (
    <>
      {!own && <p className="small mb-6 rounded-thumb bg-blush px-4 py-2.5">هنوز سفارشی ثبت نکرده‌اید. این سفارش‌ها نمونه‌اند تا ببینید این صفحه چطور کار می‌کند.</p>}

      {open.length > 0 && (
        <section aria-labelledby="open-orders" className="mb-10">
          <h2 id="open-orders" className="mb-4">
            سفارش‌های در راه
          </h2>
          <ul className="grid gap-4">
            {open.map(({ order: o, stage }) => (
              <li key={o.code} className="order-card">
                <div className="flex flex-wrap justify-between gap-x-4 gap-y-2">
                  <div>
                    <h3>{names(o)}</h3>
                    <p className="small text-soft">{`برای ${o.to}، ${sayWhen(o.day, o.slot, now)}`}</p>
                  </div>
                  <div className="text-end max-sm:text-start">
                    <p className="font-semibold">{money(o.total)}</p>
                    <p className="small text-soft">{`کد سفارش ${o.code}`}</p>
                  </div>
                </div>
                <ol className="track" aria-label="وضعیت سفارش">
                  {STAGES.map((s, i) => (
                    <li key={s} data-done={i <= stage ? "" : undefined} aria-current={i === stage ? "step" : undefined}>
                      {s}
                    </li>
                  ))}
                </ol>
              </li>
            ))}
          </ul>
        </section>
      )}

      {past.length > 0 && (
        <section aria-labelledby="past-orders">
          <h2 id="past-orders">سفارش‌های قبلی</h2>
          <ul>
            {past.map(({ order: o }) => {
              const first = describe(o.items[0]);
              return (
                <li key={o.code} className="past">
                  <Thumb of={first} />
                  <div className="min-w-0">
                    <h3 className="text-body">{names(o)}</h3>
                    <p className="small text-soft">{o.items.length > 1 ? fullDate(new Date(o.at)) : `${fullDate(new Date(o.at))}، ${first.detail}`}</p>
                  </div>
                  <p className="past-price">{money(o.total)}</p>
                  <button
                    type="button"
                    className="btn btn-line btn-small"
                    aria-label={`سفارش دوباره‌ی ${names(o)}`}
                    onClick={() => {
                      cart.addAgain(o.items);
                      toast(`«${names(o)}» به سبد اضافه شد`, "cart");
                    }}
                  >
                    سفارش دوباره
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </>
  );
}
