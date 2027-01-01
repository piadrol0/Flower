"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { image, type PictureName } from "@/lib/images";
import { Sheet } from "../ui/sheet";

export type Shown = { name: PictureName; /** Where the flowers in the photo can be found. */ href?: string; label?: string };

/** Which of the photos in a row is in the middle of it. The row runs from right to left, so its scroll position is below zero. */
export const nearest = (row: HTMLElement) => Math.round(Math.abs(row.scrollLeft) / (row.scrollWidth / row.children.length));

/** Whole photos, as large as the screen allows. Swipe, use the arrows, or the buttons. */
export function Viewer({ title, photos, start, onClose }: { title: string; photos: readonly Shown[]; start: number | null; onClose: () => void }) {
  return (
    <Sheet open={start !== null} onClose={onClose} side="full" title={title} bare>
      {start !== null && <Row photos={photos} start={start} />}
    </Sheet>
  );
}

function Row({ photos, start }: { photos: readonly Shown[]; start: number }) {
  const row = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(start);
  const now = photos[at];

  const go = (i: number, behavior: ScrollBehavior = "smooth") => row.current?.children[i]?.scrollIntoView({ behavior, inline: "center", block: "nearest" });
  useEffect(() => {
    row.current?.children[start]?.scrollIntoView({ behavior: "instant", inline: "center", block: "nearest" });
  }, [start]);

  return (
    <div
      className="relative h-full"
      onKeyDown={(e) => {
        const next = { ArrowLeft: at + 1, ArrowRight: at - 1 }[e.key];
        if (next === undefined) return;
        e.preventDefault();
        go(Math.max(0, Math.min(photos.length - 1, next)));
      }}
    >
      <div ref={row} tabIndex={0} role="group" aria-label="عکس‌ها" onScroll={(e) => setAt(nearest(e.currentTarget))} className="flex h-full snap-x snap-mandatory overflow-x-auto outline-none [scrollbar-width:none]">
        {photos.map((p, i) => {
          const pic = image(p.name);
          return (
            <div key={p.name} className="flex h-full w-full shrink-0 snap-center items-center justify-center px-3 pt-20 pb-24 sm:pt-6">
              {/* Only the photo you're at and its neighbours are fetched. The frame has the photo's shape before it arrives. */}
              {Math.abs(i - at) < 2 && (
                <div className="viewer-box">
                  <Image
                    src={pic.src}
                    alt={pic.alt}
                    width={pic.width}
                    height={pic.height}
                    sizes={`min(96vw, ${Math.round((pic.width / pic.height) * 90)}vh)`}
                    loading="eager"
                    className="viewer-photo"
                    style={{ "--shape": pic.width / pic.height } as CSSProperties}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="frost absolute inset-x-0 bottom-5 mx-auto flex w-fit items-center gap-3 rounded-full! p-1.5 text-wine">
        <button type="button" className="icon-btn disabled:opacity-35" disabled={at === 0} onClick={() => go(at - 1)} aria-label="عکس قبلی">
          <ChevronRight className="size-5" aria-hidden />
        </button>
        {now.href ? (
          <Link href={now.href} className="link">
            {now.label}
          </Link>
        ) : photos.length < 6 ? (
          <span aria-hidden className="dots">
            {photos.map((p, i) => (
              <span key={p.name} data-on={i === at ? "" : undefined} />
            ))}
          </span>
        ) : (
          <span className="max-w-[52vw] truncate">{now.label ?? image(now.name).alt}</span>
        )}
        <button type="button" className="icon-btn disabled:opacity-35" disabled={at === photos.length - 1} onClick={() => go(at + 1)} aria-label="عکس بعدی">
          <ChevronLeft className="size-5" aria-hidden />
        </button>
      </div>
    </div>
  );
}
