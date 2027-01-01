import Link from "next/link";
import { Fragment } from "react";
import { Icon } from "./icon";

/** The way back up. The last one is where you are. */
export function Crumbs({ path, here }: { path?: readonly { href: string; label: string }[]; here: string }) {
  return (
    <nav aria-label="مسیر" className="crumbs">
      <ol>
        {[{ href: "/", label: "خانه" }, ...(path ?? [])].map((p) => (
          <Fragment key={p.href}>
            <li>
              <Link href={p.href}>{p.label}</Link>
              <Icon name="next" />
            </li>
          </Fragment>
        ))}
        <li aria-current="page">{here}</li>
      </ol>
    </nav>
  );
}
