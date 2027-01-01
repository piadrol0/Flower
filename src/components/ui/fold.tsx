import { Plus } from "lucide-react";
import type { ReactNode } from "react";

/** Something that can wait, behind one line that says what it is and, if there's anything to say, what's in it now. */
export function Fold({ title, now, open, children }: { title: string; now?: ReactNode; open?: boolean; children: ReactNode }) {
  return (
    <details className="fold" open={open}>
      <summary>
        <span className="shrink-0 font-medium text-wine">{title}</span>
        {now && <span className="min-w-0 truncate text-[0.95rem] text-soft">{now}</span>}
        <Plus aria-hidden className="fold-mark size-5" strokeWidth={1.4} />
      </summary>
      <div className="pt-1 pb-6">{children}</div>
    </details>
  );
}
