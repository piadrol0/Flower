"use client";

import { ArrowLeft, Gift, Heart, HeartHandshake, HeartPulse, House, PartyPopper, Star, UsersRound, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { OCCASIONS, occasionIds, type Occasion } from "@/data/occasions";
import type { PictureName } from "@/lib/images";
import { SwapPhoto } from "../swap-photo";

const look: Record<Occasion, { icon: LucideIcon; picture: PictureName }> = {
  love: { icon: Heart, picture: "home/vase" },
  birthday: { icon: Gift, picture: "shop/shahrivar" },
  thanks: { icon: Star, picture: "shop/nasim" },
  congrats: { icon: PartyPopper, picture: "shop/pegah" },
  family: { icon: UsersRound, picture: "shop/narenjestan" },
  care: { icon: HeartPulse, picture: "shop/parvaneh" },
  sympathy: { icon: HeartHandshake, picture: "scene/white" },
  home: { icon: House, picture: "shop/baharkhab" },
};

/** Every line leads to its flowers. Pointing at one, or reaching it with the keyboard, shows them beside the list. */
export function Occasions() {
  const [at, setAt] = useState<Occasion>("love");

  return (
    <section aria-labelledby="occasions" className="occasions">
      <div className="shell pair">
        <div>
          <h2 id="occasions" className="t-2">
            گل برای چه
            <br />
            مناسبتی است؟
          </h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-3 lg:mt-7 lg:grid-cols-1">
            {occasionIds.map((id) => {
              const Icon = look[id].icon;
              return (
                <li key={id}>
                  <Link href={`/shop?for=${id}`} className="occasion" data-on={id === at ? "" : undefined} onPointerEnter={() => setAt(id)} onFocus={() => setAt(id)}>
                    <Icon aria-hidden />
                    {OCCASIONS[id].label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="relative">
          <SwapPhoto name={look[at].picture} sizes="(min-width: 75rem) 41rem, (min-width: 64rem) 52vw, 92vw" className="aspect-[0.95] w-full rounded-panel shadow-(--lift) lg:aspect-[0.92]" />
          <Link href={`/shop?for=${at}`} className="round round-photo absolute bottom-5 left-5 size-14" aria-label={`گل برای ${OCCASIONS[at].label}`}>
            <ArrowLeft aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
