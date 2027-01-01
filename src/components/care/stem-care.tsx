"use client";

import Link from "next/link";
import { useState } from "react";
import { STEMS, stemIds, stemPhoto, type StemId } from "@/data/stems";
import { SwapPhoto } from "../swap-photo";

/** Pick the flower you were given and read what it needs. */
export function StemCare() {
  const [id, setId] = useState<StemId>("tulip");
  const s = STEMS[id];

  return (
    <section aria-labelledby="which" className="occasions">
      <div className="shell pair">
        <div>
          <h2 id="which" className="t-2">
            هر گل، عادت‌های خودش
          </h2>
          <div role="radiogroup" aria-labelledby="which" className="mt-7 flex flex-wrap gap-2">
            {stemIds.map((x) => (
              <label key={x} className="chip cursor-pointer">
                <input type="radio" name="stem" checked={x === id} onChange={() => setId(x)} className="sr-only" />
                {STEMS[x].name}
              </label>
            ))}
          </div>
          <div aria-live="polite">
            <dl key={id} className="fresh mt-8 grid grid-cols-2 gap-x-8 gap-y-6">
              <div>
                <dt className="text-soft">ماندگاری</dt>
                <dd className="t-3">{s.days}</dd>
              </div>
              <div>
                <dt className="text-soft">آب گلدان</dt>
                <dd className="t-3">{s.water}</dd>
              </div>
              <div className="col-span-2 min-h-32">
                <dt className="text-soft">خوب است بدانید</dt>
                <dd className="mt-1 max-w-[48ch]">{s.tip}</dd>
              </div>
            </dl>
          </div>
          <Link href={`/builder?stem=${id}`} className="link mt-4 inline-block">
            ساخت دسته‌گل با {s.name}
          </Link>
        </div>
        <SwapPhoto name={stemPhoto(id)} sizes="(min-width: 1024px) 42vw, 92vw" className="aspect-[0.95] w-full rounded-panel shadow-(--lift) max-lg:order-first" />
      </div>
    </section>
  );
}
