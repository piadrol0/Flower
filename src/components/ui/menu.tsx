"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Icon } from "./icon";

type Props = {
  label: ReactNode;
  children: ReactNode;
  /** How the word that opens it looks. */
  look: "nav-link" | "pick";
  /** The page you're on is one of those inside. */
  current?: boolean;
  /** Something inside has been chosen. */
  chosen?: boolean;
  /** Opens towards the other side, for a word near the end of its row. */
  end?: boolean;
  className?: string;
};

/** A list under a word. In the menu of the site a mouse opens it by pointing at it; everywhere a press does. */
export function Menu({ label, children, look, current, chosen, end, className = "" }: Props) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [open, setOpen] = useState(false);
  const points = look === "nav-link";

  const soon = (next: boolean, wait: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(next), wait);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  return (
    <div
      ref={root}
      className={`menu ${className}`}
      onPointerEnter={(e) => points && e.pointerType === "mouse" && soon(true, 90)}
      onPointerLeave={(e) => points && e.pointerType === "mouse" && soon(false, 200)}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        setOpen(false);
        root.current?.querySelector("button")?.focus();
      }}
      onBlur={(e) => e.relatedTarget && !root.current?.contains(e.relatedTarget) && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-current={current ? "true" : undefined}
        data-on={chosen ? "" : undefined}
        className={look}
        onClick={(e) => {
          clearTimeout(timer.current);
          // The mouse has already opened it on its way here, so its press mustn't close it again.
          setOpen((points && (e.nativeEvent as PointerEvent).pointerType === "mouse") || !open);
        }}
      >
        {label}
        <Icon name="down" />
      </button>
      <div
        id={id}
        className="pop"
        data-open={open ? "" : undefined}
        data-end={end ? "" : undefined}
        onClick={(e) => {
          // A link or a button settles the matter. Boxes to tick leave the list open.
          const pressed = (e.target as HTMLElement).closest("a, button");
          if (!pressed) return;
          setOpen(false);
          if (pressed.tagName === "BUTTON") root.current?.querySelector("button")?.focus();
        }}
      >
        {children}
      </div>
    </div>
  );
}
