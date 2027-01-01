"use client";

import { useRef, useState } from "react";
import { photos } from "@/data/products";
import { Photo } from "../photo";
import { nearest, Viewer } from "./viewer";

const which = ["اول", "دوم", "سوم"];

/** The photos lie in one row that is leafed through, with all three beside it. Pressing one shows it whole. */
export function Gallery({ slug, name }: { slug: string; name: string }) {
  const all = photos(slug);
  const row = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const [large, setLarge] = useState<number | null>(null);

  return (
    <div className="gallery">
      <div ref={row} className="gallery-row" role="group" aria-label={`عکس‌های «${name}»`} onScroll={(e) => setAt(nearest(e.currentTarget))}>
        {all.map((n, i) => (
          <button key={n} type="button" tabIndex={i === at ? 0 : -1} onClick={() => setLarge(i)} aria-label={`بزرگ دیدن عکس ${which[i]}`}>
            <Photo name={n} sizes="(min-width: 1304px) 540px, (min-width: 600px) 44vw, 100vw" first={i === 0} />
          </button>
        ))}
      </div>
      <div className="gallery-thumbs">
        {all.map((n, i) => (
          <button
            key={n}
            type="button"
            aria-current={i === at}
            aria-label={`عکس ${which[i]}`}
            onClick={() => row.current?.scrollTo({ left: -i * row.current.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}
          >
            <Photo name={n} alt="" sizes="84px" />
          </button>
        ))}
      </div>
      <Viewer title={`عکس‌های «${name}»`} photos={all.map((n) => ({ name: n }))} start={large} onClose={() => setLarge(null)} />
    </div>
  );
}
