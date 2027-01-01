import { stemsIn, type StemId } from "@/data/stems";
import type { Bouquet } from "./cart";
import { image } from "./images";

/* Where every stem of a bouquet lies, drawn from photographs of single flowers.
   The same bouquet always gets the same arrangement, on the server and in the browser. */

/** In each photo: the middle of the bloom, its width, where the stem ends, all as parts of the photo, and how wide the bloom is in the bouquet. */
export const BLOOMS: Record<StemId, { at: [x: number, y: number]; width: number; foot: [x: number, y: number]; size: number }> = {
  rose: { at: [0.48, 0.36], width: 0.94, foot: [0.53, 1], size: 132 },
  dustyrose: { at: [0.5, 0.52], width: 0.95, foot: [0.5, 1.5], size: 138 },
  whiterose: { at: [0.5, 0.28], width: 0.96, foot: [0.47, 1], size: 140 },
  gardenrose: { at: [0.6, 0.14], width: 0.78, foot: [0.4, 1], size: 128 },
  ranunculus: { at: [0.5, 0.27], width: 0.96, foot: [0.88, 1], size: 120 },
  tulip: { at: [0.58, 0.09], width: 0.62, foot: [0.55, 1], size: 78 },
  poppy: { at: [0.5, 0.19], width: 0.96, foot: [0.88, 1], size: 118 },
  anemone: { at: [0.52, 0.45], width: 0.96, foot: [0.5, 1.5], size: 116 },
  peony: { at: [0.5, 0.25], width: 0.96, foot: [0.5, 1], size: 162 },
  hydrangea: { at: [0.56, 0.4], width: 0.9, foot: [0.5, 1.1], size: 182 },
  calla: { at: [0.62, 0.1], width: 0.9, foot: [0.3, 1], size: 92 },
  eucalyptus: { at: [0.45, 0.4], width: 0.9, foot: [0.33, 1], size: 150 },
};

const W = 866;
const H = 1080;
/** Where the stems are tied together. */
const TIE = { x: 426, y: 800 };
/** How far down the paper begins. */
export const PAPER_TOP = `${(168 / H) * 100}%`;
const DEG = Math.PI / 180;
const GOLDEN = 2.39996;
const two = (n: number) => Math.round(n * 100) / 100;

export type Placed = { /** Which of its kind it is, so that a stem stays itself when others join. */ key: string; id: StemId; left: string; top: string; width: string; transformOrigin: string; transform: string; zIndex: number };

function place(id: StemId, x: number, y: number, turn: number, size: number, zIndex: number): Omit<Placed, "key"> {
  const { at, width } = BLOOMS[id];
  const pic = image(`bloom/${id}`);
  const scale = size / (pic.width * width);
  return {
    id,
    left: `${two(((x - pic.width * scale * at[0]) / W) * 100)}%`,
    top: `${two(((y - pic.height * scale * at[1]) / H) * 100)}%`,
    width: `${two(((pic.width * scale) / W) * 100)}%`,
    transformOrigin: `${at[0] * 100}% ${at[1] * 100}%`,
    transform: `rotate(${two(turn)}deg)`,
    zIndex,
  };
}

/** How far a stem leans in its own photo. */
function lean(id: StemId) {
  const { at, foot } = BLOOMS[id];
  const pic = image(`bloom/${id}`);
  return Math.atan2((foot[0] - at[0]) * pic.width, (foot[1] - at[1]) * pic.height) / DEG;
}

/** The flowers taken in turns, so that no kind ends up all in one corner. Large ones go first, to the middle. */
function inTurns(stems: readonly (readonly [StemId, number])[]) {
  const queue = stems.map(([id, n]) => ({ id, n, due: 0 }));
  const total = queue.reduce((sum, q) => sum + q.n, 0);
  return Array.from({ length: total }, () => {
    queue.forEach((q) => (q.due += q.n));
    queue.sort((a, b) => b.due - a.due || BLOOMS[b.id].size - BLOOMS[a.id].size);
    queue[0].due -= total;
    return queue[0].id;
  });
}

export function arrange(bouquet: Bouquet): Placed[] {
  const stems = stemsIn(bouquet);
  const leaves = bouquet.stems.eucalyptus ?? 0;
  const flowers = inTurns(stems.filter(([id]) => id !== "eucalyptus"));
  const n = flowers.length;

  // Branches fan out behind the flowers.
  const behind = Array.from({ length: leaves }, (_, i) => {
    const side = leaves === 1 ? 0.3 : (i / (leaves - 1)) * 2 - 1;
    const angle = side * 50 * Math.min(1, 0.55 + leaves * 0.09);
    const reach = 540 - Math.abs(side) * 50 + (i % 2) * 26;
    return place("eucalyptus", TIE.x + Math.sin(angle * DEG) * reach * 0.92, TIE.y - Math.cos(angle * DEG) * reach, angle + lean("eucalyptus"), 150, 10 + i);
  });

  // Flowers fill a dome from the middle outwards, the way seeds fill a sunflower. The more there are, the wider it gets and the smaller they look.
  const spread = Math.min(1, 0.46 + n * 0.043);
  const large = n < 8 ? 1.42 : n < 14 ? 1.34 : n < 20 ? 1.2 : 1.06;
  const middle = 392 + (1 - spread) * 70;
  const front = flowers.map((id, i) => {
    const out = n === 1 ? 0 : Math.sqrt((i + 0.35) / n);
    const turn = i * GOLDEN + 0.6;
    const x = TIE.x + 286 * spread * out * Math.cos(turn);
    const y = middle + 204 * spread * out * Math.sin(turn) * (Math.sin(turn) > 0 ? 0.86 : 1);
    return place(id, x, y, (Math.atan2(x - TIE.x, TIE.y - y) / DEG) * 0.95 + lean(id), BLOOMS[id].size * large * (1 + 0.05 * Math.sin(i * 5)), 100 + Math.round(y));
  });

  const met: Partial<Record<StemId, number>> = {};
  return [...behind, ...front].map((p) => ({ ...p, key: `${p.id}-${(met[p.id] = (met[p.id] ?? 0) + 1)}` }));
}
