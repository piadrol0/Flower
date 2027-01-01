import type { ReactNode } from "react";
import { Cut } from "./cut";
import { Shapes } from "./shapes";

/** A page with little to say: one flower, one sentence and the way on. */
export function Quiet({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <div className="quiet">
      <Shapes box="0 0 1440 760" paths={["M-40 -40L700 -40C820 120 800 380 690 520C560 680 240 690 -40 640Z"]} hold="xMinYMin" />
      <div className="page-flower">
        <Cut name="cut/hang" first sizes="(min-width: 64rem) 32rem, 20rem" className="quiet-flower" />
      </div>
      <div className="shell">
        <h1 className="t-1">{title}</h1>
        <p className="lede mt-3 max-w-[40ch]">{text}</p>
        <div className="mt-8 flex flex-wrap gap-3">{children}</div>
      </div>
    </div>
  );
}
