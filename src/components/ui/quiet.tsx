import type { ReactNode } from "react";
import { Lotus } from "./logo";

/** A page with nothing to show yet, and where to go from here. */
export function Quiet({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <section className="shell grid min-h-[62svh] place-content-center justify-items-center py-16 text-center">
      <Lotus className="mb-4 w-14 text-dusty" />
      <h1>{title}</h1>
      <p className="mt-2 mb-8 max-w-[46ch] text-soft">{text}</p>
      <div className="flex flex-wrap justify-center gap-3">{children}</div>
    </section>
  );
}
