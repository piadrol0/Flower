"use client";

import Link from "next/link";
import { useEffect } from "react";
import { photos, product } from "@/data/products";
import { markSeen, useSeen } from "@/lib/seen";
import { Photo } from "../photo";

/** The way back to a bouquet you were looking at. Nothing is shown until there is one. */
export function SeenRow({ title = "تازه دیده‌اید", except, onLeave, small = false }: { title?: string; except?: string; onLeave?: () => void; small?: boolean }) {
  const slugs = useSeen().filter((s) => s !== except);
  if (!slugs.length) return null;
  return (
    <section aria-label={title} className="fresh">
      <h2 className={small ? "font-normal text-soft" : "t-3"}>{title}</h2>
      <ul className={`seen ${small ? "mt-1 gap-2.5!" : "mt-4"}`}>
        {slugs.map((s) => {
          const p = product(s)!;
          return (
            <li key={s}>
              <Link href={`/shop/${s}`} onClick={onLeave}>
                <Photo name={photos(s)[0]} alt="" sizes="96px" />
                <span className="mt-1.5 block truncate text-sm">{p.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Put on a bouquet's page, so it's remembered here. */
export function Seen({ slug }: { slug: string }) {
  useEffect(() => markSeen(slug), [slug]);
  return null;
}
