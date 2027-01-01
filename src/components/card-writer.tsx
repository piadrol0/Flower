"use client";

import { useId } from "react";
import { cardIds, CARDS, type CardId } from "@/data/cards";
import { OCCASIONS, type Occasion } from "@/data/occasions";
import { cart, NOTE_MAX, useCart } from "@/lib/cart";
import { number } from "@/lib/fa";
import { Photo } from "./photo";

/** The printed side of a card. */
export function CardFront({ id }: { id: CardId }) {
  const c = CARDS[id];
  if ("picture" in c) return <Photo name={c.picture} alt="" sizes="96px" />;
  return (
    <span>
      {c.words[0]}
      <br />
      {c.words[1]}
    </span>
  );
}

/** One order has one card, so every page edits the same one. */
export function CardWriter({ occasion }: { occasion: Occasion }) {
  const id = useId();
  const { note, card } = useCart();
  const left = NOTE_MAX - note.length;

  return (
    <div className="stack">
      <div className="field">
        <label htmlFor={id}>پیام شما</label>
        <textarea id={id} value={note} maxLength={NOTE_MAX} rows={3} onChange={(e) => cart.setNote(e.target.value)} placeholder="چند کلمه برای گیرنده بنویسید…" aria-describedby={`${id}-hint`} />
        <p id={`${id}-hint`} className="hint">
          {left < 40 ? `${number(left)} نویسه باقی مانده است.` : "کارت رایگان است. اگر خالی بماند، کارت بدون نوشته همراه گل می‌آید."}
        </p>
      </div>
      <ul className="chips" aria-label="پیام‌های آماده">
        {OCCASIONS[occasion].cards.map((text) => (
          <li key={text}>
            <button type="button" aria-pressed={note === text} onClick={() => cart.setNote(note === text ? "" : text)} className="chip py-1 text-start">
              {text}
            </button>
          </li>
        ))}
      </ul>
      <fieldset>
        <legend className="legend">طرح روی کارت</legend>
        <div className="flex gap-3.5 p-0.5">
          {cardIds.map((c) => (
            <label key={c} className="card-front cursor-pointer">
              <input type="radio" name={`${id}-front`} checked={card === c} onChange={() => cart.setCard(c)} aria-label={CARDS[c].name} className="sr-only" />
              <CardFront id={c} />
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
