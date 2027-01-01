import { useId } from "react";
import { site } from "@/lib/site";

/* The lotus: seven petals that open from one point, each cut back where the next one lies over it. */

const PETAL = "M50 0C60 13 100 48 100 98C100 138 72 158 50 170C28 158 0 138 0 98C0 48 40 13 50 0Z";
const FAN = [
  [-78, 0.66],
  [78, 0.66],
  [-54, 0.82],
  [54, 0.82],
  [-28, 0.95],
  [28, 0.95],
  [0, 1.04],
] as const;

const THIN = "M50 0C66 34 86 64 86 104C86 138 70 160 50 170C30 160 14 138 14 104C14 64 34 34 50 0Z";
const VEINS = "M50 44V150M50 62C40 84 34 112 40 146M50 62C60 84 66 112 60 146";
const WIDE_FAN = [
  [-92, 0.62],
  [92, 0.62],
  [-70, 0.8],
  [70, 0.8],
  [-47, 0.93],
  [47, 0.93],
  [-23, 1.03],
  [23, 1.03],
  [0, 1.1],
] as const;

const turned = (angle: number, size: number) => `translate(60 84) rotate(${angle}) scale(${+(0.43 * size).toFixed(4)}) translate(-50 -170)`;

export function Lotus({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 120 92" aria-hidden className={className} fill="currentColor">
      {FAN.map(([angle, size], i) => (
        <g key={angle}>
          <mask id={`${id}${i}`} maskUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="130">
            <rect x="-20" y="-20" width="160" height="130" fill="#fff" />
            {FAN.slice(i + 1).map(([a, s]) => (
              <path key={a} d={PETAL} transform={turned(a, s)} fill="#000" stroke="#000" strokeWidth={+(12 / s).toFixed(2)} />
            ))}
          </mask>
          <g mask={`url(#${id}${i})`}>
            <path d={PETAL} transform={turned(angle, size)} />
          </g>
        </g>
      ))}
    </svg>
  );
}

/** The same flower as a fine drawing, for the corner of a calm area. */
export function LotusLines() {
  const id = useId();
  return (
    <svg viewBox="-20 -10 160 110" aria-hidden className="line-lotus" fill="none" stroke="currentColor">
      {WIDE_FAN.map(([angle, size], i) => (
        <g key={angle}>
          <mask id={`${id}${i}`} maskUnits="userSpaceOnUse" x="-40" y="-40" width="200" height="170">
            <rect x="-40" y="-40" width="200" height="170" fill="#fff" stroke="none" />
            {WIDE_FAN.slice(i + 1).map(([a, s]) => (
              <path key={a} d={THIN} transform={turned(a, s)} fill="#000" stroke="none" />
            ))}
          </mask>
          <g mask={`url(#${id}${i})`}>
            <path d={THIN} transform={turned(angle, size)} vectorEffect="non-scaling-stroke" />
            <path d={VEINS} transform={turned(angle, size)} vectorEffect="non-scaling-stroke" strokeWidth={0.7} opacity={0.6} />
          </g>
        </g>
      ))}
    </svg>
  );
}

export function Logo() {
  return (
    <>
      <Lotus />
      <span>{site.name}</span>
    </>
  );
}
