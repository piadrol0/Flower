import { number } from "@/lib/fa";

/** Things that happen one after the other. */
export function Steps({ items, className = "" }: { items: readonly { title: string; text: string }[]; className?: string }) {
  return (
    <ol className={`in-order ${className}`}>
      {items.map((s, i) => (
        <li key={s.title}>
          <span aria-hidden>{number(i + 1)}</span>
          <div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
