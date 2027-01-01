"use client";

import Image from "next/image";
import { useState } from "react";
import { image, type PictureName } from "@/lib/images";

/** A frame whose photo changes. The old one stays until the new one has loaded and faded in over it, so the frame is never empty. */
export function SwapPhoto({ name, sizes, className = "", alt }: { name: PictureName; sizes: string; className?: string; alt?: string }) {
  const [shown, setShown] = useState<readonly { n: number; name: PictureName }[]>([{ n: 0, name }]);
  const top = shown[shown.length - 1];
  if (top.name !== name) setShown([top, { n: top.n + 1, name }]);

  return (
    <span className={`photo ${className}`}>
      {shown.map((s) => {
        const pic = image(s.name);
        return (
          <Image
            key={s.n}
            src={pic.src}
            alt={s === top ? (alt ?? pic.alt) : ""}
            fill
            sizes={sizes}
            // The first photo is simply there. The ones after it were asked for, so they don't wait.
            loading={s.n ? "eager" : "lazy"}
            className={s.n ? "swap" : undefined}
            ref={(el) => {
              if (el?.complete && el.naturalWidth) el.dataset.ready = "";
            }}
            onLoad={(e) => {
              e.currentTarget.dataset.ready = "";
            }}
          />
        );
      })}
    </span>
  );
}
