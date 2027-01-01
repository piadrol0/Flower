/* The pale petals of glass behind the pages, and the petal-shaped frame for a photo.
   Their colours and the frame are drawn once in the layout and shared by every shape. */

const PETAL =
  "M0 .13C0 .05 .045 .012 .12 .01C.28 0 .43 .012 .6 .012C.74 .012 .78 .06 .825 .17C.87 .29 .93 .34 .985 .385C1.005 .405 1 .43 .985 .47C.945 .57 .905 .6 .902 .69C.9 .78 .955 .83 .948 .905C.94 .97 .91 1 .84 1L.1 1C.03 1 0 .96 0 .88Z";

export function ShapeInk() {
  return (
    <svg width="0" height="0" aria-hidden className="absolute">
      <linearGradient id="petal-fill" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#fff" stopOpacity=".75" />
        <stop offset=".5" stopColor="#eccfc3" stopOpacity=".5" />
        <stop offset="1" stopColor="#eccfc3" stopOpacity=".12" />
      </linearGradient>
      <linearGradient id="petal-edge" x1="0" y1="0" x2="1" y2=".8">
        <stop stopColor="#b67a6e" stopOpacity=".1" />
        <stop offset=".3" stopColor="#b67a6e" stopOpacity=".55" />
        <stop offset=".65" stopColor="#b67a6e" stopOpacity=".16" />
        <stop offset="1" stopColor="#b67a6e" stopOpacity=".32" />
      </linearGradient>
      <clipPath id="petal" clipPathUnits="objectBoundingBox">
        <path d={PETAL} />
      </clipPath>
    </svg>
  );
}

/** `hold` is the corner that stays in view when the section has another shape than the drawing. */
export function Shapes({ box, paths, hold = "xMidYMid" }: { box: string; paths: readonly string[]; hold?: string }) {
  return (
    <svg aria-hidden className="shapes" viewBox={box} preserveAspectRatio={`${hold} slice`}>
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

/** One side of the petal frame: the blush sheet behind the photo, or the thin line around it. */
export function PetalEdge({ line = false }: { line?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 1 1" preserveAspectRatio="none" fill="none">
      <path d={PETAL} transform="translate(-.012 -.035) scale(1.03 1.03)" {...(line ? { stroke: "#b67a6e", strokeOpacity: 0.55, strokeWidth: 1.3, vectorEffect: "non-scaling-stroke" } : { fill: "#efdcd1" })} />
    </svg>
  );
}
