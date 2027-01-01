"use client";

import { useSyncExternalStore } from "react";
import type { PictureName } from "./images";

/* One short message at a time, at the foot of the page. */

export type Toast = { id: number; text: string; picture?: PictureName; cart?: true };

let now: Toast | null = null;
let id = 0;
const listeners = new Set<() => void>();
const tell = () => listeners.forEach((l) => l());

export function toast(message: Omit<Toast, "id">) {
  now = { ...message, id: ++id };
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
