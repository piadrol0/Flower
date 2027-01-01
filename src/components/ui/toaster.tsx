"use client";

import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { dismissToast, useToast, type Toast } from "@/lib/toast";
import { useCartPanel } from "../cart-panel";
import { Photo } from "../photo";

const STAY = 5000;

export function Toaster() {
  const now = useToast();
  const { open } = useCartPanel();
  // The words stay while the bar fades out.
  const [last, setLast] = useState<Toast | null>(null);
  const [held, setHeld] = useState(false);
  if (now && now !== last) setLast(now);

  useEffect(() => {
    if (!now || held) return;
    const t = setTimeout(dismissToast, STAY);
    return () => clearTimeout(t);
  }, [now, held]);

  return (
    <>
      <p role="status" className="sr-only">
        {now?.text}
      </p>
      <div className="toast on-wine" data-open={now ? "" : undefined} onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
        {last?.picture && <Photo name={last.picture} alt="" sizes="48px" className="size-12 shrink-0 rounded-[1.05rem]" />}
        <p className="min-w-0 grow leading-relaxed">{last?.text}</p>
        {last?.cart && (
          <button
            type="button"
            className="btn btn-line btn-small shrink-0"
            onClick={() => {
              dismissToast();
              open();
            }}
          >
            دیدن سبد
          </button>
        )}
        <button type="button" onClick={dismissToast} className="icon-btn size-10 shrink-0" aria-label="بستن پیام">
          <X className="size-4" aria-hidden />
        </button>
      </div>
    </>
  );
}
