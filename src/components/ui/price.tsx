"use client";

import Counter from "@/components/reactbits/counter";

const roll = { locale: "fa-IR", duration: 0.7, bounce: 0, intro: false, motionBlur: false, tabular: false, fontWeight: "inherit", fontSize: "inherit" } as const;

export const RollingNumber = ({ value }: { value: number }) => <Counter value={value} {...roll} />;

/** A total that rolls to its new value. Prices that never change are plain text. */
export function RollingPrice({ value, className = "" }: { value: number; className?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-1.5 whitespace-nowrap ${className}`}>
      <RollingNumber value={value} />
      <span className="text-[0.72em] font-medium">تومان</span>
    </span>
  );
}
