"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { dismissToast, useToast } from "@/lib/toast";
import { useCartPanel } from "../cart-panel";

const STAY = 5000;

export function Toaster() {
  const now = useToast();
  const { open } = useCartPanel();
  const [held, setHeld] = useState(false);
  const act = now?.action;

  useEffect(() => {
    if (!now || held) return;
    const t = setTimeout(dismissToast, STAY);
    return () => clearTimeout(t);
  }, [now, held]);

  const press = () => {
    dismissToast();
    if (act === "cart") open();
    else if (act && "run" in act) act.run();
  };

  return (
    <>
      <p role="status" className="sr-only">
        {now?.text}
      </p>
      <div className="toast" data-open={now ? "" : undefined} onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
        <p aria-hidden className={act ? "" : "py-1.5 pe-3"}>
          {now?.text}
        </p>
        {act &&
          (typeof act === "object" && "href" in act ? (
            <Link href={act.href} onClick={press}>
              {act.label}
            </Link>
          ) : (
            <button type="button" onClick={press}>
              {act === "cart" ? "دیدن سبد" : act.label}
            </button>
          ))}
      </div>
    </>
  );
}
