"use client";

import { slugList } from "./slugs";

const kept = slugList("loto-favourites");

export const useFavourites = kept.use;
export const toggleFavourite = (slug: string) => kept.update((now) => (now.includes(slug) ? now.filter((s) => s !== slug) : [slug, ...now]));
