import { OCCASIONS } from "@/data/occasions";
import { COLORS, KINDS, products, type Product } from "@/data/products";

/** Arabic letters, half-spaces and vowel marks are typed in many ways. For searching they're all the same. */
export const plain = (text: string) =>
  text
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[أإآ]/g, "ا")
    .replace(/[\u064b-\u065f\u0640]/g, "")
    .replace(/[\u200c\s،؛.«»]+/g, " ")
    .trim();

const index = products.map((p) => ({
  p,
  name: plain(p.name),
  text: plain([p.name, p.kindOf, ...p.contents, COLORS[p.color].label, KINDS[p.kind], ...p.for.map((o) => OCCASIONS[o].label), p.story].join(" ")),
}));

/** Every word has to be somewhere in the bouquet. Names come first. */
export function search(query: string): readonly Product[] {
  const words = plain(query).split(" ").filter(Boolean);
  if (!words.length) return [];
  const q = words.join(" ");
  return index
    .filter((e) => words.every((w) => e.text.includes(w)))
    .toSorted((a, b) => Number(b.name.includes(q)) - Number(a.name.includes(q)))
    .map((e) => e.p);
}
