"use client";

import { cart, useCart } from "./cart";
import { deliveryDays, SLOTS, slotOpen, type SlotId } from "./delivery";
import { useNow } from "./use-now";

/** The day and the hour of this order. Until someone picks them, and when the picked ones have passed, they're the soonest there are. */
export function useDelivery() {
  const now = useNow();
  const { day: askedDay, slot: askedSlot } = useCart();
  if (!now) return null;
  const days = deliveryDays(now);
  const day = days.find((d) => d.id === askedDay) ?? days[0];
  const open = SLOTS.filter((s) => slotOpen(s, day.offset, now));
  const slot = open.find((s) => s.id === askedSlot) ?? open[0];
  return { days, day, open, slot, chosen: day.id === askedDay };
}

export const setDay = (day: string) => cart.setDelivery({ day });
export const setSlot = (slot: SlotId) => cart.setDelivery({ slot });
