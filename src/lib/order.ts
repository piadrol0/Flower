"use client";

import { useSyncExternalStore } from "react";
import type { CardId } from "@/data/cards";
import { digits } from "./fa";

/* The finished order, kept for this tab only so the last page can show it. Nothing leaves the browser. */

export type Order = {
  code: string;
  lines: { name: string; detail: string; qty: number; price: number; picture: string }[];
  card: CardId;
  note: string;
  to: string;
  when: string;
  where: string;
  surprise: boolean;
  fee: number;
  total: number;
};

const KEY = "loto-order";

export const orderCode = () => digits(String(Date.now()).slice(-6));
let cached: Order | null | undefined;

export function saveOrder(order: Order) {
  cached = order;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(order));
  } catch {
    // The page after this still has it in memory.
  }
}

function read(): Order | null {
  if (cached !== undefined) return cached;
  try {
    cached = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as Order | null;
  } catch {
    cached = null;
  }
  return cached ?? null;
}

const never = () => () => {};
/** `undefined` until the browser has looked, `null` when there's no order. */
export const useOrder = () => useSyncExternalStore<Order | null | undefined>(never, read, () => undefined);
