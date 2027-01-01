"use client";

import { useSyncExternalStore } from "react";

/* Something kept in this browser: the basket, the favourites, the account. Nothing of it is sent anywhere. */

/** `parse` gets whatever was stored, or null, and has to return something safe to use. */
export function stored<T>(key: string, parse: (raw: unknown) => T, empty: T) {
  let state: T | undefined;
  const listeners = new Set<() => void>();

  const get = (): T => {
    if (state === undefined) {
      try {
        state = parse(JSON.parse(localStorage.getItem(key) ?? "null"));
      } catch {
        state = empty;
      }
    }
    return state;
  };

  const set = (next: T) => {
    state = next;
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // A full or blocked store: everything still works until the tab is closed.
    }
    listeners.forEach((l) => l());
  };

  const subscribe = (fn: () => void) => {
    // Another tab changed it.
    const other = (e: StorageEvent) => {
      if (e.key !== key && e.key !== null) return;
      state = undefined;
      fn();
    };
    listeners.add(fn);
    window.addEventListener("storage", other);
    return () => {
      listeners.delete(fn);
      window.removeEventListener("storage", other);
    };
  };

  return { get, set, use: () => useSyncExternalStore(subscribe, get, () => empty) };
}

const never = () => () => {};
/** False in the built page, which can't know what this browser has kept. */
export const useReady = () =>
  useSyncExternalStore(
    never,
    () => true,
    () => false,
  );
