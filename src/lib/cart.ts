"use client";

import { useMemo } from "react";
import { isCard, type CardId } from "@/data/cards";
import { GIFTS, type GiftId } from "@/data/gifts";
import type { Occasion } from "@/data/occasions";
import { photos, product, SIZES, type SizeId } from "@/data/products";
import { bouquetPrice, isStem, MAX_STEMS, MIN_STEMS, stemCount, stemPhoto, WRAPS, type StemId, type WrapId } from "@/data/stems";
import { number } from "./fa";
import { image, type Picture } from "./images";
import { stored } from "./stored";

/* The cart lives in this browser. There's no account and nothing is sent anywhere. */

export type Bouquet = { stems: Partial<Record<StemId, number>>; wrap: WrapId };
export type Line = { id: string; qty: number; kind: "product"; slug: string; size: SizeId } | { id: string; qty: number; kind: "gift"; gift: GiftId } | { id: string; qty: number; kind: "own"; bouquet: Bouquet };
/** One order has one card and arrives once, so the message and the time belong to the whole cart. */
type State = { lines: Line[]; card: CardId; note: string; day: string; slot: string };

const EMPTY: State = { lines: [], card: "botanic", note: "", day: "", slot: "" };
export const MAX_QTY = 10;
export const NOTE_MAX = 160;

/** Whatever is stored is checked line by line, so an old or edited basket can't break a page. */
export function isLine(l: Line | null | undefined): l is Line {
  if (!l || typeof l.id !== "string" || !Number.isInteger(l.qty) || l.qty < 1 || l.qty > MAX_QTY) return false;
  if (l.kind === "product") return Boolean(product(l.slug)) && Object.hasOwn(SIZES, l.size);
  if (l.kind === "gift") return Object.hasOwn(GIFTS, l.gift);
  if (l.kind !== "own" || !l.bouquet || !Object.hasOwn(WRAPS, l.bouquet.wrap)) return false;
  const stems = Object.entries(l.bouquet.stems ?? {});
  return stems.every(([id, n]) => isStem(id) && Number.isInteger(n) && Number(n) > 0) && stemCount(l.bouquet) >= MIN_STEMS && stemCount(l.bouquet) <= MAX_STEMS;
}

const text = (v: unknown) => (typeof v === "string" ? v : "");
const basket = stored<State>(
  "loto-cart",
  (raw) => {
    const was = raw as Partial<State> | null;
    if (!was || !Array.isArray(was.lines)) return EMPTY;
    return { lines: was.lines.filter(isLine), card: isCard(was.card) ? was.card : EMPTY.card, note: text(was.note).slice(0, NOTE_MAX), day: text(was.day), slot: text(was.slot) };
  },
  EMPTY,
);
const { get: snapshot, set } = basket;

export type CartLine = {
  id: string;
  qty: number;
  name: string;
  detail: string;
  price: number;
  picture: Picture;
  href: string;
  occasion: Occasion;
  gift?: GiftId;
  /** Put together in the builder, so it's drawn instead of photographed. */
  bouquet?: Bouquet;
  /** Arrives without a vase. */
  bare?: boolean;
};

export function describe(line: Line): CartLine {
  if (line.kind === "product") {
    const p = product(line.slug)!;
    return {
      id: line.id,
      qty: line.qty,
      name: p.name,
      detail: `اندازه‌ی ${SIZES[line.size].label}`,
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
  return {
    id: line.id,
    qty: line.qty,
    name: "دسته‌گل شما",
    detail: `${number(stemCount(line.bouquet))} شاخه، کاغذ ${WRAPS[line.bouquet.wrap].label}`,
    price: bouquetPrice(line.bouquet),
    picture: image(stemPhoto((Object.keys(line.bouquet.stems) as StemId[])[0])),
    href: "/builder",
    occasion: "love",
    bouquet: line.bouquet,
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
  /** An earlier order, once more. */
  addAgain: (lines: readonly Line[]) => lines.forEach(add),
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
  const current = basket.use();
  return useMemo(() => {
    const lines = current.lines.map(describe);
    return {
      lines,
      /** The same lines as they're stored, for an order to keep. */
      items: current.lines,
      card: current.card,
      note: current.note,
      day: current.day,
      slot: current.slot,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * l.price, 0),
    };
  }, [current]);
}
