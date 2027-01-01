import { OCCASIONS, occasionIds, type Occasion } from "@/data/occasions";
import { COLORS, colorIds, KINDS, kindIds, products, sizeIds, type Color, type Kind, type Product, type SizeId } from "@/data/products";
import { search } from "./search";

/* The filters live in the address, so a filtered shop can be shared or bookmarked.
   Of colours, budgets and kinds more than one can be on: `?color=white,pink`. */

export const BUDGETS = {
  low: { label: "تا ۳ میلیون تومان", test: (n: number) => n <= 3_000_000 },
  mid: { label: "۳ تا ۵ میلیون تومان", test: (n: number) => n > 3_000_000 && n <= 5_000_000 },
  high: { label: "بالای ۵ میلیون تومان", test: (n: number) => n > 5_000_000 },
} as const;
export type Budget = keyof typeof BUDGETS;
export const SORTS = { any: "پیشنهاد ما", cheap: "ارزان‌ترین", dear: "گران‌ترین" } as const;
export type Sort = keyof typeof SORTS;

export type Filter = { q: string; for: Occasion | "any"; color: readonly Color[]; price: readonly Budget[]; kind: readonly Kind[]; sort: Sort };
export const NO_FILTER: Filter = { q: "", for: "any", color: [], price: [], kind: [], sort: "any" };

/** What narrows the list, in the order the page shows it. */
export const NARROWS = ["color", "price", "kind"] as const;
export type Narrow = (typeof NARROWS)[number];
export const CHOICES: Record<Narrow, { title: string; of: readonly { id: string; label: string; dot?: string }[] }> = {
  color: { title: "رنگ", of: colorIds.map((id) => ({ id, label: COLORS[id].label, dot: COLORS[id].swatch })) },
  price: { title: "بودجه", of: (Object.keys(BUDGETS) as Budget[]).map((id) => ({ id, label: BUDGETS[id].label })) },
  kind: { title: "نوع", of: kindIds.map((id) => ({ id, label: KINDS[id] })) },
};

/** Reads the address. Whatever isn't one of the choices is left out. */
export function readFilter(params: URLSearchParams): Filter {
  const among = <T extends string>(key: Narrow) => {
    const asked = (params.get(key) ?? "").split(",");
    return CHOICES[key].of.filter((c) => asked.includes(c.id)).map((c) => c.id as T);
  };
  const occasion = params.get("for");
  const sort = params.get("sort");
  return {
    q: (params.get("q") ?? "").trim().slice(0, 60),
    for: occasionIds.find((o) => o === occasion) ?? "any",
    color: among<Color>("color"),
    price: among<Budget>("price"),
    kind: among<Kind>("kind"),
    sort: sort === "cheap" || sort === "dear" ? sort : "any",
  };
}

export function writeFilter(f: Filter) {
  const parts = Object.entries(f).flatMap(([key, v]) => (typeof v === "string" ? (v && v !== "any" ? [`${key}=${encodeURIComponent(v)}`] : []) : v.length ? [`${key}=${v.join(",")}`] : []));
  return parts.length ? `?${parts.join("&")}` : "";
}

/** The smallest size that fits the budget, or the smallest there is when no budget was chosen. */
export const sizeFor = (p: Product, budgets: Filter["price"]): SizeId | undefined => (budgets.length ? sizeIds.find((s) => budgets.some((b) => BUDGETS[b].test(p.prices[s]))) : sizeIds[0]);

const holds: Record<Narrow, (p: Product, f: Filter) => boolean> = {
  color: (p, f) => !f.color.length || f.color.includes(p.color),
  price: (p, f) => sizeFor(p, f.price) !== undefined,
  kind: (p, f) => !f.kind.length || f.kind.includes(p.kind),
};
const matching = (f: Filter) => (f.q ? search(f.q) : products).filter((p) => (f.for === "any" || p.for.includes(f.for)) && NARROWS.every((k) => holds[k](p, f)));

export function filtered(f: Filter): readonly Product[] {
  const list = matching(f);
  // What the card shows is what it's sorted by.
  const price = (p: Product) => p.prices[sizeFor(p, f.price)!];
  if (f.sort !== "any") return list.toSorted((a, b) => (f.sort === "cheap" ? 1 : -1) * (price(a) - price(b)));
  // The ones made for it come first.
  const o = f.for;
  return o === "any" ? list : list.toSorted((a, b) => a.for.indexOf(o) - b.for.indexOf(o));
}

/** How many products a choice would show, whatever else of its own kind is on. */
export const countOf = (f: Filter, key: Narrow, id: string) => matching({ ...f, [key]: [id] }).length;

/** When nothing is left: what comes closest to the occasion, or what the shop begins with. */
export const nearby = (f: Filter, count = 3) => products.filter((p) => f.for === "any" || p.for.includes(f.for)).slice(0, count);

/** «گل برای تولد» */
export const headOf = (f: Filter) =>
  f.q
    ? { title: `نتیجه‌ی «${f.q}»`, line: "در نام، گل‌ها و رنگ‌ها گشتیم." }
    : f.for !== "any"
      ? { title: `گل برای ${OCCASIONS[f.for].label}`, line: OCCASIONS[f.for].line }
      : { title: "محصولات", line: "دسته‌گل‌ها و گلدان‌های آماده‌ی لوتو، هر کدام در سه اندازه." };
