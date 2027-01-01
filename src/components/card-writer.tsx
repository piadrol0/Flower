"use client";

import { useId } from "react";
import { cardIds, CARDS, type CardId } from "@/data/cards";
import { OCCASIONS, type Occasion } from "@/data/occasions";
import { cart, NOTE_MAX, useCart } from "@/lib/cart";
import { number } from "@/lib/fa";
import { Photo } from "./photo";
import { Bud } from "./ui/logo";

/** The printed side of a card. */
export function CardFront({ id, sizes }: { id: CardId; sizes: string }) {
  const c = CARDS[id];
  if ("picture" in c) return <Photo name={c.picture} alt="" sizes={sizes} />;
  return (
    <span className="card-words">
      {c.words.map((w) => (
        <span key={w} className="block">
          {w}
        </span>
      ))}
    </span>
  );
}

/** The card is written on the card itself. One order has one card, so every page edits the same one. */
export function CardWriter({ occasion, large = false }: { occasion: Occasion; large?: boolean }) {
  const id = useId();
  const { note, card } = useCart();
  const left = NOTE_MAX - note.length;

  return (
    <div>
      <fieldset>
        <legend className={large ? "font-medium text-wine" : "sr-only"}>طرح کارت</legend>
        <div className={`grid grid-cols-3 ${large ? "mt-3 max-w-120 gap-4 px-1" : "max-w-72 gap-3 p-1"}`}>
          {cardIds.map((c) => (
            <label key={c} className="card-front">
              <input type="radio" name={`${id}-front`} checked={card === c} onChange={() => cart.setCard(c)} className="sr-only" />
              <span className="sr-only">{CARDS[c].name}</span>
              <CardFront id={c} sizes={large ? "160px" : "96px"} />
            </label>
          ))}
        </div>
      </fieldset>
      <div className={`card-paper ${large ? "mt-6" : "mt-4"}`}>
        <Bud className="size-5 text-mark" />
        <label htmlFor={id} className="sr-only">
          متن کارت
        </label>
        <textarea
          id={id}
          value={note}
          maxLength={NOTE_MAX}
          rows={3}
          onChange={(e) => cart.setNote(e.target.value)}
          placeholder="پیامتان را اینجا بنویسید. اگر خالی بماند، کارت بدون نوشته همراه گل می‌آید."
          aria-describedby={`${id}-left`}
          className="block w-full resize-none bg-transparent text-lg leading-loose text-wine outline-none placeholder:text-soft"
        />
        <p id={`${id}-left`} className="text-end text-sm text-soft">
          {left < 40 ? `${number(left)} نویسه باقی مانده` : `تا ${number(NOTE_MAX)} نویسه`}
        </p>
      </div>
      <ul className="mt-3 flex flex-wrap gap-2" aria-label="پیام‌های آماده">
        {OCCASIONS[occasion].cards.map((text) => (
          <li key={text}>
            <button type="button" aria-pressed={note === text} onClick={() => cart.setNote(note === text ? "" : text)} className="chip text-start text-[0.95rem]">
              {text}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
