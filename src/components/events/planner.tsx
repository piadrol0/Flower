"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { events, estimate, tablesFor, type EventId } from "@/data/events";
import { mobile } from "@/lib/checkout";
import { jalaliMonth, MONTHS, number } from "@/lib/fa";
import { instagram } from "@/lib/site";
import { useNow } from "@/lib/use-now";
import { Photo } from "../photo";
import { Field, phoneInput } from "../ui/field";

const FEW = 8;
const MANY = 400;
const inMillions = (n: number) => number(n / 1_000_000);

/** What we do, and the form it fills in. */
export function Planner() {
  const form = useRef<HTMLElement>(null);
  const [kindId, setKind] = useState<EventId>("wedding");

  const choose = (id: EventId) => {
    setKind(id);
    form.current?.scrollIntoView();
    form.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <section aria-labelledby="kinds" className="shell">
        <div className="section-head">
          <h2 id="kinds">برای جمع‌های کوچک و مراسم بزرگ</h2>
        </div>
        <ul className="kinds">
          {events.map((e) => (
            <li key={e.id} className="flex flex-col">
              <Photo name={e.picture} sizes="(min-width: 1304px) 236px, (min-width: 600px) 30vw, 60vw" className="aspect-[0.9]" />
              <h3 className="mt-3">{e.name}</h3>
              <p className="small text-soft">{e.parts}</p>
              <p className="small mt-auto pt-1">{`از ${inMillions(e.base)} میلیون تومان`}</p>
              <button type="button" onClick={() => choose(e.id)} aria-label={`برآورد هزینه، ${e.name}`} className="more min-h-10 self-start">
                برآورد هزینه
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section ref={form} id="plan" tabIndex={-1} aria-labelledby="plan-title" className="band mt-(--gap) outline-none">
        <div className="shell py-16 max-md:py-11">
          <Form kind={events.find((e) => e.id === kindId)!} onKind={setKind} />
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
    <div className="half items-start!">
      <div>
        <h2 id="plan-title">برآورد اولیه‌ی هزینه</h2>
        <p className="mt-2 max-w-[46ch] text-soft">{weekly ? "هزینه‌ی هر هفته، همراه گلدان و تعویض گل‌ها." : "قیمت نهایی به فصل، نوع گل و فضای مراسم بستگی دارد و بعد از گفت‌وگو مشخص می‌شود."}</p>
        <div className="mt-6 border-t border-edge pt-4" aria-live="polite">
          <p className="text-section font-semibold text-wine">{`${inMillions(cost.from)} تا ${inMillions(cost.to)} میلیون تومان`}</p>
          <p className="small text-soft">{weekly ? `${kind.name}، گل تازه برای ${number(tablesFor(guests))} میز` : `${kind.name}، ${number(guests)} مهمان و حدود ${number(tablesFor(guests))} میز`}</p>
        </div>
        <Photo key={kind.id} name={kind.picture} alt="" sizes="(min-width: 1304px) 580px, 46vw" className="fresh mt-7 aspect-[1.5] max-md:hidden" />
      </div>

      {done ? (
        <div ref={result} tabIndex={-1} className="fresh self-center outline-none">
          <h3>{`${name.trim()} عزیز، خلاصه‌ی مراسم آماده است`}</h3>
          <p className="mt-2 max-w-[52ch]">{`${kind.name}${month === null ? "" : ` در ${MONTHS[month]}`}، برای ${number(guests)} نفر.`}</p>
          <p className="mt-2 max-w-[52ch] text-soft">این فرم نمونه است و چیزی فرستاده نشد. برای هماهنگی واقعی، همین اطلاعات را در اینستاگرام لوتو بفرستید.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={instagram.href} target="_blank" rel="noopener" className="btn">
              اینستاگرام لوتو
            </a>
            <button type="button" className="btn btn-line" onClick={() => setDone(false)}>
              ویرایش
            </button>
          </div>
        </div>
      ) : (
        <form noValidate onSubmit={submit} className="stack gap-6!">
          <fieldset>
            <legend className="legend">نوع مراسم</legend>
            <div className="chips">
              {events.map((e) => (
                <label key={e.id} className="chip cursor-pointer">
                  <input type="radio" name="kind" checked={e.id === kind.id} onChange={() => onKind(e.id)} className="sr-only" />
                  {e.name}
                </label>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="guests" className="legend mb-0!">
              {weekly ? "تعداد صندلی" : "تعداد مهمان"}
              <output htmlFor="guests" className="text-item font-semibold">
                {number(guests)}
              </output>
            </label>
            <input
              id="guests"
              type="range"
              min={FEW}
              max={MANY}
              step={FEW}
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              aria-valuetext={`${number(guests)} نفر`}
              className="range"
              style={{ "--at": `${((guests - FEW) / (MANY - FEW)) * 100}%` } as CSSProperties}
            />
          </div>
          <fieldset>
            <legend className="legend">{weekly ? "شروع از" : "ماه برگزاری"}</legend>
            <div className="chips">
              {MONTHS.map((_, i) => (i + first) % 12).map((i) => (
                <label key={i} className="chip cursor-pointer">
                  <input type="radio" name="month" checked={month === i} onChange={() => setMonth(i)} className="sr-only" />
                  {MONTHS[i]}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="two">
            <Field id="event-name" label="نام شما" problem={problems.name}>
              {(a) => <input {...a} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />}
            </Field>
            <Field id="event-phone" label="موبایل شما" problem={problems.phone}>
              {(a) => <input {...a} {...phoneInput} value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />}
            </Field>
          </div>
          <div>
            <button type="submit" className="btn">
              آماده کردن خلاصه
            </button>
            <p className="small mt-3 text-soft">این فرم نمونه است و اطلاعات شما جایی فرستاده نمی‌شود.</p>
          </div>
        </form>
      )}
    </div>
  );
}
