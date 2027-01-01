import type { PictureName } from "@/lib/images";

/* The fronts of the card. What's written inside is the customer's own. */

export const CARDS = {
  botanic: { name: "گل نقاشی", picture: "card/botanic" },
  birthday: { name: "تولدت مبارک", words: ["تولدت", "مبارک"] },
  peony: { name: "صدتومانی", picture: "card/peony" },
} as const satisfies Record<string, { name: string; picture: PictureName } | { name: string; words: readonly [string, string] }>;

export type CardId = keyof typeof CARDS;
export const cardIds = Object.keys(CARDS) as CardId[];
export const isCard = (id: unknown): id is CardId => typeof id === "string" && Object.hasOwn(CARDS, id);
