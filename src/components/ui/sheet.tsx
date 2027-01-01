"use client";

import { X } from "lucide-react";
import { useLayoutEffect, useRef, type ReactNode } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  /** Beside the page, in the middle of it, or all over it. On a phone all but the last come up from below. */
  side: "start" | "end" | "middle" | "full";
  title: string;
  /** Without a line for the title. Whatever is inside names itself. */
  bare?: boolean;
  children: ReactNode;
};

/** A panel over the page. The browser's own dialog keeps the focus inside and closes on Escape. */
export function Sheet({ open, onClose, side, title, bare = false, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  // Before the effects of whatever is inside, so that it can already measure and scroll itself.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !open) return;
    if (!el.open) el.showModal();
    const page = document.documentElement;
    page.style.overflow = "hidden";
    return () => {
      el.close();
      page.style.overflow = "";
    };
  }, [open]);

  const close = (
    <button type="button" onClick={onClose} className={`round ${bare ? "round-photo absolute end-4 top-4 z-10" : ""}`} aria-label="بستن">
      <X aria-hidden />
    </button>
  );

  return (
    <dialog
      ref={ref}
      data-side={side}
      aria-label={title}
      className="sheet"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {bare ? (
        <>
          {children}
          {close}
        </>
      ) : (
        <div className="flex h-full max-h-[inherit] flex-col">
          <div className="flex items-center justify-between gap-4 px-6 pt-5 pb-3">
            <h2 className="text-[1.65rem]">{title}</h2>
            {close}
          </div>
          {children}
        </div>
      )}
    </dialog>
  );
}
