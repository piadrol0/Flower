"use client";

import { useSyncExternalStore } from "react";

let now: number | null = null;
const listeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | undefined;

function subscribe(fn: () => void) {
  listeners.add(fn);
  timer ??= setInterval(() => {
    now = Date.now();
    listeners.forEach((l) => l());
  }, 30_000);
  return () => {
    listeners.delete(fn);
    if (!listeners.size) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}

/** The current time, refreshed every half minute. Null in the built page, which has no clock of its own. */
export function useNow() {
  const value = useSyncExternalStore(
    subscribe,
    () => (now ??= Date.now()),
    () => null,
  );
  return value === null ? null : new Date(value);
}
