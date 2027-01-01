"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { events, estimate, tablesFor, type EventId } from "@/data/events";
import { mobile } from "@/lib/checkout";
import { jalaliMonth, MONTHS, number } from "@/lib/fa";
import { instagram } from "@/lib/site";
import { useNow } from "@/lib/use-now";
import { Field } from "../checkout/field";
import { Photo } from "../photo";
import { Shapes } from "../shapes";
import { SwapPhoto } from "../swap-photo";
import { RollingNumber } from "../ui/price";

const inMillions = (n: number) => number(n / 1_000_000);

/* Five kinds of occasions, each photo with a width and a height on the page of its own. */
const places: Record<EventId, { at: string; shape: string; sizes: string }> = {
  wedding: { at: "col-span-2 lg:col-span-7", shape: "aspect-[1.42]", sizes: "(min-width: 64rem) 44rem, 92vw" },
  engagement: { at: "lg:col-span-5", shape: "aspect-4/5 lg:aspect-[1.005]", sizes: "(min-width: 64rem) 31rem, 46vw" },
  birthday: { at: "lg:col-span-4", shape: "aspect-4/5 lg:aspect-[1.06]", sizes: "(min-width: 64rem) 30rem, 60vw" },
  opening: { at: "lg:col-span-4", shape: "aspect-4/5 lg:aspect-[1.06]", sizes: "(min-width: 64rem) 24rem, 46vw" },
  weekly: { at: "lg:col-span-4", shape: "aspect-4/5 lg:aspect-[1.06]", sizes: "(min-width: 64rem) 24rem, 46vw" },
};

/** What we do, and the form it fills in. */
export function Planner() {
  const form = useRef<HTMLElement>(null);
  const [kindId, setKind] = useState<EventId>("wedding");
  const kind = events.find((e) => e.id === kindId)!;

  const choose = (id: EventId) => {
    setKind(id);
    form.current?.scrollIntoView();
    form.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <section aria-labelledby="kinds" className="shell py-14 lg:py-24">
        <h2 id="kinds" className="t-2 max-w-[20ch]">
          برای جمع‌های کوچک و مراسم بزرگ
        </h2>
        <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 lg:mt-12 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-12">
          {events.map((e) => (
            <li key={e.id} className={places[e.id].at}>
              <Photo name={e.picture} sizes={places[e.id].sizes} className={`w-full shadow-(--lift) ${places[e.id].shape}`} />
              <h3 className="t-3 mt-4">{e.name}</h3>
              <p className="max-w-[38ch] text-soft max-sm:text-sm">{e.parts}</p>
              <p className="mt-1 flex flex-wrap items-baseline gap-x-5 gap-y-1">
                <span>{`از ${inMillions(e.base)} میلیون تومان`}</span>
                <button type="button" onClick={() => choose(e.id)} aria-label={`برآورد هزینه، ${e.name}`} className="link">
                  برآورد هزینه
                </button>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section ref={form} id="plan" tabIndex={-1} aria-labelledby="plan-title" className="planner outline-none">
        <Shapes box="0 0 1440 900" paths={["M-40 -40L700 -40C800 180 730 420 560 520C430 590 330 640 300 980L-40 980Z", "M1040 920C1060 660 1160 560 1300 570L1460 600L1460 920Z"]} />
        <div className="shell">
          <Form kind={kind} onKind={setKind} />
        </div>
      </section>
    </>
  );
}

function Form({ kind, onKind }: { kind: (typeof events)[number]; onKind: (id: EventId) => void }) {
  const now = useNow();
  const [guests, setGuests] = useState(80);
  const [month, setMonth] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [problems, setProblems] = useState<{ name?: string; phone?: string }>({});
  const [done, setDone] = useState(false);
  const result = useRef<HTMLDivElement>(null);
  const first = now ? jalaliMonth(now) : 0;
  const cost = estimate(kind, guests);
  const weekly = kind.id === "weekly";

  useEffect(() => {
    if (done) result.current?.focus();
  }, [done]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = {
      name: name.trim().length < 2 ? "نام خودتان را وارد کنید." : undefined,
      phone: /^09\d{9}$/.test(mobile(phone)) ? undefined : "شماره‌ی موبایل باید ۱۱ رقم باشد و با ۰۹ شروع شود.",
    };
    setProblems(found);
    const id = found.name ? "event-name" : found.phone ? "event-phone" : null;
    if (id) document.getElementById(id)?.focus();
    else setDone(true);
  };

  return (
    <div className="frost grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-9 p-5 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:p-14">
      <div className="lg:sticky lg:top-[calc(var(--head)+2.5rem)] lg:self-start">
        <h2 id="plan-title" className="t-2">
          برآورد اولیه‌ی هزینه
        </h2>
        <p className="mt-4 max-w-[42ch] text-lg text-soft">{weekly ? "هزینه‌ی هر هفته، همراه گلدان و تعویض گل‌ها." : "قیمت نهایی به فصل، نوع گل و فضای مراسم بستگی دارد و بعد از گفت‌وگو مشخص می‌شود."}</p>
        <div className="mt-8" aria-live="polite">
          <p className="flex flex-wrap items-baseline gap-x-3 text-3xl font-light text-wine lg:text-4xl">
            <RollingNumber value={cost.from / 1_000_000} />
            <span>تا</span>
            <RollingNumber value={cost.to / 1_000_000} />
            <span className="text-lg font-medium">میلیون تومان</span>
          </p>
          <p className="mt-2 text-soft">{weekly ? `گل تازه برای ${number(tablesFor(guests))} میز` : `${number(guests)} مهمان، حدود ${number(tablesFor(guests))} میز`}</p>
        </div>
        <SwapPhoto name={kind.picture} alt="" sizes="26rem" className="mt-9 aspect-[1.3] w-full max-lg:hidden" />
      </div>

      {done ? (
        <div ref={result} tabIndex={-1} className="fresh self-center outline-none">
          <h3 className="t-3">{`${name.trim()} عزیز، خلاصه‌ی مراسم آماده است`}</h3>
          <p className="mt-3 max-w-[48ch]">{`${kind.name}${month === null ? "" : ` در ${MONTHS[month]}`}، برای ${number(guests)} نفر.`}</p>
          <p className="mt-3 max-w-[48ch] text-soft">این فرم نمونه است و چیزی فرستاده نشد. برای هماهنگی واقعی، همین اطلاعات را در اینستاگرام لوتو بفرستید.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={instagram.href} target="_blank" rel="noopener" className="btn">
              اینستاگرام لوتو
            </a>
            <button type="button" className="btn btn-line" onClick={() => setDone(false)}>
              ویرایش
            </button>
          </div>
        </div>
      ) : (
        <form noValidate onSubmit={submit} className="grid gap-8">
          <fieldset>
            <legend className="mb-3 font-medium text-wine">نوع مراسم</legend>
            <div className="flex flex-wrap gap-2">
              {events.map((e) => (
                <label key={e.id} className="chip cursor-pointer">
                  <input type="radio" name="kind" checked={e.id === kind.id} onChange={() => onKind(e.id)} className="sr-only" />
                  {e.name}
                </label>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="guests" className="flex items-baseline justify-between font-medium text-wine">
              {weekly ? "تعداد صندلی" : "تعداد مهمان"}
              <output htmlFor="guests" className="text-xl">
                {number(guests)}
              </output>
            </label>
            <input
              id="guests"
              type="range"
              min={8}
              max={400}
              step={8}
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              aria-valuetext={`${number(guests)} نفر`}
              className="range mt-4"
              style={{ "--at": `${((guests - 8) / 392) * 100}%` } as CSSProperties}
            />
          </div>
          <fieldset>
            <legend className="mb-3 font-medium text-wine">{weekly ? "شروع از" : "ماه برگزاری"}</legend>
            <div className="flex flex-wrap gap-2">
              {MONTHS.map((_, i) => (i + first) % 12).map((i) => (
                <label key={i} className="chip cursor-pointer">
                  <input type="radio" name="month" checked={month === i} onChange={() => setMonth(i)} className="sr-only" />
                  {MONTHS[i]}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="event-name" label="نام شما" problem={problems.name}>
              {(a) => <input {...a} value={name} onChange={(e) => setName(e.target.value)} className="field" autoComplete="name" />}
            </Field>
            <Field id="event-phone" label="موبایل شما" problem={problems.phone}>
              {(a) => <input {...a} value={phone} onChange={(e) => setPhone(e.target.value)} className="field text-end" dir="ltr" type="tel" inputMode="tel" autoComplete="tel" />}
            </Field>
          </div>
          <div>
            <button type="submit" className="btn">
              آماده کردن خلاصه
            </button>
            <p className="mt-3 text-sm text-soft">این فرم نمونه است و اطلاعات شما جایی فرستاده نمی‌شود.</p>
          </div>
        </form>
      )}
    </div>
  );
}
