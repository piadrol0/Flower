"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { Icon } from "./icon";

type Props = {
  open: boolean;
  onClose: () => void;
  /** Where it comes from: the two sides, above, below, the middle, or all over the page. */
  side: "start" | "end" | "top" | "bottom" | "middle" | "full";
  title: string;
  /** Without a line for the title. Whatever is inside names itself and brings its own way out. */
  bare?: boolean;
  /** Stays at the foot while the rest scrolls. */
  foot?: ReactNode;
  children: ReactNode;
};

/** A panel over the page. The browser's own dialog keeps the focus inside and closes on Escape. */
export function Sheet({ open, onClose, side, title, bare = false, foot, children }: Props) {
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
        children
      ) : (
        <div className="sheet-body">
          <div className="sheet-head">
            <h2>{title}</h2>
            <CloseButton onClick={onClose} />
          </div>
          <div className="sheet-scroll">{children}</div>
          {foot && <div className="sheet-foot">{foot}</div>}
        </div>
      )}
    </dialog>
  );
}

export function CloseButton({ onClick, className = "" }: { onClick: () => void; className?: string }) {
  return (
    <button type="button" onClick={onClick} className={`icon-btn ${className}`} aria-label="بستن">
      <Icon name="close" />
    </button>
  );
}
