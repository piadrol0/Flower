"use client";

import { ArrowLeft, ArrowUpDown } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { addTransitionType, startTransition, ViewTransition, type ReactNode } from "react";
import type { Product } from "@/data/products";
import { number } from "@/lib/fa";
import { CHOICES, filtered, NO_FILTER, readFilter, writeFilter, type Filter } from "@/lib/shop-filter";
import { setDay, useDelivery } from "@/lib/use-delivery";
import { Cut } from "../cut";
import { PageHead } from "../page-head";
import { ProductCard } from "../product-card";
import { WordSelect } from "../ui/select";
import { SeenRow } from "./seen-row";

/** The bouquets that stay glide to their new places. */
const set = (next: Filter) =>
  startTransition(() => {
    addTransitionType("filter");
    window.history.replaceState(null, "", window.location.pathname + writeFilter(next));
  });

export function ShopBrowser() {
  const filter = readFilter(useSearchParams());
  const found = filtered(filter);
  const clean = writeFilter({ ...filter, sort: "any" }) === "";
  const when = useDelivery();

  const blank = <K extends "for" | "color" | "price">(key: K, label: string) => <WordSelect<string> label={label} value={filter[key]} options={CHOICES[key]} onChange={(id) => set({ ...filter, [key]: id })} />;

  return (
    <Frame
      sentence={
        <>
          گلی می‌خواهم برای {blank("for", "مناسبت")} به {blank("color", "رنگ")} با {blank("price", "قیمت")}
          {when && (
            <>
              {" "}
              که <WordSelect<string> label="روز تحویل" value={when.day.id} options={when.days.map((d) => ({ id: d.id, label: `${d.name}، ${d.date}`, said: d.name }))} onChange={setDay} /> برسد
            </>
          )}
          .
        </>
      }
      bar={
        <>
          <fieldset className="flex gap-2.5">
            <legend className="sr-only">نوع</legend>
            {CHOICES.kind.map((k) => (
              <label key={k.id} className="chip cursor-pointer">
                <input type="radio" name="kind" className="sr-only" checked={filter.kind === k.id} onChange={() => set({ ...filter, kind: k.id })} />
                {k.label}
              </label>
            ))}
          </fieldset>
          {!clean && (
            <button type="button" className="link fresh px-2" onClick={() => set({ ...NO_FILTER, sort: filter.sort })}>
              حذف فیلترها
            </button>
          )}
          <p className="text-soft lg:ms-auto lg:px-2" aria-live="polite">
            {found.length ? `${number(found.length)} مدل` : "نتیجه‌ای نیست"}
          </p>
          <label className="chip sort">
            <span className="sr-only">ترتیب</span>
            <ArrowUpDown aria-hidden />
            <select value={filter.sort} onChange={(e) => set({ ...filter, sort: e.target.value as Filter["sort"] })}>
              {CHOICES.sort.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </>
      }
    >
      {found.length ? <Grid products={found} own={clean && filter.sort === "any" ? 4 : found.length} /> : <Nothing onClear={() => set({ ...NO_FILTER, for: filter.for })} keeps={filter.for !== "any"} />}
      <div className="mt-16 lg:mt-20">
        <SeenRow />
      </div>
    </Frame>
  );
}

/** The same page before the address is known: every bouquet, and the sentence with nothing filled in. */
export function ShopStill({ products }: { products: readonly Product[] }) {
  return (
    <Frame sentence="گلی می‌خواهم برای هر مناسبتی به هر رنگی با هر قیمتی." bar={<p className="flex min-h-11.5 items-center text-soft">{number(products.length)} مدل</p>}>
      <Grid products={products} own={4} />
    </Frame>
  );
}

function Frame({ sentence, bar, children }: { sentence: ReactNode; bar: ReactNode; children: ReactNode }) {
  return (
    <>
      <PageHead title="محصولات">
        <p className="mt-4 max-w-[34ch] text-[clamp(1.3rem,1.05rem+0.9vw,1.85rem)] leading-[2.15] font-light text-soft">{sentence}</p>
      </PageHead>
      <div className="shell pb-16 lg:pb-24">
        <div className="toolbar">{bar}</div>
        {children}
      </div>
    </>
  );
}

/** `own` is the place among the bouquets where the invitation to make one's own stands. */
function Grid({ products, own }: { products: readonly Product[]; own: number }) {
  const cards = products.map((p, i) => (
    <ViewTransition key={p.slug} default="none" enter={{ filter: "shelf-in", default: "none" }} exit={{ filter: "shelf-out", default: "none" }} update={{ filter: "shelf-move", default: "none" }}>
      <li>
        <ProductCard product={p} eager={i < 3} heading="h2" />
      </li>
    </ViewTransition>
  ));
  return (
    <ul className="shelf">
      {cards.slice(0, own)}
      <ViewTransition key="own" default="none" update={{ filter: "shelf-move", default: "none" }}>
        <li>
          <Own />
        </li>
      </ViewTransition>
      {cards.slice(own)}
    </ul>
  );
}

function Own() {
  return (
    <div className="own">
      <Cut name="cut/hero" sizes="19rem" className="own-flower" />
      <h2 className="text-[1.9rem]">ترکیب دیگری در ذهن دارید؟</h2>
      <p className="lede mt-1 mb-5 max-w-[26ch]">گل‌ها را خودتان انتخاب کنید. چیدن و بستنش با ما.</p>
      <Link href="/builder" className="btn">
        ساخت دسته‌گل
        <ArrowLeft aria-hidden />
      </Link>
    </div>
  );
}

function Nothing({ onClear, keeps }: { onClear: () => void; keeps: boolean }) {
  return (
    <div className="fresh room max-w-xl p-8 sm:p-12">
      <p className="t-3">با این مشخصات دسته‌گلی پیدا نشد</p>
      <p className="mt-2 text-soft">رنگ یا قیمت را تغییر دهید تا گزینه‌های بیشتری ببینید.</p>
      <button type="button" onClick={onClear} className="btn mt-6">
        {keeps ? "همه‌ی گل‌های این مناسبت" : "همه‌ی محصولات"}
      </button>
    </div>
  );
}
