"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { KIND_OF_PHOTO, photoKinds, wall, type PhotoKind } from "@/data/gallery";
import { image } from "@/lib/images";
import { Viewer } from "./shop/viewer";

/** Photos in their own proportions. Opening one shows it whole, with the way to the flowers in it. */
export function GalleryWall() {
  const [kind, setKind] = useState<PhotoKind | "all">("all");
  const [open, setOpen] = useState<number | null>(null);
  const shown = kind === "all" ? wall : wall.filter((s) => s.kind === kind);

  return (
    <>
      <fieldset className="mb-7 flex flex-wrap gap-2 sm:gap-2.5 lg:mb-10">
        <legend className="sr-only">کدام عکس‌ها</legend>
        {(["all", ...photoKinds] as const).map((k) => (
          <label key={k} className="chip cursor-pointer max-sm:px-4!">
            <input type="radio" name="photos" className="sr-only" checked={kind === k} onChange={() => setKind(k)} />
            {k === "all" ? "همه" : KIND_OF_PHOTO[k]}
          </label>
        ))}
      </fieldset>
      <div className="wall-box">
        <ul key={kind} className="wall fresh">
          {shown.map((s, i) => {
            const pic = image(s.name);
            return (
              <li key={s.name} style={{ "--rows": Math.round((pic.height / pic.width) * 100) + 8 } as CSSProperties}>
                <button type="button" onClick={() => setOpen(i)} aria-label={`بزرگ دیدن: ${pic.alt}`}>
                  <Image src={pic.src} alt="" width={pic.width} height={pic.height} sizes="(min-width: 75rem) 24rem, (min-width: 64rem) 30vw, 46vw" loading={i === 0 ? "eager" : "lazy"} />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <Viewer title="عکس‌های گالری" photos={shown} start={open} onClose={() => setOpen(null)} />
    </>
  );
}
