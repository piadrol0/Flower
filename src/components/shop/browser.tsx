"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { OCCASIONS, occasionIds } from "@/data/occasions";
import { number } from "@/lib/fa";
import { CHOICES, countOf, filtered, headOf, NARROWS, nearby, NO_FILTER, readFilter, sizeFor, SORTS, writeFilter, type Filter, type Narrow } from "@/lib/shop-filter";
import { ProductCard } from "../product-card";
import { Crumbs } from "../ui/crumbs";
import { Icon } from "../ui/icon";
import { Menu } from "../ui/menu";
import { Sheet } from "../ui/sheet";

const go = (next: Filter) => window.history.replaceState(null, "", window.location.pathname + writeFilter(next));
type Set = (change: Partial<Filter>) => void;
type Sort = Filter["sort"];

/** Which cards are wide ones, so that the last row of three is never left open. */
function wideOnes(n: number): readonly number[] {
  const open = (3 - (n % 3)) % 3;
  if (n < 2 || !open) return [];
  if (open === 1) return [n === 2 ? 0 : 3];
  return n === 4 ? [0, 3] : n === 7 ? [3, 6] : [3, 8];
}
/** The same, where there are two in a row. */
const fullOne = (n: number) => (n > 1 && n % 2 ? (n >= 5 ? 4 : 0) : -1);

export function ShopBrowser() {
  return <Shop filter={readFilter(useSearchParams())} />;
}

/** Also the page before the address is known: every product, and nothing chosen. */
export function Shop({ filter }: { filter: Filter }) {
  const [panel, setPanel] = useState(false);
  const found = filtered(filter);
  const wide = wideOnes(found.length);
  const full = fullOne(found.length);
  const chosen = NARROWS.reduce((n, k) => n + filter[k].length, 0);
  const { title, line } = headOf(filter);
  const set: Set = (change) => go({ ...filter, ...change });
  const clear = () => set({ color: [], price: [], kind: [] });
  const count = found.length ? `${number(found.length)} محصول` : "محصولی پیدا نشد";

  return (
    <div className="shell">
      <Crumbs path={filter.for !== "any" || filter.q ? [{ href: "/shop", label: "محصولات" }] : undefined} here={filter.q ? "جست‌وجو" : filter.for === "any" ? "محصولات" : OCCASIONS[filter.for].label} />
      <div className="page-head pb-0!">
        <div>
          <h1>{title}</h1>
          <p>{line}</p>
        </div>
        {filter.q && (
          <button type="button" className="chip" onClick={() => set({ q: "" })}>
            حذف جست‌وجو
            <Icon name="close" />
          </button>
        )}
      </div>

      <ul aria-label="مناسبت" className="ways">
        {(["any", ...occasionIds] as const).map((o) => (
          <li key={o}>
            <button type="button" aria-pressed={filter.for === o} onClick={() => set({ for: o })}>
              {o === "any" ? "همه" : OCCASIONS[o].label}
            </button>
          </li>
        ))}
      </ul>

      <div className="shop-bar">
        <button type="button" className="pick for-phone" data-on={chosen ? "" : undefined} onClick={() => setPanel(true)}>
          <Icon name="filter" />
          {chosen ? `فیلترها، ${number(chosen)}` : "فیلترها"}
        </button>
        {NARROWS.map((key) => (
          <Menu key={key} look="pick" className="for-rest" chosen={filter[key].length > 0} label={labelOf(filter, key)}>
            <Options filter={filter} set={set} of={key} />
          </Menu>
        ))}
        {chosen > 0 && (
          <button type="button" className="for-rest quiet underlined px-2" onClick={clear}>
            حذف فیلترها
          </button>
        )}
        <p role="status" className="count-of">
          {count}
        </p>
        <Menu look="pick" className="sort" end label={SORTS[filter.sort]}>
          <ul aria-label="مرتب‌سازی">
            {(Object.keys(SORTS) as Sort[]).map((s) => (
              <li key={s}>
                <button type="button" className="option w-full justify-between" aria-pressed={filter.sort === s} onClick={() => set({ sort: s })}>
                  {SORTS[s]}
                  {filter.sort === s && <Icon name="check" />}
                </button>
              </li>
            ))}
          </ul>
        </Menu>
      </div>

      {found.length > 0 && (
        <ul className="cards">
          {found.map((p, i) => {
            const big = wide.includes(i) || full === i;
            return (
              <li key={p.slug} data-wide={wide.includes(i) ? (wide.indexOf(i) ? "back" : "") : undefined} data-full={full === i ? "" : undefined}>
                <ProductCard product={p} heading="h2" eager={i < 3} fits={sizeFor(p, filter.price)} tale={big} sizes={big ? "(min-width: 1344px) 411px, (min-width: 1000px) 31vw, (min-width: 600px) 48vw, 92vw" : undefined} />
              </li>
            );
          })}
        </ul>
      )}
      {!found.length && (
        <>
          <div className="pt-6 pb-12">
            <h2>{filter.q ? `چیزی برای «${filter.q}» پیدا نکردیم` : "با این فیلترها محصولی نداریم"}</h2>
            <p className="mt-2 mb-4">{filter.q ? "نام یک گل یا رنگ دیگر را امتحان کنید، یا از این‌ها شروع کنید." : "یکی از فیلترها را بردارید، یا از نزدیک‌ترین گزینه‌ها شروع کنید."}</p>
            <div className="flex flex-wrap gap-3">
              <button type="button" className="btn" onClick={() => (chosen ? clear() : go({ ...NO_FILTER, sort: filter.sort }))}>
                {chosen ? "حذف فیلترها" : "همه‌ی محصولات"}
              </button>
              <Link href="/builder" className="btn btn-line">
                ساخت دسته‌گل
              </Link>
            </div>
          </div>
          <ul className="cards">
            {nearby(filter).map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} heading="h3" />
              </li>
            ))}
          </ul>
        </>
      )}

      <Sheet
        open={panel}
        onClose={() => setPanel(false)}
        side="end"
        title="فیلترها"
        foot={
          <div className="flex gap-3">
            <button type="button" className="btn grow" onClick={() => setPanel(false)}>
              {found.length ? `دیدن ${count}` : count}
            </button>
            {chosen > 0 && (
              <button type="button" className="btn btn-line" onClick={clear}>
                حذف همه
              </button>
            )}
          </div>
        }
      >
        {NARROWS.map((key) => (
          <fieldset key={key} className="min-w-0 pt-4 pb-3 not-first:border-t not-first:border-line">
            <legend className="legend float-start mb-2!">{CHOICES[key].title}</legend>
            <div className="clear-both -mx-3">
              <Options filter={filter} set={set} of={key} />
            </div>
          </fieldset>
        ))}
      </Sheet>
    </div>
  );
}

/** What a list is called: its own name, the one thing chosen in it, or how many. */
function labelOf(filter: Filter, key: Narrow) {
  const { title, of } = CHOICES[key];
  const on = of.filter((c) => filter[key].includes(c.id as never));
  return on.length > 1 ? `${title}، ${number(on.length)} انتخاب` : (on[0]?.label ?? title);
}

/** Each one says how many products it would show. */
function Options({ filter, set, of: key }: { filter: Filter; set: Set; of: Narrow }) {
  const on: readonly string[] = filter[key];
  return CHOICES[key].of.map((c) => {
    const ticked = on.includes(c.id);
    const n = countOf(filter, key, c.id);
    return (
      <label key={c.id} className="option">
        <input type="checkbox" className="box" checked={ticked} disabled={!n && !ticked} onChange={() => set({ [key]: ticked ? on.filter((id) => id !== c.id) : [...on, c.id] })} />
        {c.dot && <span aria-hidden className="swatch" style={{ background: c.dot }} />}
        {c.label}
        <small aria-label={`${number(n)} محصول`}>{number(n)}</small>
      </label>
    );
  });
}
