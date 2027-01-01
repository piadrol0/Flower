"use client";

import Image from "next/image";
import { useState } from "react";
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
      <fieldset className="mb-6">
        <legend className="sr-only">کدام عکس‌ها</legend>
        <div className="chips">
          {(["all", ...photoKinds] as const).map((k) => (
            <label key={k} className="chip cursor-pointer">
              <input type="radio" name="photos" className="sr-only" checked={kind === k} onChange={() => setKind(k)} />
              {k === "all" ? "همه" : KIND_OF_PHOTO[k]}
            </label>
          ))}
        </div>
      </fieldset>
      <ul key={kind} className="wall fresh">
        {shown.map((s, i) => {
          const pic = image(s.name);
          return (
            <li key={s.name}>
              <button type="button" onClick={() => setOpen(i)} aria-label={`بزرگ دیدن: ${pic.alt}`}>
                <Image src={pic.src} alt="" width={pic.width} height={pic.height} sizes="(min-width: 1304px) 306px, (min-width: 1081px) 24vw, (min-width: 600px) 32vw, 46vw" loading={i === 0 ? "eager" : "lazy"} />
              </button>
            </li>
          );
        })}
      </ul>
      <Viewer title="عکس‌های گالری" photos={shown} start={open} onClose={() => setOpen(null)} />
    </>
  );
}
