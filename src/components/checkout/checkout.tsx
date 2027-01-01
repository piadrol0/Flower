"use client";

import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { cart, useCart } from "@/lib/cart";
import { check, type Fields, type Problems } from "@/lib/checkout";
import { AREAS, SLOTS, type SlotId } from "@/lib/delivery";
import { money, number } from "@/lib/fa";
import { orderCode, saveOrder } from "@/lib/order";
import { setDay, setSlot, useDelivery } from "@/lib/use-delivery";
import { Quantity } from "../cart-panel";
import { CardWriter } from "../card-writer";
import { Quiet } from "../quiet";
import { RollingPrice } from "../ui/price";
import { Shapes } from "../shapes";
import { Field, Problem } from "./field";

type Typed = Omit<Fields, "day" | "slot">;
const START: Typed = { name: "", phone: "", to: "", toPhone: "", area: "", address: "" };

export function Checkout() {
  const router = useRouter();
  const when = useDelivery();
  const { lines, card, note, total } = useCart();
  const [given, setGiven] = useState<Typed>(START);
  const [surprise, setSurprise] = useState(false);
  const [problems, setProblems] = useState<Problems>({});
  const [leaving, setLeaving] = useState(false);

  if (!when || leaving) return <div className="min-h-[70svh]" aria-busy="true" />;
  if (!lines.length) return <Empty />;

  const { days, day, open, slot } = when;
  const fields: Fields = { ...given, day: day.id, slot: slot.id };
  // What is still missing, looked at while typing. It is only said out loud after the button has been pressed.
  const missing = check(fields, new Date());
  const ready = (...keys: (keyof Fields)[]) => keys.every((k) => !missing[k]);
  const area = AREAS.find((a) => a.id === fields.area);

  const set = (key: keyof Typed, value: string) => {
    setGiven({ ...given, [key]: value });
    if (problems[key]) setProblems({ ...problems, [key]: undefined });
  };
  const input = (key: keyof Typed) => ({ value: given[key], onChange: (e: { target: { value: string } }) => set(key, e.target.value) });

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = check(fields, new Date());
    setProblems(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    saveOrder({
      code: orderCode(),
      lines: lines.map((l) => ({ name: l.name, detail: l.detail, qty: l.qty, price: l.price * l.qty, picture: l.picture.src })),
      card,
      note,
      to: fields.to.trim(),
      when: `${day.name}، ${day.date}، ساعت ${slot.label}`,
      where: fields.address.trim(),
      surprise,
      fee: area!.fee,
      total: total + area!.fee,
    });
    setLeaving(true);
    cart.clear();
    router.push("/order");
  };

  return (
    <div className="product overflow-visible!">
      <Shapes box="0 0 1440 1000" paths={["M-40 120C160 40 420 60 640 170C820 262 800 560 690 700C560 860 220 900 -40 800Z"]} hold="xMinYMin" />
      <div className="shell">
        <h1 className="t-1">تکمیل سفارش</h1>
        <div className="mt-7 grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-10 lg:mt-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <form id="order" noValidate onSubmit={submit} className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4 lg:gap-5">
            <Part n={1} title="متن کارت" done={Boolean(note)}>
              <CardWriter occasion={lines[0].occasion} />
            </Part>

            <Part n={2} title="زمان تحویل" done>
              <Choices id="day" legend="روز" problem={problems.day} long>
                {days.map((d) => (
                  <Choice key={d.id} name="day" id={d.id} on={d === day} onPick={setDay} first={d === days[0] ? "day" : undefined}>
                    {d.name}
                    <small>{d.date}</small>
                  </Choice>
                ))}
              </Choices>
              <Choices id="slot" legend="ساعت" problem={problems.slot}>
                {SLOTS.map((s) => {
                  const can = open.includes(s);
                  return (
                    <Choice key={s.id} name="slot" id={s.id} on={s === slot} onPick={(v) => setSlot(v as SlotId)} disabled={!can} first={s === open[0] ? "slot" : undefined}>
                      {s.label}
                      {!can && <small>گذشته</small>}
                    </Choice>
                  );
                })}
              </Choices>
            </Part>

            <Part n={3} title="گیرنده" done={ready("to", "toPhone", "area", "address")}>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="to" label="نام گیرنده" problem={problems.to}>
                  {(a) => <input {...a} {...input("to")} className="field" autoComplete="off" />}
                </Field>
                <Field id="toPhone" label="موبایل گیرنده" problem={problems.toPhone}>
                  {(a) => <input {...a} {...input("toPhone")} className="field text-end" dir="ltr" type="tel" inputMode="tel" autoComplete="off" />}
                </Field>
              </div>
              <Choices id="area" legend="محدوده‌ی ارسال" problem={problems.area}>
                {AREAS.map((a, i) => (
                  <Choice key={a.id} name="area" id={a.id} on={a.id === fields.area} onPick={(v) => set("area", v)} first={i === 0 ? "area" : undefined}>
                    {a.label}
                    <small>{money(a.fee)}</small>
                  </Choice>
                ))}
              </Choices>
              <Field id="address" label="نشانی" problem={problems.address}>
                {(a) => <textarea {...a} {...input("address")} className="field" rows={3} autoComplete="street-address" />}
              </Field>
              <label className="flex cursor-pointer items-start gap-3.5 rounded-thumb">
                <input type="checkbox" checked={surprise} onChange={(e) => setSurprise(e.target.checked)} className="tick mt-0.5" />
                <span>
                  <span className="font-medium">گیرنده خبر ندارد</span>
                  <span className="block text-sm text-soft">برای هماهنگی فقط با شما تماس می‌گیریم تا غافلگیری خراب نشود.</span>
                </span>
              </label>
            </Part>

            <Part n={4} title="فرستنده" done={ready("name", "phone")}>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="name" label="نام شما" problem={problems.name}>
                  {(a) => <input {...a} {...input("name")} className="field" autoComplete="name" />}
                </Field>
                <Field id="phone" label="موبایل شما" hint="فقط برای هماهنگی تحویل." problem={problems.phone}>
                  {(a) => <input {...a} {...input("phone")} className="field text-end" dir="ltr" type="tel" inputMode="tel" autoComplete="tel" />}
                </Field>
              </div>
            </Part>
          </form>

          <aside aria-labelledby="summary" className="min-w-0 lg:sticky lg:top-[calc(var(--head)+1.5rem)] lg:self-start">
            <div className="rounded-panel border border-white/80 bg-[#f8e8de] p-4 shadow-(--lift) sm:p-6">
              <h2 id="summary" className="t-3 px-1">
                خلاصه‌ی سفارش
              </h2>
              <ul className="mt-3 grid grid-cols-[minmax(0,1fr)] gap-2.5">
                {lines.map((l) => (
                  <li key={l.id} className="tile flex gap-4 p-2.5">
                    <div className="photo h-24 w-19 shrink-0 rounded-thumb">
                      <Image src={l.picture.src} alt="" fill sizes="76px" />
                    </div>
                    <div className="min-w-0 grow">
                      <p className="font-medium text-wine">{l.name}</p>
                      <p className="text-[0.95rem] leading-relaxed text-soft">{l.detail}</p>
                      <div className="flex flex-wrap items-center justify-between gap-x-3">
                        <Quantity line={l} />
                        <p className="whitespace-nowrap">{money(l.price * l.qty)}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <dl className="mt-5 grid gap-2 px-1">
                <Row term="تحویل">{`${day.name}، ساعت ${slot.label}`}</Row>
                <Row term="گل و هدیه">{money(total)}</Row>
                <Row term="هزینه‌ی ارسال">{area ? money(area.fee) : "بعد از انتخاب محدوده"}</Row>
                <div className="mt-2 flex items-baseline justify-between gap-4 text-lg font-medium text-wine">
                  <dt>مبلغ کل</dt>
                  <dd>
                    <RollingPrice value={total + (area?.fee ?? 0)} className="text-2xl" />
                  </dd>
                </div>
              </dl>
              <button type="submit" form="order" className="btn mt-6 w-full">
                ثبت سفارش نمونه
              </button>
              <p className="mt-3 text-sm text-soft">این فروشگاه نسخه‌ی نمونه است. پرداختی انجام نمی‌شود، سفارشی برای لوتو فرستاده نمی‌شود و اطلاعاتتان از این مرورگر خارج نمی‌شود.</p>
              <p role="alert" className="text-sm font-medium text-wine">
                {Object.values(problems).some(Boolean) ? `${number(Object.values(problems).filter(Boolean).length)} مورد را کامل کنید.` : ""}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

/** One step of the order. Its number turns into a tick once nothing is missing in it. */
function Part({ n, title, done, children }: { n: number; title: string; done: boolean; children: ReactNode }) {
  return (
    <section className="tile grid grid-cols-[minmax(0,1fr)] gap-6 rounded-panel p-5 sm:p-8">
      <h2 className="t-3 flex items-center gap-3.5">
        <span aria-hidden className={`step-mark transition-colors duration-500 ${done ? "border-wine! bg-wine! text-paper!" : ""}`}>
          {done ? <Check className="fresh size-5" strokeWidth={2} /> : number(n)}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Choices({ id, legend, problem, long, children }: { id: string; legend: string; problem?: string; long?: boolean; children: ReactNode }) {
  return (
    <fieldset aria-describedby={problem ? `${id}-problem` : undefined} className="min-w-0">
      <legend className="mb-2.5 font-medium text-wine">{legend}</legend>
      <div className={`options ${long ? "options-long" : ""}`}>{children}</div>
      <Problem id={id} text={problem} />
    </fieldset>
  );
}

function Choice({ name, id, on, onPick, disabled, first, children }: { name: string; id: string; on: boolean; onPick: (id: string) => void; disabled?: boolean; first?: string; children: ReactNode }) {
  return (
    <label className="option has-disabled:pointer-events-none has-disabled:opacity-45">
      {/* The first choice carries the field's id, so an error can put the focus here. */}
      <input id={first} type="radio" name={name} value={id} checked={on} disabled={disabled} onChange={() => onPick(id)} className="sr-only" />
      {children}
    </label>
  );
}

function Row({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-soft">{term}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function Empty() {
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
}
