"use client";

import { SAMPLE_ADDRESSES } from "@/data/sample-account";
import { AREAS, type AreaId } from "./delivery";
import { isOrder, type Order } from "./order";
import { stored } from "./stored";

/* A sample account. It lives in this browser: no message is sent, no password is kept, and signing out forgets it. */

export type Address = { id: string; title: string; to: string; phone: string; area: AreaId; text: string };
export type Account = { phone: string; name: string; family: string; addresses: readonly Address[]; orders: readonly Order[] };

const text = (v: unknown) => (typeof v === "string" ? v.slice(0, 300) : "");
const isAddress = (a: Address | null): a is Address => Boolean(a && a.id && a.title && a.text && typeof a.to === "string" && typeof a.phone === "string" && AREAS.some((x) => x.id === a.area));

const account = stored<Account | null>(
  "loto-account",
  (raw) => {
    const was = raw as Partial<Account> | null;
    if (!was || !/^09\d{9}$/.test(text(was.phone))) return null;
    return {
      phone: text(was.phone),
      name: text(was.name),
      family: text(was.family),
      addresses: Array.isArray(was.addresses) ? was.addresses.filter(isAddress) : [],
      orders: Array.isArray(was.orders) ? was.orders.filter(isOrder) : [],
    };
  },
  null,
);

/** Null when nobody is signed in. */
export const useAccount = account.use;

const change = (next: Partial<Account>) => {
  const now = account.get();
  if (now) account.set({ ...now, ...next });
};

export const signIn = (phone: string) => account.set({ phone, name: "", family: "", addresses: SAMPLE_ADDRESSES, orders: [] });
export const signOut = () => account.set(null);
export const saveDetails = (details: Pick<Account, "name" | "family" | "phone">) => change(details);
export const keepOrder = (order: Order) => change({ orders: [order, ...(account.get()?.orders ?? [])].slice(0, 20) });

export function saveAddress(address: Address) {
  const now = account.get()?.addresses ?? [];
  change({ addresses: now.some((a) => a.id === address.id) ? now.map((a) => (a.id === address.id ? address : a)) : [...now, address] });
}
/** Takes an address out and returns the way to put it back where it was. */
export function removeAddress(id: string) {
  const before = account.get()?.addresses ?? [];
  const at = before.findIndex((a) => a.id === id);
  change({ addresses: before.filter((a) => a.id !== id) });
  return () => {
    const now = account.get()?.addresses ?? [];
    if (at >= 0 && !now.some((a) => a.id === id)) change({ addresses: now.toSpliced(at, 0, before[at]) });
  };
}
