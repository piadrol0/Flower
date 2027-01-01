"use client";

import { useRef, useState } from "react";
import { photos } from "@/data/products";
import { Photo } from "../photo";
import { nearest, Viewer } from "./viewer";

const which = ["اول", "دوم", "سوم"];

/** All the photos of a product. On a phone they lie in one row that is leafed through. Pressing one shows it whole. */
export function Gallery({ slug, name }: { slug: string; name: string }) {
  const all = photos(slug);
  const row = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const [large, setLarge] = useState<number | null>(null);
  const turn = (i: number) => row.current?.scrollTo({ left: -i * row.current.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });

  return (
    <div className="min-w-0">
      <div ref={row} className="gallery" role="group" aria-label={`عکس‌های «${name}»`} onScroll={(e) => setAt(nearest(e.currentTarget))}>
        {all.map((n, i) => (
          <button key={n} type="button" onClick={() => setLarge(i)} aria-label={`بزرگ دیدن عکس ${which[i]}`}>
            <Photo name={n} sizes={i ? "(min-width: 1344px) 340px, (min-width: 600px) 27vw, 100vw" : "(min-width: 1344px) 700px, (min-width: 1000px) 54vw, (min-width: 600px) 48vw, 100vw"} first={i === 0} />
          </button>
        ))}
      </div>
      {all.length > 1 && (
        <div className="dots">
          {all.map((n, i) => (
            <button key={n} type="button" aria-current={i === at} aria-label={`عکس ${which[i]}`} onClick={() => turn(i)} />
          ))}
        </div>
      )}
      <Viewer title={`عکس‌های «${name}»`} photos={all.map((n) => ({ name: n }))} start={large} onClose={() => setLarge(null)} />
    </div>
  );
}
