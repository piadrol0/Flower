"use client";

import { slugList } from "./slugs";

const seen = slugList("loto-seen", 9);

export const useSeen = seen.use;
export const markSeen = (slug: string) => seen.update((now) => [slug, ...now.filter((s) => s !== slug)]);
