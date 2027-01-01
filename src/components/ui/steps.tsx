import { number } from "@/lib/fa";

/** Things that happen one after the other. */
export function Steps({ items, className = "grid gap-8" }: { items: readonly { title: string; text: string }[]; className?: string }) {
  return (
    <ol className={className}>
      {items.map((s, i) => (
        <li key={s.title} className="flex gap-5">
          <span aria-hidden className="step-mark">
            {number(i + 1)}
          </span>
          <div className="pt-1">
            <h3 className="t-3">{s.title}</h3>
            <p className="mt-1 max-w-[46ch] text-soft">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
