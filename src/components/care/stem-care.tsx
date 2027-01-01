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
    <section aria-labelledby="which" className="band mt-(--gap)">
      <div className="shell py-16 max-md:py-11">
        <div className="half">
          <div>
            <h2 id="which" className="mb-4">
              هر گل، عادت‌های خودش
            </h2>
            <div role="radiogroup" aria-labelledby="which" className="chips">
              {stemIds.map((x) => (
                <label key={x} className="chip cursor-pointer">
                  <input type="radio" name="stem" checked={x === id} onChange={() => setId(x)} className="sr-only" />
                  {STEMS[x].name}
                </label>
              ))}
            </div>
            <dl aria-live="polite" className="mt-6 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-edge pt-5">
              <div>
                <dt className="small text-soft">ماندگاری</dt>
                <dd className="font-semibold text-wine">{s.days}</dd>
              </div>
              <div>
                <dt className="small text-soft">آب گلدان</dt>
                <dd className="font-semibold text-wine">{s.water}</dd>
              </div>
              <div className="col-span-2 min-h-28">
                <dt className="small text-soft">خوب است بدانید</dt>
                <dd className="max-w-[52ch]">{s.tip}</dd>
              </div>
            </dl>
            <Link href={`/builder?stem=${id}`} className="more mt-3">
              {`ساخت دسته‌گل با ${s.name}`}
              <Icon name="forward" />
            </Link>
          </div>
          <Photo key={id} name={stemPhoto(id)} sizes="(min-width: 1304px) 600px, (min-width: 861px) 48vw, 100vw" className="fresh aspect-[1.1] max-md:order-first" />
        </div>
      </div>
    </section>
  );
}
