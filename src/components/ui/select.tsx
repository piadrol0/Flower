"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";

type Option<T extends string> = { id: T; label: string; said?: string; dot?: string };

type Props<T extends string> = {
  label: string;
  value: T;
  options: readonly Option<T>[];
  onChange: (id: T) => void;
};

/** A word in a sentence that can be changed. Behaves like a select for keyboards and screen readers. */
export function WordSelect<T extends string>({ label, value, options, onChange }: Props<T>) {
  const id = useId();
  const root = useRef<HTMLSpanElement>(null);
  const list = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);
  const current = Math.max(
    0,
    options.findIndex((o) => o.id === value),
  );
  const [active, setActive] = useState(current);

  // Near the foot of the screen the list opens upwards, and near its edge it is moved back in.
  useLayoutEffect(() => {
    const box = list.current;
    const from = root.current;
    if (!open || !box || !from) return;
    box.style.marginInlineStart = "";
    const line = from.getBoundingClientRect();
    const height = box.offsetHeight + 20;
    box.toggleAttribute("data-up", line.bottom + height > window.innerHeight && line.top - height > 0);
    const { left } = box.getBoundingClientRect();
    if (left < 12) box.style.marginInlineStart = `${left - 12}px`;
  }, [open]);

  useLayoutEffect(() => {
    if (open) document.getElementById(`${id}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [open, active, id]);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const show = () => {
    setActive(current);
    setOpen(true);
  };
  const pick = (i: number) => {
    onChange(options[i].id);
    setOpen(false);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const last = options.length - 1;
    const move = { ArrowDown: Math.min(active + 1, last), ArrowUp: Math.max(active - 1, 0), Home: 0, End: last }[e.key];
    if (move !== undefined) {
      e.preventDefault();
      if (open) setActive(move);
      else show();
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (open) pick(active);
      else show();
    } else if (e.key === "Escape" && open) {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === "Tab") setOpen(false);
  };

  const chosen = options[current];
  return (
    <span ref={root} className="relative inline-block">
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        aria-label={label}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className="word"
      >
        {chosen.said ?? chosen.label}
        <ChevronDown aria-hidden />
      </button>
      <span ref={list} role="listbox" id={`${id}-list`} aria-label={label} data-open={open || undefined} className="word-list">
        {options.map((o, i) => (
          <span key={o.id} id={`${id}-${i}`} role="option" aria-selected={i === current} data-active={i === active || undefined} onPointerEnter={() => setActive(i)} onClick={() => pick(i)} className="word-option">
            {o.dot && <span aria-hidden className="dot" style={{ background: o.dot }} />}
            {o.label}
          </span>
        ))}
      </span>
    </span>
  );
}
