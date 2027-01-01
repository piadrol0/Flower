"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { OCCASIONS, type Occasion } from "@/data/occasions";
import { number } from "@/lib/fa";
import type { PictureName } from "@/lib/images";
import { CHOICES, filtered, labelOf, NARROWS, NO_FILTER, readFilter, writeFilter, type Filter } from "@/lib/shop-filter";
import { Photo } from "../photo";
import { ProductCard } from "../product-card";
import { Crumbs } from "../ui/crumbs";
import { Icon } from "../ui/icon";
import { Sheet } from "../ui/sheet";

const FIRST = 12;
const SCENES: Record<Occasion, PictureName> = {
  love: "way/love",
  birthday: "way/birthday",
  thanks: "way/thanks",
  congrats: "way/congrats",
  family: "home/still",
  home: "home/peonies",
  care: "way/birthday",
  sympathy: "way/congrats",
};

const go = (next: Filter) => window.history.replaceState(null, "", window.location.pathname + writeFilter(next));
type Set = (change: Partial<Filter>) => void;

export function ShopBrowser() {
  return <Shop filter={readFilter(useSearchParams())} />;
}

/** The address the whole list was opened for. Coming back from a product finds it open. */
let opened: string | null = null;

/** Also the page before the address is known: every product, and nothing chosen. */
export function Shop({ filter }: { filter: Filter }) {
  const address = writeFilter(filter);
  const [all, setAll] = useState<string | null>(opened);
  const [panel, setPanel] = useState<"filters" | "sort" | null>(null);
  const found = filtered(filter);
  const shown = all === address ? found : found.slice(0, FIRST);
  const chosen = NARROWS.filter((k) => filter[k] !== "any");
  const occasion = filter.for === "any" ? null : OCCASIONS[filter.for];
  const set: Set = (change) => go({ ...filter, ...change });
  const clear = () => go({ ...NO_FILTER, sort: filter.sort });
  const close = () => setPanel(null);

  return (
    <div className="shell pb-(--gap)">
      <Crumbs path={occasion || filter.q ? [{ href: "/shop", label: "محصولات" }] : undefined} here={occasion?.label ?? (filter.q ? "جست‌وجو" : "محصولات")} />
      <div className="page-head">
        <div>
          <h1>{filter.q ? `نتیجه‌ی «${filter.q}»` : occasion ? `گل برای ${occasion.label}` : "محصولات"}</h1>
          <p>{occasion ? occasion.line : filter.q ? "در نام، گل‌ها و رنگ‌ها گشتیم." : "دسته‌گل‌ها و گلدان‌های آماده‌ی لوتو؛ هر کدام در سه اندازه."}</p>
        </div>
        {filter.for !== "any" && <Photo name={SCENES[filter.for]} alt="" eager sizes="360px" className="shop-photo" />}
      </div>

      <div className="shop-tools">
        <button type="button" onClick={() => setPanel("filters")}>
          <Icon name="filter" />
          فیلترها{chosen.length > 0 && ` (${number(chosen.length)})`}
        </button>
        <button type="button" onClick={() => setPanel("sort")}>
          <Icon name="sort" />
          {labelOf("sort", filter.sort)}
        </button>
      </div>

      <div className="shop">
        <form aria-label="فیلترها" className="filters" onSubmit={(e) => e.preventDefault()}>
          <Filters filter={filter} set={set} name="side" />
        </form>

        <div>
          <div className="shop-bar">
            <div className="chips">
              <p role="status" className="small me-1 text-soft">
                {found.length ? `${number(found.length)} محصول` : "محصولی پیدا نشد"}
              </p>
              {filter.q && (
                <button type="button" className="chip" onClick={() => set({ q: "" })} aria-label={`حذف جست‌وجوی ${filter.q}`}>
                  {`«${filter.q}»`}
                  <Icon name="close" />
                </button>
              )}
              {chosen.map((k) => (
                <button key={k} type="button" className="chip" onClick={() => set({ [k]: "any" })} aria-label={`حذف فیلتر ${labelOf(k, filter[k])}`}>
                  {labelOf(k, filter[k])}
                  <Icon name="close" />
                </button>
              ))}
              {chosen.length > 1 && (
                <button type="button" className="small underlined min-h-10 px-1" onClick={clear}>
                  حذف همه
                </button>
              )}
            </div>
            <div role="group" aria-label="مرتب‌سازی" className="sort">
              {CHOICES.sort.map((s) => (
                <button key={s.id} type="button" aria-pressed={filter.sort === s.id} onClick={() => set({ sort: s.id })}>
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {found.length ? (
            <ul className="shelf shelf-three">
              {shown.map((p, i) => (
                <li key={p.slug}>
                  <ProductCard product={p} eager={i < 3} heading="h2" />
                </li>
              ))}
            </ul>
          ) : (
            <div className="py-12 text-center">
              <h2 className="text-item">{filter.q ? `چیزی برای «${filter.q}» پیدا نکردیم` : "با این فیلترها محصولی نداریم"}</h2>
              <p className="mt-1 mb-5 text-soft">{filter.q ? "نام یک گل یا رنگ دیگر را امتحان کنید، یا همه‌ی محصولات را ببینید." : "یکی از فیلترها را بردارید یا دسته‌گل دلخواهتان را بسازید."}</p>
              <div className="flex flex-wrap justify-center gap-3">
                <button type="button" className="btn" onClick={clear}>
                  همه‌ی محصولات
                </button>
                <Link href="/builder" className="btn btn-line">
                  ساخت دسته‌گل
                </Link>
              </div>
            </div>
          )}

          {shown.length < found.length && (
            <p className="mt-10 text-center">
              <button
                type="button"
                className="btn btn-line"
                onClick={() => {
                  opened = address;
                  setAll(address);
                }}
              >
                {`نمایش ${number(found.length - shown.length)} محصول دیگر`}
              </button>
            </p>
          )}
        </div>
      </div>

      <Sheet
        open={panel === "filters"}
        onClose={close}
        side="bottom"
        title="فیلترها"
        foot={
          <div className="flex gap-3">
            <button type="button" className="btn grow" onClick={close}>
              {found.length ? `دیدن ${number(found.length)} محصول` : "محصولی پیدا نشد"}
            </button>
            {chosen.length > 0 && (
              <button type="button" className="btn btn-line" onClick={clear}>
                حذف همه
              </button>
            )}
          </div>
        }
      >
        <form aria-label="فیلترها" className="filters py-5" onSubmit={(e) => e.preventDefault()}>
          <Filters filter={filter} set={set} name="panel" />
        </form>
      </Sheet>

      <Sheet open={panel === "sort"} onClose={close} side="bottom" title="مرتب‌سازی">
        <div className="pt-2 pb-6">
          {CHOICES.sort.map((s) => (
            <button
              key={s.id}
              type="button"
              className="pick min-h-12"
              data-on={filter.sort === s.id ? "" : undefined}
              aria-pressed={filter.sort === s.id}
              onClick={() => {
                set({ sort: s.id });
                close();
              }}
            >
              <span aria-hidden className="dot" />
              {s.label}
            </button>
          ))}
        </div>
      </Sheet>
    </div>
  );
}

const TITLES = { for: "مناسبت", color: "رنگ", price: "قیمت", kind: "نوع" } as const;

/** Beside the list on a computer and in a panel on a phone, so the names differ. Each choice says how many it would leave. */
function Filters({ filter, set, name }: { filter: Filter; set: Set; name: string }) {
  return NARROWS.map((key) => (
    <fieldset key={key}>
      <legend>{TITLES[key]}</legend>
      <div>
        {CHOICES[key].map((c) => {
          const on = filter[key] === c.id;
          const left = filtered({ ...filter, [key]: c.id }).length;
          return (
            <label key={c.id} className="pick" data-on={on ? "" : undefined}>
              <input type="radio" name={`${name}-${key}`} checked={on} disabled={!left && !on} onChange={() => set({ [key]: c.id })} className="sr-only" />
              <span aria-hidden className={c.dot ? "swatch" : "dot"} style={c.dot ? { background: c.dot } : undefined} />
              {c.label}
              {c.id !== "any" && <small aria-label={`${number(left)} محصول`}>{number(left)}</small>}
            </label>
          );
        })}
      </div>
    </fieldset>
  ));
}
