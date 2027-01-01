"use client";

import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { STEMS, type StemId } from "@/data/stems";
import { number } from "@/lib/fa";
import type { PictureName } from "@/lib/images";
import { Photo } from "../photo";

/* On a wide screen they come four at a time, and the panel covers the lower half of the first two of each four.
   The red rose sits low in its photo, so it keeps a place beside the panel. */
const shown: readonly { id: StemId; picture: PictureName }[] = [
  { id: "poppy", picture: "tall/poppy" },
  { id: "tulip", picture: "tall/tulip" },
  { id: "peony", picture: "tall/peony" },
  { id: "rose", picture: "tall/rose" },
  { id: "ranunculus", picture: "tall/ranunculus" },
  { id: "eucalyptus", picture: "tall/eucalyptus" },
  { id: "whiterose", picture: "tall/whiterose" },
  { id: "calla", picture: "tall/calla" },
];

/** The places where the row comes to rest, as distances from its beginning. Which cards those are is decided in the styles. */
function stops(row: HTMLElement) {
  const cards = [...row.children] as HTMLElement[];
  const start = cards[0].getBoundingClientRect().right;
  const most = row.scrollWidth - row.clientWidth;
  return [...new Set(cards.filter((c) => getComputedStyle(c).scrollSnapAlign !== "none").map((c) => Math.round(Math.min(start - c.getBoundingClientRect().right, most))))];
}

/** Single stems to begin a bouquet with. */
export function StemRow() {
  const row = useRef<HTMLUListElement>(null);
  const [{ at, last }, setPlace] = useState({ at: 0, last: 1 });

  const read = (el: HTMLElement) => {
    const all = stops(el);
    const now = Math.abs(el.scrollLeft);
    const nearest = all.reduce((best, x, i) => (Math.abs(x - now) < Math.abs(all[best] - now) ? i : best), 0);
    setPlace((was) => (was.at === nearest && was.last === all.length - 1 ? was : { at: nearest, last: all.length - 1 }));
  };
  useEffect(() => {
    const el = row.current!;
    const watch = new ResizeObserver(() => read(el));
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  const go = (to: number) => row.current?.scrollTo({ left: -stops(row.current)[to], behavior: "smooth" });

  return (
    <section aria-labelledby="stems" className="shell py-12 lg:py-20">
      <div className="mb-5 flex items-center gap-5 lg:mb-7">
        <div className="flex gap-2.5">
          <button type="button" className="round" disabled={at === 0} onClick={() => go(at - 1)} aria-label="گل‌های قبلی">
            <ChevronRight aria-hidden />
          </button>
          <button type="button" className="round" disabled={at === last} onClick={() => go(at + 1)} aria-label="گل‌های بعدی">
            <ChevronLeft aria-hidden />
          </button>
        </div>
        <p className="flex items-center gap-3 text-soft" aria-hidden>
          {number(at + 1)}
          <span className="h-px w-10 bg-edge" />
          {number(last + 1)}
        </p>
      </div>
      <div className="relative">
        <ul ref={row} className="stems" onScroll={(e) => read(e.currentTarget)}>
          {shown.map((s) => (
            <li key={s.id}>
              <Link href={`/builder?stem=${s.id}`} className="stem">
                <Photo name={s.picture} alt="" sizes="(min-width: 75rem) 18rem, (min-width: 64rem) 23vw, (min-width: 48rem) 32vw, 58vw" />
                <span className="stem-name">{STEMS[s.id].name}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="frost stems-panel">
          <h2 id="stems" className="t-2">
            دسته‌گلی به
            <br />
            سبک خودتان
          </h2>
          <p className="lede mt-2 mb-6">گل‌ها را خودتان انتخاب کنید. چیدن و بستنش با ما.</p>
          <Link href="/builder" className="btn">
            ساخت دسته‌گل
            <ArrowLeft aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
