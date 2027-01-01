"use client";

import { useSyncExternalStore } from "react";

/* One short message at a time, at the foot of the page. */

/** What the button beside the words does. «cart» opens the basket. */
export type ToastAction = "cart" | { label: string; href: string } | { label: string; run: () => void };
export type Toast = { id: number; text: string; action?: ToastAction };

let now: Toast | null = null;
let id = 0;
const listeners = new Set<() => void>();
const tell = () => listeners.forEach((l) => l());

export function toast(text: string, action?: ToastAction) {
  now = { text, action, id: ++id };
  tell();
}
export function dismissToast() {
  now = null;
  tell();
}

const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => void listeners.delete(fn);
};
export const useToast = () =>
  useSyncExternalStore(
    subscribe,
    () => now,
    () => null,
  );
