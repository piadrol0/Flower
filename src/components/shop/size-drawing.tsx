import type { Kind, SizeId } from "@/data/products";

/* The same bouquet in three sizes. The shop hasn't measured them yet, so the drawing only compares them with each other. */

const SCALE: Record<SizeId, number> = { s: 0.68, m: 0.84, l: 1 };
const BUD = "M0 0C-4.6-1.6-6-7.4-4.3-12.6L-1.9-9.6 0-13.6 1.9-9.6 4.3-12.6C6-7.4 4.6-1.6 0 0Z";
const LEAF = "M0-5C-3.4-9-3.2-14 0-18C3.2-14 3.4-9 0-5Z";
/** How far each flower leans, and how long its stem is. */
const FLOWERS = [
  [-46, 20],
  [46, 20],
  [-23, 25],
  [23, 25],
  [0, 28],
] as const;
const FOOT: Record<Kind, string> = {
  vase: "M-8-19H8M-6.8-19-5.6-.6H5.6L6.8-19M-6-7H6",
  hand: "M0-18-7 0M0-18 0 0M0-18 7 0M0-17C-5-22-9-18-8-15S-3-14 0-17C5-22 9-18 8-15S3-14 0-17",
};

export function SizeDrawing({ size, kind }: { size: SizeId; kind: Kind }) {
  const scale = SCALE[size];
  return (
    <svg viewBox="0 0 64 64" aria-hidden fill="none" stroke="currentColor" strokeWidth={+(1.3 / scale).toFixed(2)} strokeLinecap="round" strokeLinejoin="round">
      <g transform={`translate(32 62.5) scale(${scale})`}>
        {FLOWERS.map(([angle, length]) => (
          <g key={angle} transform={`translate(0 -18) rotate(${angle})`}>
            <path d={`M0 0V-${length}`} />
            <path d={BUD} transform={`translate(0 -${length})`} />
          </g>
        ))}
        {[-68, 68].map((angle) => (
          <path key={angle} d={LEAF} transform={`translate(0 -18) rotate(${angle})`} />
        ))}
        <path d={FOOT[kind]} />
      </g>
    </svg>
  );
}
