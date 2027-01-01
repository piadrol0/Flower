import { number } from "@/lib/fa";
import { Icon } from "./icon";

type Props = {
  value: number;
  min?: number;
  max: number;
  onStep: (by: 1 | -1) => void;
  /** What's being counted, for whoever can't see it. */
  of: string;
  /** Without a frame, under a flower or beside it. */
  bare?: boolean;
};

/** How many. Plus comes first, on the right. */
export function Stepper({ value, min = 1, max, onStep, of, bare = false }: Props) {
  return (
    <div role="group" aria-label={`تعداد ${of}`} className={bare ? "count" : "stepper"}>
      <button type="button" disabled={value >= max} onClick={() => onStep(1)} aria-label={`یکی بیشتر، ${of}`}>
        <Icon name="plus" />
      </button>
      <output data-none={value ? undefined : ""}>{number(value)}</output>
      <button type="button" disabled={value <= min} onClick={() => onStep(-1)} aria-label={`یکی کمتر، ${of}`}>
        <Icon name="minus" />
      </button>
    </div>
  );
}
