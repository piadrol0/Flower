"use client";

import { Minus, Plus, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { bouquetPrice, MAX_STEMS, MIN_STEMS, STEMS, stemIds, stemPhoto, WRAPS, wrapIds, type StemId, type WrapId } from "@/data/stems";
import { cart, useCart, type Bouquet } from "@/lib/cart";
import { list, number } from "@/lib/fa";
import { useCartPanel } from "../cart-panel";
import { CardWriter } from "../card-writer";
import { Photo } from "../photo";
import { Shapes } from "../shapes";
import { DayPicker } from "../shop/day-picker";
import { Fold } from "../ui/fold";
import { RollingPrice } from "../ui/price";
import { Board } from "./board";

type Count = Partial<Record<StemId, number>>;

const STARTS: readonly { label: string; wrap: WrapId; stems: Count }[] = [
  { label: "آرام و گلبهی", wrap: "ivory", stems: { dustyrose: 5, gardenrose: 3, ranunculus: 4, eucalyptus: 4 } },
  { label: "قرمز کلاسیک", wrap: "wine", stems: { rose: 11, eucalyptus: 4 } },
  { label: "سفید ساده", wrap: "kraft", stems: { whiterose: 5, calla: 3, hydrangea: 1, eucalyptus: 3 } },
  { label: "بهاری", wrap: "rose", stems: { tulip: 7, anemone: 4, poppy: 3, peony: 2 } },
];

export function Builder({ first }: { first?: StemId }) {
  const { open } = useCartPanel();
  const { note } = useCart();
  const [count, setCount] = useState<Count>(() => (first ? { [first]: 5, eucalyptus: 3 } : STARTS[0].stems));
  const [wrap, setWrap] = useState<WrapId>("ivory");

  const chosen = stemIds.flatMap((id) => (count[id] ? [[id, count[id]] as const] : []));
  const size = chosen.reduce((n, [, k]) => n + k, 0);
  const bouquet: Bouquet = { stems: count, wrap };
  const short = MIN_STEMS - size;
  const full = size >= MAX_STEMS;

  const change = (id: StemId, by: 1 | -1) =>
    setCount((now) => {
      const n = (now[id] ?? 0) + by;
      if (n < 1) return Object.fromEntries(Object.entries(now).filter(([k]) => k !== id));
      return { ...now, [id]: n };
    });

  return (
    <div className="product overflow-visible!">
      <Shapes box="0 0 1440 1000" paths={["M-40 120C160 40 420 60 640 170C820 262 800 560 690 700C560 860 220 900 -40 800Z"]} hold="xMinYMin" />
      <div className="shell grid grid-cols-[minmax(0,1fr)] gap-x-18 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)]">
        <div className="lg:order-2 lg:pt-3">
          <h1 className="t-1">ساخت دسته‌گل</h1>
          <p className="lede mt-3 max-w-[46ch]">شاخه‌ها را انتخاب کنید و رنگ کاغذ را کنارشان ببینید. همین ترکیب را برایتان می‌بندیم.</p>
        </div>

        <div className="board-column">
          <div className="board" style={{ backgroundColor: WRAPS[wrap].swatch }}>
            <Board stems={chosen} label={chosen.length ? `${list(chosen.map(([id, n]) => `${number(n)} شاخه ${STEMS[id].name}`))}، با کاغذ ${WRAPS[wrap].label}` : "هنوز شاخه‌ای انتخاب نکرده‌اید."} />
          </div>
        </div>

        <div className="mt-8 lg:order-3 lg:col-start-2">
          <section aria-labelledby="starts">
            <h2 id="starts" className="font-medium text-wine">
              برای شروع
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {STARTS.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  className="chip"
                  onClick={() => {
                    setCount(s.stems);
                    setWrap(s.wrap);
                  }}
                >
                  {s.label}
                </button>
              ))}
              {size > 0 && (
                <button type="button" className="link px-2" onClick={() => setCount({})}>
                  پاک کردن همه
                </button>
              )}
            </div>
          </section>

          <section aria-labelledby="stems" className="mt-9">
            <h2 id="stems" className="flex items-baseline justify-between gap-4 font-medium text-wine">
              شاخه‌ها
              <span className="font-normal text-soft" aria-live="polite">
                {full ? `${number(size)} شاخه، ظرفیت کامل شد` : `${number(size)} شاخه`}
              </span>
            </h2>
            <ul className="mt-3 grid gap-2.5 sm:max-lg:grid-cols-2">
              {stemIds.map((id) => {
                const n = count[id] ?? 0;
                const s = STEMS[id];
                return (
                  <li key={id} className="stem-row" data-on={n ? "" : undefined}>
                    <Photo name={stemPhoto(id)} alt="" sizes="64px" className="size-17 shrink-0 rounded-thumb" />
                    <div className="min-w-0 grow">
                      <p className="leading-relaxed font-medium text-wine">{s.name}</p>
                      <p className="text-[0.95rem] text-soft">{number(s.price)} تومان</p>
                    </div>
                    <div role="group" aria-label={`تعداد ${s.name}`} className="stepper">
                      <button type="button" onClick={() => change(id, -1)} disabled={n === 0} className="icon-btn disabled:opacity-25" aria-label={`یک شاخه ${s.name} کمتر`}>
                        <Minus className="size-4" aria-hidden />
                      </button>
                      <span className={`min-w-6 text-center ${n ? "font-medium text-wine" : "text-soft"}`}>{number(n)}</span>
                      <button type="button" onClick={() => change(id, 1)} disabled={full} className="icon-btn disabled:opacity-25" aria-label={`یک شاخه ${s.name} بیشتر`}>
                        <Plus className="size-4" aria-hidden />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <fieldset className="mt-9">
            <legend className="font-medium text-wine">رنگ کاغذ</legend>
            <div className="options mt-3">
              {wrapIds.map((id) => (
                <label key={id} className="option gap-1.5">
                  <input type="radio" name="wrap" checked={wrap === id} onChange={() => setWrap(id)} className="sr-only" />
                  <span aria-hidden className="size-6 rounded-full ring-1 ring-ink/20 ring-inset" style={{ background: WRAPS[id].swatch }} />
                  {WRAPS[id].label}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-9">
            <DayPicker />
          </div>
          <div className="folds mt-7">
            <Fold title="متن کارت" now={note || "چند کلمه همراه گل بنویسید"}>
              <CardWriter occasion="love" />
            </Fold>
          </div>
        </div>

        <div className="buy-bar builder-bar lg:order-4 lg:col-start-2">
          <div>
            <RollingPrice value={size ? bouquetPrice(bouquet) : 0} className="text-[1.25rem] font-medium text-wine lg:text-[1.6rem]" />
            <p className="text-sm leading-relaxed text-soft max-xs:text-xs">{short > 0 ? `حداقل ${number(MIN_STEMS)} شاخه انتخاب کنید` : "با کاغذ و هزینه‌ی بستن"}</p>
          </div>
          <button
            type="button"
            disabled={short > 0}
            className="btn whitespace-nowrap"
            onClick={() => {
              cart.addOwn(bouquet);
              open();
            }}
          >
            افزودن به سبد
            <ShoppingBag aria-hidden className="max-sm:hidden" />
          </button>
        </div>
      </div>
    </div>
  );
}
