"use client";

import Link from "next/link";
import { useState } from "react";
import { STEMS, stemIds, stemPhoto, type StemId } from "@/data/stems";
import { Photo } from "../photo";
import { Icon } from "../ui/icon";

/** Pick the flower you were given and read what it needs. */
export function StemCare() {
  const [id, setId] = useState<StemId>("tulip");
  const s = STEMS[id];

  return (
    <section aria-labelledby="which" className="band section">
      <div className="shell py-16">
        <div className="half">
          <div>
            <h2 id="which" className="mb-6">
              هر گل، عادت‌های خودش
            </h2>
            <div role="radiogroup" aria-labelledby="which" className="chips">
              {stemIds.map((x) => (
                <label key={x} className="chip">
                  <input type="radio" name="stem" checked={x === id} onChange={() => setId(x)} className="sr-only" />
                  {STEMS[x].name}
                </label>
              ))}
            </div>
            <dl aria-live="polite" className="mt-8 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-line pt-6">
              <div>
                <dt className="note">ماندگاری</dt>
                <dd className="font-semibold text-wine">{s.days}</dd>
              </div>
              <div>
                <dt className="note">آب گلدان</dt>
                <dd className="font-semibold text-wine">{s.water}</dd>
              </div>
              <div className="col-span-2 min-h-28">
                <dt className="note">خوب است بدانید</dt>
                <dd className="max-w-[52ch]">{s.tip}</dd>
              </div>
            </dl>
            <Link href={`/builder?stem=${id}`} className="more mt-2">
              {`ساخت دسته‌گل با ${s.name}`}
              <Icon name="forward" />
            </Link>
          </div>
          <Photo key={id} name={stemPhoto(id)} sizes="(min-width: 1344px) 608px, (min-width: 800px) 46vw, 92vw" className="fresh aspect-[1.1] max-[800px]:order-first" />
        </div>
      </div>
    </section>
  );
}
