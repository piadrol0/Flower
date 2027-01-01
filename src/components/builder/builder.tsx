"use client";

import { useRef, useState } from "react";
import { bouquetPrice, MAX_STEMS, MIN_STEMS, STARTS, startIds, stemCount, STEMS, stemIds, TYING, wrapIds, WRAPS, type StemId, type WrapId } from "@/data/stems";
import { cart, type Bouquet as Ingredients } from "@/lib/cart";
import { money, number } from "@/lib/fa";
import { Bouquet, StemHead } from "../bouquet";
import { CardWriter } from "../card-writer";
import { useCartPanel } from "../cart-panel";
import { Crumbs } from "../ui/crumbs";
import { Icon } from "../ui/icon";

type Count = Ingredients["stems"];
const STEPS = [
  { id: "stems", label: "گل‌ها" },
  { id: "paper", label: "کاغذ" },
  { id: "card", label: "کارت" },
] as const;
type Step = (typeof STEPS)[number]["id"];

const sameStems = (a: Count, b: Count) => stemIds.every((id) => (a[id] ?? 0) === (b[id] ?? 0));

export function Builder({ first }: { first?: StemId }) {
  const { open } = useCartPanel();
  const [stems, setStems] = useState<Count>(() => (first ? { [first]: 5, eucalyptus: 3 } : STARTS.soft.stems));
  const [wrap, setWrap] = useState<WrapId>("ivory");
  const [step, setStep] = useState<Step>("stems");
  const tabs = useRef<HTMLDivElement>(null);

  const bouquet: Ingredients = { stems, wrap };
  const size = stemCount(bouquet);
  const short = MIN_STEMS - size;
  const full = size >= MAX_STEMS;
  const says = short > 0 ? `${number(short)} شاخه‌ی دیگر اضافه کنید` : full ? "دسته‌گل پر شده است" : "آماده‌ی سفارش";
  const price = money(size ? bouquetPrice(bouquet) : 0);

  const change = (id: StemId, by: 1 | -1) =>
    setStems((now) => {
      const n = (now[id] ?? 0) + by;
      if (n < 1) return Object.fromEntries(Object.entries(now).filter(([k]) => k !== id));
      return { ...now, [id]: n };
    });

  const go = (to: number, focus = true) => {
    const next = STEPS[(to + STEPS.length) % STEPS.length];
    setStep(next.id);
    const tab = tabs.current?.children[STEPS.indexOf(next)] as HTMLElement | undefined;
    if (focus) tab?.focus();
  };
  const at = STEPS.findIndex((s) => s.id === step);

  const add = (
    <button
      type="button"
      disabled={short > 0}
      className="btn"
      onClick={() => {
        cart.addOwn(bouquet);
        open();
      }}
    >
      افزودن به سبد
    </button>
  );

  return (
    <>
      <div className="shell pb-(--gap)">
        <Crumbs here="ساخت دسته‌گل" />
        <div className="page-head items-center!">
          <h1>دسته‌گل خودتان را بسازید</h1>
          <div className="chips" role="group" aria-label="شروع با ترکیب آماده">
            <span aria-hidden className="small me-1 text-soft max-md:hidden">
              شروع با ترکیب آماده:
            </span>
            {startIds.map((id) => (
              <button
                key={id}
                type="button"
                className="chip"
                aria-pressed={sameStems(stems, STARTS[id].stems)}
                onClick={() => {
                  setStems(STARTS[id].stems);
                  setWrap(STARTS[id].wrap);
                }}
              >
                {STARTS[id].label}
              </button>
            ))}
            <button type="button" className="chip" aria-pressed={size === 0} onClick={() => setStems({})}>
              خالی
            </button>
          </div>
        </div>

        <div className="builder">
          <div className="stage">
            <div className="stage-head">
              <span>{`${number(size)} شاخه`}</span>
              <span role="status">{says}</span>
            </div>
            <Bouquet bouquet={bouquet} label eager />
            <div className="stage-foot">
              <div>
                <p className="text-item font-semibold text-wine">{price}</p>
                <p className="small text-soft">با کاغذ، روبان و بستن دسته‌گل</p>
              </div>
              {add}
            </div>
          </div>

          <div className="min-w-0">
            <div
              ref={tabs}
              role="tablist"
              aria-label="مراحل ساخت"
              className="steps-tabs"
              onKeyDown={(e) => {
                // The row runs from right to left.
                const by = { ArrowLeft: 1, ArrowRight: -1 }[e.key];
                if (!by) return;
                e.preventDefault();
                go(at + by);
              }}
            >
              {STEPS.map((s, i) => (
                <button key={s.id} type="button" role="tab" id={`tab-${s.id}`} aria-controls={`panel-${s.id}`} aria-selected={s.id === step} tabIndex={s.id === step ? 0 : -1} onClick={() => setStep(s.id)}>
                  <span aria-hidden>{number(i + 1)}</span>
                  {s.label}
                </button>
              ))}
            </div>

            <div role="tabpanel" id={`panel-${step}`} aria-labelledby={`tab-${step}`}>
              {step === "stems" && (
                <ul className="stems">
                  {stemIds.map((id) => {
                    const n = stems[id] ?? 0;
                    const { name, price: each } = STEMS[id];
                    return (
                      <li key={id} className="stem" data-on={n ? "" : undefined}>
                        <StemHead id={id} />
                        <div className="min-w-0">
                          <h2>{name}</h2>
                          <p>{money(each)}</p>
                        </div>
                        <div role="group" aria-label={`تعداد ${name}`} className="stepper">
                          <button type="button" onClick={() => change(id, -1)} disabled={!n} aria-label={`یک شاخه ${name} کمتر`}>
                            <Icon name="minus" />
                          </button>
                          <output className={n ? undefined : "text-soft"}>{number(n)}</output>
                          <button type="button" onClick={() => change(id, 1)} disabled={full} aria-label={`یک شاخه ${name} بیشتر`}>
                            <Icon name="plus" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}

              {step === "paper" && (
                <fieldset className="pt-4">
                  <legend className="sr-only">رنگ کاغذ</legend>
                  <div className="papers">
                    {wrapIds.map((id) => (
                      <label key={id} className="opt">
                        <input type="radio" name="wrap" checked={wrap === id} onChange={() => setWrap(id)} className="sr-only" />
                        <span aria-hidden className="swatch" style={{ background: WRAPS[id].swatch }} />
                        <span>
                          {WRAPS[id].label}
                          <small>{money(WRAPS[id].price)}</small>
                        </span>
                      </label>
                    ))}
                  </div>
                  <p className="small mt-4 text-soft">{`روبان هم‌رنگ کاغذ است. بستن دسته‌گل ${money(TYING)} هزینه دارد.`}</p>
                </fieldset>
              )}

              {step === "card" && (
                <div className="pt-4">
                  <CardWriter occasion="love" />
                </div>
              )}

              {at < STEPS.length - 1 && (
                <button type="button" className="more mt-5 min-h-11" onClick={() => go(at + 1)}>
                  {`مرحله‌ی بعد: ${STEPS[at + 1].label}`}
                  <Icon name="forward" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="buy-bar">
        <div>
          <p className="small text-soft">{`${number(size)} شاخه، ${says}`}</p>
          <p className="font-semibold text-wine">{price}</p>
        </div>
        {add}
      </div>
    </>
  );
}
