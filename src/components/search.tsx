"use client";

import { Search as Glass } from "lucide-react";
import Link from "next/link";
import { useDeferredValue, useId, useState } from "react";
import { photos, products } from "@/data/products";
import { money, number } from "@/lib/fa";
import { search } from "@/lib/search";
import { Photo } from "./photo";
import { SeenRow } from "./shop/seen-row";
import { Sheet } from "./ui/sheet";

const ideas = ["رز", "صدتومانی", "لاله", "سفید", "تولد", "سبد"];

export function SearchButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="icon-btn" aria-label="جست‌وجو">
        <Glass className="size-5.5" strokeWidth={1.5} aria-hidden />
      </button>
      <Sheet open={open} onClose={() => setOpen(false)} side="end" title="جست‌وجو">
        {open && <Results onLeave={() => setOpen(false)} />}
      </Sheet>
    </>
  );
}

function Results({ onLeave }: { onLeave: () => void }) {
  const id = useId();
  const [query, setQuery] = useState("");
  const asked = useDeferredValue(query.trim());
  const found = asked ? search(asked) : products.slice(0, 6);

  return (
    <>
      <div className="px-6 pb-4">
        <label htmlFor={id} className="sr-only">
          نام گل، رنگ یا مناسبت
        </label>
        <div className="relative">
          <Glass aria-hidden className="pointer-events-none absolute start-4.5 top-1/2 size-5 -translate-y-1/2 text-soft" strokeWidth={1.6} />
          <input id={id} type="search" autoFocus autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="نام گل، رنگ یا مناسبت" className="field rounded-full! ps-12 text-lg" />
        </div>
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="جست‌وجوهای پیشنهادی">
          {ideas.map((w) => (
            <li key={w}>
              <button type="button" className="chip min-h-11 px-4" aria-pressed={query === w} onClick={() => setQuery(query === w ? "" : w)}>
                {w}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="min-h-0 grow overflow-y-auto overscroll-contain px-4 pb-4">
        {!asked && (
          <div className="px-2 [--gutter:0.5rem]">
            <SeenRow onLeave={onLeave} small />
          </div>
        )}
        <p className="px-2 pt-2 pb-2 text-sm text-soft" aria-live="polite">
          {!asked ? "پیشنهاد ما" : found.length ? `${number(found.length)} دسته‌گل` : "نتیجه‌ای پیدا نشد. نام گل، رنگ یا مناسبت دیگری را امتحان کنید."}
        </p>
        <ul>
          {found.map((p) => (
            <li key={p.slug}>
              <Link href={`/shop/${p.slug}`} onClick={onLeave} className="group flex items-center gap-4 rounded-card p-2 transition-colors duration-300 hover:bg-blush/45">
                <Photo name={photos(p.slug)[0]} alt="" sizes="80px" className="h-24 w-20 shrink-0 rounded-thumb" />
                <span className="min-w-0">
                  <span className="block text-lg leading-relaxed font-medium text-wine transition-colors group-hover:text-berry">{p.name}</span>
                  <span className="line-clamp-1 text-sm text-soft">{p.kindOf}</span>
                  <span className="text-sm">{money(p.prices.m)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
