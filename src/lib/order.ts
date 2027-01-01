"use client";

import { useSyncExternalStore } from "react";
import type { CardId } from "@/data/cards";
import { isLine, type Line } from "./cart";
import { dayId, PREP, SLOTS } from "./delivery";
import { digits, tehranMinutes } from "./fa";

/* The finished order, kept for this tab only so the last page can show it. Nothing leaves the browser. */

export type Order = {
  code: string;
  /** When it was placed. */
  at: number;
  items: Line[];
  card: CardId;
  note: string;
  to: string;
  where: string;
  day: string;
  slot: string;
  surprise: boolean;
  fee: number;
  total: number;
};

const KEY = "loto-order";

export const orderCode = () => digits(String(Date.now()).slice(-6));
export const isOrder = (o: Order | null | undefined): o is Order =>
  Boolean(
    o && typeof o.code === "string" && typeof o.to === "string" && /^\d{4}-\d\d-\d\d$/.test(o.day) && SLOTS.some((s) => s.id === o.slot) && Number.isFinite(o.total) && Array.isArray(o.items) && o.items.length && o.items.every(isLine),
  );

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
    const was = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as Order | null;
    cached = isOrder(was) ? was : null;
  } catch {
    cached = null;
  }
  return cached;
}

const never = () => () => {};
/** `undefined` until the browser has looked, `null` when there's no order. */
export const useOrder = () => useSyncExternalStore<Order | null | undefined>(never, read, () => undefined);

export const STAGES = ["ثبت شد", "در حال آماده‌سازی", "در راه", "تحویل"] as const;

/** How far an order has come, told by its day and hour. */
export function stageOf({ day, slot }: Pick<Order, "day" | "slot">, now: Date): number {
  const today = dayId(now);
  if (day !== today) return day > today ? 0 : 3;
  const { from, to } = SLOTS.find((s) => s.id === slot)!;
  const minute = tehranMinutes(now);
  return minute < from - PREP ? 0 : minute < from ? 1 : minute < to ? 2 : 3;
}
