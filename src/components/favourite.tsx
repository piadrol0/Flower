"use client";

import { toggleFavourite, useFavourites } from "@/lib/favourites";
import { toast } from "@/lib/toast";
import { Icon } from "./ui/icon";

/** Keeps a product for later. */
export function Favourite({ slug, name, className = "" }: { slug: string; name: string; className?: string }) {
  const on = useFavourites().includes(slug);
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={`«${name}» در علاقه‌مندی‌ها`}
      onClick={() => {
        toggleFavourite(slug);
        toast(on ? `«${name}» از علاقه‌مندی‌ها برداشته شد` : `«${name}» به علاقه‌مندی‌ها اضافه شد`, on ? { label: "بازگرداندن", run: () => toggleFavourite(slug) } : { label: "دیدن همه", href: "/favourites" });
      }}
      className={`icon-btn ${className}`}
    >
      <Icon name="heart" />
    </button>
  );
}
