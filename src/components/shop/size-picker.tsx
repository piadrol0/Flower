"use client";

import { SIZES, sizeIds, type Product, type SizeId } from "@/data/products";
import { number } from "@/lib/fa";

export function SizePicker({ product, size, onSize, name = "size" }: { product: Product; size: SizeId; onSize: (size: SizeId) => void; name?: string }) {
  return (
    <fieldset className="min-w-0">
      <legend className="float-start font-medium text-wine">اندازه</legend>
      <p aria-live="polite" className="text-end text-soft">
        {product.sizeNotes?.[size] ?? SIZES[size].note}
      </p>
      <div className="options clear-both mt-3">
        {sizeIds.map((id) => (
          <label key={id} className="option">
            <input type="radio" name={name} value={id} checked={size === id} onChange={() => onSize(id)} className="sr-only" />
            {SIZES[id].label}
            <small>
              {number(product.prices[id])}
              <span className="sr-only"> تومان</span>
            </small>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
