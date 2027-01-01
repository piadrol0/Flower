"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { OCCASIONS, occasionIds, type Occasion } from "@/data/occasions";
import { image } from "@/lib/images";
import { Photo } from "../photo";

/** The occasions, set like a ghazal. On a computer the photo beside them follows the line you're on. */
export function Occasions() {
  const [on, setOn] = useState<Occasion>(occasionIds[0]);
  return (
    <section aria-labelledby="occasions" className="section shell say">
      <div>
        <h2 id="occasions">گل برای چه مناسبتی؟</h2>
        <ul className="lines">
          {occasionIds.map((o) => (
            <li key={o}>
              <Link href={`/shop?for=${o}`} data-on={o === on ? "" : undefined} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(o)} onFocus={() => setOn(o)}>
                <Photo name={`occasion/${o}`} alt="" sizes="88px" />
                <strong>{OCCASIONS[o].label}</strong>
                <small>{OCCASIONS[o].line}</small>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div aria-hidden className="photo say-photo">
        {occasionIds.map((o) => (
          <Image key={o} src={image(`occasion/${o}`).src} alt="" fill sizes="(min-width: 1344px) 411px, 31vw" data-on={o === on ? "" : undefined} />
        ))}
      </div>
    </section>
  );
}
