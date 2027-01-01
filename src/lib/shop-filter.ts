import { OCCASIONS, occasionIds, type Occasion } from "@/data/occasions";
import { COLORS, colorIds, KINDS, products, type Color, type Kind } from "@/data/products";
import { search } from "./search";

/* The filters live in the address, so a filtered shop can be shared or bookmarked. Each starts as «any». */

export const BUDGETS = {
  low: { label: "تا ۳ میلیون تومان", test: (n: number) => n <= 3_000_000 },
  mid: { label: "۳ تا ۵ میلیون تومان", test: (n: number) => n > 3_000_000 && n <= 5_000_000 },
  high: { label: "بالای ۵ میلیون تومان", test: (n: number) => n > 5_000_000 },
} as const;
export type Budget = keyof typeof BUDGETS;
export type Sort = "cheap" | "dear";

export type Filter = { q: string; for: Occasion | "any"; color: Color | "any"; price: Budget | "any"; kind: Kind | "any"; sort: Sort | "any" };
export const NO_FILTER: Filter = { q: "", for: "any", color: "any", price: "any", kind: "any", sort: "any" };
/** What narrows the list, in the order the page shows it. */
export const NARROWS = ["for", "color", "price", "kind"] as const;
type Listed = Exclude<keyof Filter, "q">;

type Choice<T extends string> = { id: T | "any"; label: string; dot?: string };
const any = (label: string) => ({ id: "any" as const, label });
export const CHOICES: { [K in Listed]: readonly Choice<Exclude<Filter[K], "any">>[] } = {
  for: [any("همه‌ی مناسبت‌ها"), ...occasionIds.map((id) => ({ id, label: OCCASIONS[id].label }))],
  color: [any("همه‌ی رنگ‌ها"), ...colorIds.map((id) => ({ id, label: COLORS[id].label, dot: COLORS[id].swatch }))],
  price: [any("هر قیمتی"), ...(Object.keys(BUDGETS) as Budget[]).map((id) => ({ id, label: BUDGETS[id].label }))],
  kind: [any("دسته‌گل و گلدان"), ...(Object.keys(KINDS) as Kind[]).map((id) => ({ id, label: KINDS[id] }))],
  sort: [any("پیشنهاد ما"), { id: "cheap", label: "ارزان‌ترین" }, { id: "dear", label: "گران‌ترین" }],
};
export const labelOf = (key: Listed, id: string) => CHOICES[key].find((c) => c.id === id)!.label;

/** Reads the address. Anything that isn't one of the choices counts as «any». */
export function readFilter(params: URLSearchParams): Filter {
  const pick = <K extends Listed>(key: K) => (CHOICES[key].find((c) => c.id === params.get(key))?.id ?? "any") as Filter[K];
  return { q: (params.get("q") ?? "").trim().slice(0, 60), for: pick("for"), color: pick("color"), price: pick("price"), kind: pick("kind"), sort: pick("sort") };
}

export function writeFilter(f: Filter) {
  const q = new URLSearchParams(Object.entries(f).filter(([, v]) => v && v !== "any"));
  return q.size ? `?${q}` : "";
}

export function filtered(f: Filter) {
  const all = f.q ? search(f.q) : products;
  const list = all.filter((p) => (f.for === "any" || p.for.includes(f.for)) && (f.color === "any" || p.color === f.color) && (f.kind === "any" || p.kind === f.kind) && (f.price === "any" || BUDGETS[f.price].test(p.prices.m)));
  if (f.sort !== "any") return list.toSorted((a, b) => (f.sort === "cheap" ? 1 : -1) * (a.prices.m - b.prices.m));
  // The ones made for it come first.
  const o = f.for;
  return o === "any" ? list : list.toSorted((a, b) => a.for.indexOf(o) - b.for.indexOf(o));
}
