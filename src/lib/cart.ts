"use client";

import { useMemo, useSyncExternalStore } from "react";
import { isCard, type CardId } from "@/data/cards";
import { GIFTS, type GiftId } from "@/data/gifts";
import type { Occasion } from "@/data/occasions";
import { photos, product, SIZES, type SizeId } from "@/data/products";
import { bouquetPrice, isStem, MAX_STEMS, MIN_STEMS, stemPhoto, STEMS, WRAPS, type StemId, type WrapId } from "@/data/stems";
import { list, number } from "./fa";
import { image, type Picture } from "./images";

/* The cart lives in this browser. There's no account and nothing is sent anywhere. */

export type Bouquet = { stems: Partial<Record<StemId, number>>; wrap: WrapId };
export type Line = { id: string; qty: number; kind: "product"; slug: string; size: SizeId } | { id: string; qty: number; kind: "gift"; gift: GiftId } | { id: string; qty: number; kind: "own"; bouquet: Bouquet };
/** One order has one card and arrives once, so the message and the time belong to the whole cart. */
type State = { lines: Line[]; card: CardId; note: string; day: string; slot: string };

const KEY = "loto-cart";
const EMPTY: State = { lines: [], card: "botanic", note: "", day: "", slot: "" };
export const MAX_QTY = 10;
export const NOTE_MAX = 160;

let state: State | null = null;
const listeners = new Set<() => void>();

/** Whatever is stored is checked line by line, so an old or edited cart can't break a page. */
function read(): State {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "null") as Partial<State> | null;
    if (!raw || !Array.isArray(raw.lines)) return EMPTY;
    const lines = raw.lines.filter((l): l is Line => {
      if (!l || typeof l.id !== "string" || !Number.isInteger(l.qty) || l.qty < 1 || l.qty > MAX_QTY) return false;
      if (l.kind === "product") return Boolean(product(l.slug)) && Object.hasOwn(SIZES, l.size);
      if (l.kind === "gift") return Object.hasOwn(GIFTS, l.gift);
      if (l.kind !== "own" || !l.bouquet || !Object.hasOwn(WRAPS, l.bouquet.wrap)) return false;
      const stems = Object.entries(l.bouquet.stems ?? {});
      const count = stems.reduce((n, [, k]) => n + Number(k), 0);
      return stems.every(([id, n]) => isStem(id) && Number.isInteger(n) && Number(n) > 0) && count >= MIN_STEMS && count <= MAX_STEMS;
    });
    const text = (v: unknown) => (typeof v === "string" ? v : "");
    return { lines, card: isCard(raw.card) ? raw.card : EMPTY.card, note: text(raw.note).slice(0, NOTE_MAX), day: text(raw.day), slot: text(raw.slot) };
  } catch {
    return EMPTY;
  }
}

const snapshot = () => (state ??= read());

function set(next: State) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // A full or blocked store: the cart still works until the tab is closed.
  }
  listeners.forEach((l) => l());
}

function subscribe(fn: () => void) {
  // Another tab changed the cart.
  const other = (e: StorageEvent) => {
    if (e.key !== KEY && e.key !== null) return;
    state = null;
    fn();
  };
  listeners.add(fn);
  window.addEventListener("storage", other);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", other);
  };
}

export type CartLine = { id: string; qty: number; name: string; detail: string; price: number; picture: Picture; href: string; occasion: Occasion; gift?: GiftId; /** Arrives without a vase. */ bare?: boolean };

function describe(line: Line): CartLine {
  if (line.kind === "product") {
    const p = product(line.slug)!;
    return {
      id: line.id,
      qty: line.qty,
      name: p.name,
      detail: SIZES[line.size].label,
      price: p.prices[line.size],
      picture: image(photos(p.slug)[0]),
      href: `/shop/${p.slug}`,
      occasion: p.for[0],
      bare: p.kind === "hand",
    };
  }
  if (line.kind === "gift") {
    const g = GIFTS[line.gift];
    return { id: line.id, qty: line.qty, name: g.name, detail: g.note, price: g.price, picture: image(g.picture), href: "/shop", occasion: "home", gift: line.gift };
  }
  const stems = Object.entries(line.bouquet.stems) as [StemId, number][];
  const most = stems.toSorted((a, b) => b[1] - a[1])[0];
  return {
    id: line.id,
    qty: line.qty,
    name: "دسته‌گل دلخواه",
    detail: list(stems.map(([id, n]) => `${number(n)} ${STEMS[id].name}`)),
    price: bouquetPrice(line.bouquet),
    picture: image(stemPhoto(most[0])),
    href: "/builder",
    occasion: "home",
    bare: true,
  };
}

function add(line: Line) {
  const now = snapshot();
  const same = now.lines.find((l) => l.id === line.id);
  const lines = same ? now.lines.map((l) => (l === same ? { ...l, qty: Math.min(MAX_QTY, l.qty + line.qty) } : l)) : [...now.lines, line];
  set({ ...now, lines });
}

export const cart = {
  addProduct: (slug: string, size: SizeId, qty = 1) => add({ id: `${slug}:${size}`, kind: "product", slug, size, qty }),
  addGift: (gift: GiftId) => add({ id: `gift:${gift}`, kind: "gift", gift, qty: 1 }),
  addOwn: (bouquet: Bouquet) => {
    const key = Object.entries(bouquet.stems)
      .toSorted(([a], [b]) => a.localeCompare(b))
      .map(([id, n]) => `${id}${n}`)
      .join("-");
    add({ id: `own:${key}:${bouquet.wrap}`, kind: "own", bouquet, qty: 1 });
  },
  setQty: (id: string, qty: number) => {
    const now = snapshot();
    const lines = qty < 1 ? now.lines.filter((l) => l.id !== id) : now.lines.map((l) => (l.id === id ? { ...l, qty: Math.min(MAX_QTY, qty) } : l));
    set({ ...now, lines });
  },
  /** Takes a line out and returns the way to put it back where it was. */
  remove: (id: string) => {
    const at = snapshot().lines.findIndex((l) => l.id === id);
    const line = snapshot().lines[at];
    if (!line) return () => {};
    set({ ...snapshot(), lines: snapshot().lines.filter((l) => l.id !== id) });
    return () => {
      const now = snapshot();
      if (!now.lines.some((l) => l.id === id)) set({ ...now, lines: now.lines.toSpliced(at, 0, line) });
    };
  },
  setDelivery: (when: { day?: string; slot?: string }) => set({ ...snapshot(), ...when }),
  setCard: (card: CardId) => set({ ...snapshot(), card }),
  setNote: (note: string) => set({ ...snapshot(), note: note.slice(0, NOTE_MAX) }),
  /** After the order. The day and the card go with it. */
  clear: () => set(EMPTY),
};

export function useCart() {
  const current = useSyncExternalStore(subscribe, snapshot, () => EMPTY);
  return useMemo(() => {
    const lines = current.lines.map(describe);
    return {
      lines,
      card: current.card,
      note: current.note,
      day: current.day,
      slot: current.slot,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * l.price, 0),
    };
  }, [current]);
}
