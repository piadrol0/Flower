"use client";

import Link from "next/link";
import { useState } from "react";
import { bouquetPrice, MAX_STEMS, MIN_STEMS, stemCount, STEMS, writeStems, type StemId } from "@/data/stems";
import type { Bouquet } from "@/lib/cart";
import { money, number } from "@/lib/fa";
import { Photo } from "../photo";
import { Stepper } from "../ui/stepper";

const SIX = ["tulip", "poppy", "ranunculus", "peony", "rose", "eucalyptus"] as const satisfies readonly StemId[];

/** The first step of the builder, already on the home page. The button takes the same flowers along. */
export function Make() {
  const [stems, setStems] = useState<Bouquet["stems"]>({ tulip: 3, ranunculus: 2, eucalyptus: 1 });
  const bouquet: Bouquet = { stems, wrap: "ivory" };
  const size = stemCount(bouquet);
  const short = MIN_STEMS - size;
  const change = (id: StemId, by: 1 | -1) => setStems((now) => (by > 0 && stemCount({ ...bouquet, stems: now }) >= MAX_STEMS ? now : { ...now, [id]: Math.max(0, (now[id] ?? 0) + by) }));

  return (
    <section aria-labelledby="make" className="band section">
      <div className="shell make">
        <div>
          <div>
            <h2 id="make">دسته‌گل خودتان را بسازید</h2>
            <p className="mt-3">گل‌ها را یکی‌یکی انتخاب کنید. قیمت با هر شاخه به‌روز می‌شود.</p>
          </div>
          <div className="make-sum">
            <p role="status">
              <span className="note">{size ? `${number(size)} شاخه با بسته‌بندی` : "هنوز گلی انتخاب نکرده‌اید"}</span>
              <b>{size ? money(bouquetPrice(bouquet)) : `از ${number(MIN_STEMS)} شاخه`}</b>
            </p>
            {short > 0 ? (
              <button type="button" disabled className="btn">
                {`${number(short)} شاخه‌ی دیگر لازم است`}
              </button>
            ) : (
              <Link href={`/builder?stems=${writeStems(bouquet)}`} className="btn">
                ادامه در ساخت دسته‌گل
              </Link>
            )}
          </div>
        </div>
        <ul className="singles">
          {SIX.map((id) => {
            const { name, price } = STEMS[id];
            const n = stems[id] ?? 0;
            return (
              <li key={id} className="single" data-on={n ? "" : undefined}>
                {/* The same as the plus under it, for whoever reaches for the flower itself. */}
                <button type="button" tabIndex={-1} aria-hidden disabled={size >= MAX_STEMS} onClick={() => change(id, 1)}>
                  <Photo name={`single/${id}`} alt="" sizes="(min-width: 1344px) 125px, (min-width: 600px) 14vw, 128px" />
                </button>
                <h3>{name}</h3>
                <p className="note">{money(price)}</p>
                <Stepper bare value={n} min={0} max={size >= MAX_STEMS ? n : MAX_STEMS} onStep={(by) => change(id, by)} of={name} />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
