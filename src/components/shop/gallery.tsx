"use client";

import { ChevronLeft } from "lucide-react";
import { useRef, useState, ViewTransition } from "react";
import { photos } from "@/data/products";
import { Photo } from "../photo";
import { nearest, Viewer } from "./viewer";

const which = ["اول", "دوم", "سوم"];

/** The photos lie in one row that is leafed through. Below it, all three at once. */
export function Gallery({ slug, name }: { slug: string; name: string }) {
  const all = photos(slug);
  const row = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const [large, setLarge] = useState<number | null>(null);
  const go = (i: number) => {
    const el = row.current;
    el?.scrollTo({ left: -i * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div className="gallery">
      <div className="relative">
        <div ref={row} className="gallery-row" role="group" aria-label={`عکس‌های «${name}»`} onScroll={(e) => setAt(nearest(e.currentTarget))}>
          {all.map((n, i) => {
            const button = (
              <button type="button" tabIndex={i === at ? 0 : -1} onClick={() => setLarge(i)} aria-label={`بزرگ دیدن عکس ${which[i]}`}>
                <Photo name={n} sizes="(min-width: 75rem) 42rem, (min-width: 64rem) 50vw, 94vw" first={i === 0} />
              </button>
            );
            if (i) return <div key={n}>{button}</div>;
            return (
              <ViewTransition key={n} name={`photo-${slug}`} share="photo-share" default="none">
                <div>{button}</div>
              </ViewTransition>
            );
          })}
        </div>
        <button type="button" className="round round-photo gallery-next" onClick={() => go((at + 1) % all.length)} aria-label="عکس بعدی">
          <ChevronLeft aria-hidden />
        </button>
      </div>
      <div className="thumbs">
        {all.map((n, i) => (
          <button key={n} type="button" aria-current={i === at} aria-label={`عکس ${which[i]}`} onClick={() => go(i)}>
            <Photo name={n} alt="" eager sizes="(min-width: 64rem) 14rem, 30vw" />
          </button>
        ))}
      </div>
      <Viewer title={`عکس‌های «${name}»`} photos={all.map((n) => ({ name: n }))} start={large} onClose={() => setLarge(null)} />
    </div>
  );
}
