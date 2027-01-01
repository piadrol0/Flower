"use client";

import { product } from "@/data/products";
import { stored } from "./stored";

/* A list of bouquets that stays in this browser: the ones kept for later and the ones looked at. Newest first. */

const NONE: readonly string[] = [];

export function slugList(key: string, max = Infinity) {
  const list = stored<readonly string[]>(key, (raw) => (Array.isArray(raw) ? raw.filter((s): s is string => typeof s === "string" && Boolean(product(s))).slice(0, max) : NONE), NONE);
  return {
    update: (change: (now: readonly string[]) => readonly string[]) => list.set(change(list.get()).slice(0, max)),
    use: list.use,
  };
}
