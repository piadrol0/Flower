"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { cardIds, CARDS, type CardId } from "@/data/cards";
import { cart } from "@/lib/cart";
import { CardFront, CardWriter } from "../card-writer";
import { Cut } from "../cut";
import { Sheet } from "../ui/sheet";

/** The card that travels with the flowers. It's written here and waits for the order. */
export function Cards() {
  const [open, setOpen] = useState(false);
  const show = (id?: CardId) => {
    if (id) cart.setCard(id);
    setOpen(true);
  };

  return (
    <section aria-labelledby="cards" className="cards">
      <span className="cards-disc" />
      <Cut name="cut/gyp" sizes="(min-width: 64rem) 25rem, 14rem" className="cards-sprig" />
      <Cut name="cut/envelope" sizes="(min-width: 64rem) 35rem, 20rem" className="cards-envelope" />
      <Cut name="cut/gyp" sizes="(min-width: 64rem) 24rem, 14rem" className="cards-sprig-front" />
      <div className="shell">
        <div className="cards-text">
          <h2 id="cards" className="t-2">
            کارت با گل‌های شما
          </h2>
          <p className="lede mt-2 mb-4">با یک کارت زیبا، احساس خود را کامل کنید.</p>
          <button type="button" className="more" onClick={() => show()}>
            مشاهده‌ی نمونه‌ها
            <ArrowLeft aria-hidden />
          </button>
        </div>
        <ul className="cards-tiles">
          {cardIds.map((id) => (
            <li key={id}>
              <button type="button" className="card-tile" onClick={() => show(id)} aria-label={`نوشتن کارت، طرح ${CARDS[id].name}`}>
                <CardFront id={id} sizes="(min-width: 75rem) 18rem, (min-width: 64rem) 23vw, 44vw" />
              </button>
            </li>
          ))}
          <li>
            <button type="button" className="frost card-tile" onClick={() => show()} aria-label="همه‌ی کارت‌ها">
              <span className="round">
                <ArrowLeft aria-hidden />
              </span>
            </button>
          </li>
        </ul>
      </div>

      <Sheet open={open} onClose={() => setOpen(false)} side="middle" title="کارت همراه گل">
        <div className="min-h-0 overflow-y-auto overscroll-contain px-6 pt-1 pb-7">
          <p className="mb-5 max-w-[52ch] text-soft">طرح را انتخاب کنید و چند کلمه بنویسید. کارت در سبد شما می‌ماند و همراه گل فرستاده می‌شود.</p>
          {open && <CardWriter occasion="birthday" large />}
          <Link href="/shop" onClick={() => setOpen(false)} className="btn mt-7">
            حالا گلش را انتخاب کنید
            <ArrowLeft aria-hidden />
          </Link>
        </div>
      </Sheet>
    </section>
  );
}
