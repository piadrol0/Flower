import { STEMS, stemIds, stemPhoto, type StemId } from "@/data/stems";
import { number } from "@/lib/fa";
import { Photo } from "../photo";

type Tile = { id: StemId; n: number; x: number; y: number; w: number; h: number };

/** Cuts a rectangle into one tile per flower, each about as large as its share. Always across the longer side, so no tile becomes a strip. */
function cut(items: readonly (readonly [StemId, number])[], x: number, y: number, w: number, h: number, shape: number): Tile[] {
  if (items.length === 1) return [{ id: items[0][0], n: items[0][1], x, y, w, h }];
  // Even a single stem gets a tile large enough to recognise.
  const weight = (list: typeof items) => list.reduce((sum, [, n]) => sum + n + 2, 0);
  const all = weight(items);
  let at = 1;
  while (at < items.length - 1 && weight(items.slice(0, at)) < all / 2) at++;
  const share = weight(items.slice(0, at)) / all;
  return w * shape >= h
    ? [...cut(items.slice(0, at), x, y, w * share, h, shape), ...cut(items.slice(at), x + w * share, y, w * (1 - share), h, shape)]
    : [...cut(items.slice(0, at), x, y, w, h * share, shape), ...cut(items.slice(at), x, y + h * share, w, h * (1 - share), shape)];
}

export function Board({ stems, label }: { stems: readonly (readonly [StemId, number])[]; label: string }) {
  if (!stems.length)
    return (
      <div className="board-sheet grid place-items-center rounded-[1.2rem] bg-paper/75 p-8 text-center text-lg">
        <p>{label}</p>
      </div>
    );
  const sorted = stems.toSorted((a, b) => b[1] - a[1]);
  // Always written in the same order, so a tile that changes its place glides there instead of being made anew.
  const tiles = cut(sorted, 0, 0, 100, 100, 0.95).toSorted((a, b) => stemIds.indexOf(a.id) - stemIds.indexOf(b.id));
  return (
    <div className="board-sheet" role="img" aria-label={label}>
      {tiles.map((t) => (
        <div key={t.id} className="board-tile" style={{ insetInlineStart: `${t.x}%`, top: `${t.y}%`, width: `${t.w}%`, height: `${t.h}%` }}>
          <Photo name={stemPhoto(t.id)} alt="" eager sizes="(min-width: 1024px) 40vw, 60vw" className="h-full" />
          <span aria-hidden className="absolute start-3 bottom-3 max-w-[calc(100%-1.5rem)] rounded-full bg-sheet/90 px-3 py-0.5 text-sm whitespace-nowrap text-wine max-sm:text-xs">
            {t.h > 15 && t.w > 15 ? `${number(t.n)} ${STEMS[t.id].name}` : number(t.n)}
          </span>
        </div>
      ))}
    </div>
  );
}
