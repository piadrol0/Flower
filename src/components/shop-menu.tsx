"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { OCCASIONS, occasionIds, type Occasion } from "@/data/occasions";
import { photos, suited } from "@/data/products";
import { more } from "@/lib/site";
import { SwapPhoto } from "./swap-photo";

/** The shop in the menu. A mouse opens it by pointing, everything else with the button beside the word. */
export function ShopMenu({ label, current }: { label: string; current: boolean }) {
  const id = useId();
  const root = useRef<HTMLLIElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const path = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const [at, setAt] = useState<Occasion>("birthday");
  // Going to another page closes it, because it was opened on this one.
  const open = openOn === path;
  const best = suited(at, 1)[0];

  const later = (next: string | null, wait: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpenOn(next), wait);
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <li
      ref={root}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && later(path, 110)}
      onPointerLeave={(e) => e.pointerType === "mouse" && later(null, 220)}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        setOpenOn(null);
        root.current?.querySelector("button")?.focus();
      }}
      onBlur={(e) => !root.current?.contains(e.relatedTarget) && setOpenOn(null)}
    >
      <span className="flex items-center">
        <Link href="/shop" aria-current={current ? "page" : undefined} className="nav-link pe-0.5!">
          {label}
        </Link>
        <button type="button" className="grid size-8 place-items-center rounded-full" aria-expanded={open} aria-controls={id} aria-label="گل بر اساس مناسبت" onClick={() => setOpenOn(open ? null : path)}>
          <ChevronDown className={`size-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} strokeWidth={1.8} aria-hidden />
        </button>
      </span>
      <div id={id} className="shop-menu" data-open={open || undefined}>
        <div className="flex flex-col p-2">
          <p className="px-4 text-soft">گل برای</p>
          <ul className="mt-1 grid grid-cols-2">
            {occasionIds.map((o) => (
              <li key={o}>
                <Link
                  href={`/shop?for=${o}`}
                  onPointerEnter={() => setAt(o)}
                  onFocus={() => setAt(o)}
                  onClick={() => setOpenOn(null)}
                  className="block rounded-full px-4 py-2 transition-colors duration-200 hover:bg-blush/60 hover:text-wine"
                >
                  {OCCASIONS[o].label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-auto flex flex-wrap gap-x-5 border-t border-line px-4 pt-3">
            {more.slice(0, 2).map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpenOn(null)} className="link inline-block">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        {open && (
          <Link href={`/shop/${best.slug}`} onClick={() => setOpenOn(null)} className="group block">
            <SwapPhoto name={photos(best.slug)[0]} alt="" sizes="240px" className="aspect-square rounded-[1.25rem]" />
            <span className="mt-2 block text-center leading-relaxed">
              <span className="font-medium text-wine transition-colors group-hover:text-berry">{best.name}</span>
              <span className="block truncate text-sm text-soft">{best.kindOf}</span>
            </span>
          </Link>
        )}
      </div>
    </li>
  );
}
