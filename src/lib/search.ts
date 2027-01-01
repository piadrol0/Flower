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

/** A word counts where it begins one: «رز» is in «رزهای کرم», and not in «سرزنده». */
const has = (text: string, word: string) => ` ${text}`.includes(` ${word}`);

const index = products.map((p) => ({
  p,
  name: plain(p.name),
  kind: plain(p.kindOf),
  text: plain([p.name, p.kindOf, ...p.contents, COLORS[p.color].label, KINDS[p.kind], ...p.for.map((o) => OCCASIONS[o].label), p.story].join(" ")),
}));

/** Every word has to be somewhere in the product. A match in the name comes first, then one in the line under it. */
export function search(query: string): readonly Product[] {
  const words = plain(query).split(" ").filter(Boolean);
  if (!words.length) return [];
  const rank = (e: (typeof index)[number]) => (has(e.name, words[0]) ? 0 : has(e.kind, words[0]) ? 1 : 2);
  return index
    .filter((e) => words.every((w) => has(e.text, w)))
    .toSorted((a, b) => rank(a) - rank(b))
    .map((e) => e.p);
}
