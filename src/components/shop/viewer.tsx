"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { number } from "@/lib/fa";
import { image, type PictureName } from "@/lib/images";
import { Icon } from "../ui/icon";
import { CloseButton, Sheet } from "../ui/sheet";

export type Shown = { name: PictureName; /** Where the flowers in the photo can be found. */ href?: string; label?: string };

/** Which of the photos in a row is in the middle of it. The row runs from right to left, so its scroll position is below zero. */
export const nearest = (row: HTMLElement) => Math.round(Math.abs(row.scrollLeft) / (row.scrollWidth / row.children.length));

/** Whole photos, as large as the screen allows. Swipe, use the arrows, or the buttons. */
export function Viewer({ title, photos, start, onClose }: { title: string; photos: readonly Shown[]; start: number | null; onClose: () => void }) {
  return (
    <Sheet open={start !== null} onClose={onClose} side="full" title={title} bare>
      {start !== null && <Row photos={photos} start={start} onClose={onClose} />}
    </Sheet>
  );
}

function Row({ photos, start, onClose }: { photos: readonly Shown[]; start: number; onClose: () => void }) {
  const row = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(start);
  const now = photos[at];

  const go = (i: number) => row.current?.children[i]?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", inline: "center", block: "nearest" });
  useEffect(() => {
    row.current?.children[start]?.scrollIntoView({ behavior: "instant", inline: "center", block: "nearest" });
  }, [start]);

  return (
    <div
      className="flex h-full flex-col"
      onKeyDown={(e) => {
        const next = { ArrowLeft: at + 1, ArrowRight: at - 1 }[e.key];
        if (next === undefined) return;
        e.preventDefault();
        go(Math.max(0, Math.min(photos.length - 1, next)));
      }}
    >
      <div className="flex min-h-16 items-center justify-between gap-4 ps-6 pe-3">
        <p className="small text-soft">{`${number(at + 1)} از ${number(photos.length)}`}</p>
        <CloseButton onClick={onClose} />
      </div>
      <div ref={row} tabIndex={0} role="group" aria-label="عکس‌ها" onScroll={(e) => setAt(nearest(e.currentTarget))} className="flex min-h-0 grow snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] -outline-offset-4">
        {photos.map((p, i) => {
          const pic = image(p.name);
          return (
            <div key={p.name} className="relative h-full w-full shrink-0 snap-center">
              {/* Only the photo you're at and its neighbours are fetched. */}
              {Math.abs(i - at) < 2 && <Image src={pic.src} alt={pic.alt} fill sizes={`min(100vw, ${Math.round((pic.width / pic.height) * 84)}vh)`} loading="eager" className="object-contain px-4" />}
            </div>
          );
        })}
      </div>
      <div className="flex min-h-20 items-center justify-center gap-4 px-4">
        <button type="button" className="icon-btn disabled:opacity-30" disabled={at === 0} onClick={() => go(at - 1)} aria-label="عکس قبلی">
          <Icon name="previous" />
        </button>
        {now.href ? (
          <Link href={now.href} className="underlined max-w-[60vw] truncate">
            {now.label}
          </Link>
        ) : (
          <span className="small max-w-[60vw] truncate text-soft">{image(now.name).alt}</span>
        )}
        <button type="button" className="icon-btn disabled:opacity-30" disabled={at === photos.length - 1} onClick={() => go(at + 1)} aria-label="عکس بعدی">
          <Icon name="next" />
        </button>
      </div>
    </div>
  );
}
