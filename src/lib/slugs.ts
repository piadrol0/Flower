"use client";

import { useSyncExternalStore } from "react";
import { product } from "@/data/products";

/* A list of bouquets that stays in this browser: the ones kept for later and the ones looked at. Newest first. */

const NONE: readonly string[] = [];

export function slugList(key: string, max = Infinity) {
  let state: readonly string[] | null = null;
  const listeners = new Set<() => void>();

  const read = (): readonly string[] => {
    try {
      const raw: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
      return Array.isArray(raw) ? raw.filter((s): s is string => typeof s === "string" && Boolean(product(s))).slice(0, max) : NONE;
    } catch {
      return NONE;
    }
  };
  const snapshot = () => (state ??= read());

  const subscribe = (fn: () => void) => {
    // Another tab changed the list.
    const other = (e: StorageEvent) => {
      if (e.key !== key && e.key !== null) return;
      state = null;
      fn();
    };
    listeners.add(fn);
    window.addEventListener("storage", other);
    return () => {
      listeners.delete(fn);
      window.removeEventListener("storage", other);
    };
  };

  return {
    update(change: (now: readonly string[]) => readonly string[]) {
      state = change(snapshot()).slice(0, max);
      try {
        localStorage.setItem(key, JSON.stringify(state));
      } catch {
        // The list still works until the tab is closed.
      }
      listeners.forEach((l) => l());
    },
    use: () => useSyncExternalStore(subscribe, snapshot, () => NONE),
  };
}
