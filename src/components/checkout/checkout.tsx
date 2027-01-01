"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { keepOrder, useAccount, type Address } from "@/lib/account";
import { cart, useCart } from "@/lib/cart";
import { check, type Fields, type Problems } from "@/lib/checkout";
import { AREAS } from "@/lib/delivery";
import { digits, money, number } from "@/lib/fa";
import { orderCode, saveOrder, type Order } from "@/lib/order";
import { useDelivery } from "@/lib/use-delivery";
import { CardWriter } from "../card-writer";
import { useCartPanel } from "../cart-panel";
import { Thumb } from "../photo";
import { WhenPicker } from "../shop/pickers";
import { Field, phoneInput, Problem } from "../ui/field";
import { Quiet } from "../ui/quiet";

type Typed = Omit<Fields, "day" | "slot">;

export function Checkout() {
  const router = useRouter();
  const when = useDelivery();
  const account = useAccount();
  const { open } = useCartPanel();
  const { lines, items, card, note, total } = useCart();
  const [given, setGiven] = useState<Partial<Typed>>({});
  const [surprise, setSurprise] = useState(false);
  const [problems, setProblems] = useState<Problems>({});
  const [leaving, setLeaving] = useState(false);

  if (!when || leaving) return <div className="min-h-[70svh]" aria-busy="true" />;
  if (!lines.length)
    return (
      <Quiet title="سبد شما خالی است" text="اول یک دسته‌گل انتخاب کنید. متن کارت، زمان تحویل و نشانی را بعد از آن وارد می‌کنید.">
        <Link href="/shop" className="btn">
          دیدن دسته‌گل‌ها
        </Link>
        <Link href="/builder" className="btn btn-line">
          ساخت دسته‌گل
        </Link>
      </Quiet>
    );

  const { day, slot } = when;
  const fields: Fields = {
    to: "",
    toPhone: "",
    area: AREAS[0].id,
    address: "",
    // Whoever is signed in has already told us this.
    name: account ? [account.name, account.family].filter(Boolean).join(" ") : "",
    phone: account ? digits(account.phone) : "",
    ...given,
    day: day.id,
    slot: slot.id,
  };
  const area = AREAS.find((a) => a.id === fields.area)!;
  const wrong = Object.values(problems).filter(Boolean).length;

  const set = (next: Partial<Typed>) => {
    setGiven({ ...given, ...next });
    setProblems({ ...problems, ...Object.fromEntries(Object.keys(next).map((k) => [k, undefined])) });
  };
  const input = (key: keyof Typed) => ({ name: key, value: fields[key], onChange: (e: { target: { value: string } }) => set({ [key]: e.target.value }) });
  const use = (a: Address) => set({ to: a.to, area: a.area, address: a.text, ...(a.phone && { toPhone: digits(a.phone) }) });

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = check(fields, new Date());
    setProblems(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    const order: Order = { code: orderCode(), at: Date.now(), items, card, note: note.trim(), to: fields.to.trim(), where: fields.address.trim(), day: day.id, slot: slot.id, surprise, fee: area.fee, total: total + area.fee };
    saveOrder(order);
    keepOrder(order);
    setLeaving(true);
    cart.clear();
    router.push("/order");
  };

  return (
    <div className="shell pt-8 pb-(--gap)">
      <h1 className="mb-6">تکمیل سفارش</h1>
      <div className="checkout">
        <form id="order" noValidate onSubmit={submit} className="min-w-0">
          <Part title="گیرنده" text="گل به دست چه کسی می‌رسد؟">
            {account && account.addresses.length > 0 && (
              <div>
                <p className="legend">نشانی‌های ذخیره‌شده</p>
                <ul className="chips">
                  {account.addresses.map((a) => (
                    <li key={a.id}>
                      <button type="button" className="chip" aria-pressed={fields.address === a.text} onClick={() => use(a)}>
                        {a.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="two">
              <Field id="to" label="نام گیرنده" problem={problems.to}>
                {(a) => <input {...a} {...input("to")} autoComplete="off" />}
              </Field>
              <Field id="toPhone" label="موبایل گیرنده" problem={problems.toPhone}>
                {(a) => <input {...a} {...phoneInput} {...input("toPhone")} autoComplete="off" />}
              </Field>
            </div>
            <fieldset className="min-w-0">
              <legend className="legend">محدوده‌ی ارسال</legend>
              <div className="opts opts-even">
                {AREAS.map((a) => (
                  <label key={a.id} className="opt">
                    <input type="radio" name="area" value={a.id} checked={a === area} onChange={() => set({ area: a.id })} className="sr-only" />
                    {a.label}
                    <small>{money(a.fee)}</small>
                  </label>
                ))}
              </div>
            </fieldset>
            <Field id="address" label="نشانی" problem={problems.address}>
              {(a) => <input {...a} {...input("address")} autoComplete="street-address" placeholder="خیابان، کوچه، پلاک و واحد" />}
            </Field>
            <label className="tick">
              <input type="checkbox" checked={surprise} onChange={(e) => setSurprise(e.target.checked)} />
              <span>
                گیرنده خبر ندارد
                <span className="small block text-soft">برای هماهنگی فقط با شما تماس می‌گیریم تا غافلگیری خراب نشود.</span>
              </span>
            </label>
          </Part>

          <Part title="زمان تحویل" text="هر روز، از ۱۰ صبح تا ۱۰ شب.">
            <WhenPicker />
            <Problem id="when" text={problems.day ?? problems.slot} />
          </Part>

          <Part title="کارت" text="اختیاری است.">
            <CardWriter occasion={lines[0].occasion} />
          </Part>

          <Part title="فرستنده" text="فقط برای هماهنگی تحویل.">
            <div className="two">
              <Field id="name" label="نام شما" problem={problems.name}>
                {(a) => <input {...a} {...input("name")} autoComplete="name" />}
              </Field>
              <Field id="phone" label="موبایل شما" problem={problems.phone}>
                {(a) => <input {...a} {...phoneInput} {...input("phone")} autoComplete="tel" />}
              </Field>
            </div>
          </Part>
        </form>

        <aside aria-labelledby="summary" className="totals">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="summary">خلاصه‌ی سفارش</h2>
            <button type="button" onClick={open} className="small underlined min-h-10 font-medium text-wine">
              ویرایش سبد
            </button>
          </div>
          <ul>
            {lines.map((l) => (
              <li key={l.id} className="mini">
                <Thumb of={l} />
                <span className="min-w-0">
                  {l.name}
                  <span className="small block text-soft">{l.qty > 1 ? `${l.detail}، ${number(l.qty)} عدد` : l.detail}</span>
                </span>
                <span className="small">
                  {number(l.price * l.qty)}
                  <span className="sr-only"> تومان</span>
                </span>
              </li>
            ))}
          </ul>
          <dl className="sum">
            <div>
              <dt>جمع سبد</dt>
              <dd>{money(total)}</dd>
            </div>
            <div>
              <dt>{`ارسال، ${area.label}`}</dt>
              <dd>{money(area.fee)}</dd>
            </div>
            <div>
              <dt>تحویل</dt>
              <dd>{`${day.name}، ${slot.label}`}</dd>
            </div>
            <div className="whole">
              <dt>مبلغ کل</dt>
              <dd aria-live="polite">{money(total + area.fee)}</dd>
            </div>
          </dl>
          <button type="submit" form="order" className="btn mt-4.5 w-full">
            ثبت سفارش نمونه
          </button>
          <p role="alert" className="problem mt-2 font-medium empty:hidden">
            {wrong ? `${number(wrong)} مورد را کامل کنید.` : ""}
          </p>
          <p className="small mt-3 text-soft">این فروشگاه نسخه‌ی نمونه است. پرداختی انجام نمی‌شود و اطلاعاتتان از این مرورگر خارج نمی‌شود.</p>
        </aside>
      </div>
    </div>
  );
}

function Part({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <section className="part">
      <div>
        <h2>{title}</h2>
        <p className="small text-soft">{text}</p>
      </div>
      <div className="stack">{children}</div>
    </section>
  );
}
