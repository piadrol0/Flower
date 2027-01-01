"use client";

import { Heart } from "lucide-react";
import Link from "next/link";
import { number } from "@/lib/fa";
import { toggleFavourite, useFavourites } from "@/lib/favourites";

/** Keeps a bouquet for later. */
export function Favourite({ slug, name, className = "", text = false }: { slug: string; name: string; className?: string; text?: boolean }) {
  const on = useFavourites().includes(slug);
  return (
    <button type="button" aria-pressed={on} aria-label={text ? undefined : `ذخیره‌ی «${name}» در علاقه‌مندی‌ها`} onClick={() => toggleFavourite(slug)} className={className}>
      <Heart className="heart size-5" strokeWidth={1.5} aria-hidden />
      {text && <span>{on ? "در علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}</span>}
    </button>
  );
}

export function FavouritesLink() {
  const n = useFavourites().length;
  return (
    <Link href="/favourites" className="icon-btn relative" aria-label={n ? `علاقه‌مندی‌ها، ${number(n)} مورد` : "علاقه‌مندی‌ها"}>
      <Heart className="size-5.5" strokeWidth={1.5} aria-hidden />
      {n > 0 && (
        <span key={n} aria-hidden className="count">
          {number(n)}
        </span>
      )}
    </Link>
  );
}
