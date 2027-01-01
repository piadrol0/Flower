import type { ReactNode } from "react";
import { Icon } from "./icon";

/** Something that can wait, behind one line that says what it is. */
export function Fold({ title, open, children }: { title: string; open?: boolean; children: ReactNode }) {
  return (
    <details className="fold" open={open}>
      <summary>
        {title}
        <Icon name="down" />
      </summary>
      <div>{children}</div>
    </details>
  );
}
