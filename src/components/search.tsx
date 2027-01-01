"use client";

import Form from "next/form";
import Link from "next/link";
import { useDeferredValue, useState } from "react";
import { OCCASIONS, occasionIds } from "@/data/occasions";
import { inShop, photos, product, products } from "@/data/products";
import { money, number } from "@/lib/fa";
import { plain, search } from "@/lib/search";
import { useSeen } from "@/lib/seen";
import { Photo } from "./photo";
import { Icon } from "./ui/icon";
import { Sheet } from "./ui/sheet";

const SHOWN = 6;

export function SearchButton() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="icon-btn" aria-label="جست‌وجو">
        <Icon name="search" />
      </button>
      <Sheet open={open} onClose={close} side="end" title="جست‌وجو">
        {open && <Results onLeave={close} />}
      </Sheet>
    </>
  );
}

function Results({ onLeave }: { onLeave: () => void }) {
  const [query, setQuery] = useState("");
  const asked = useDeferredValue(query.trim());
  const found = search(asked);
  const seen = useSeen().filter(inShop);
  const list = found.length ? found.slice(0, SHOWN) : [...new Set([...seen, ...products.map((p) => p.slug)])].slice(0, 4).map((s) => product(s)!);
  const says = !asked ? (seen.length ? "آخرین‌هایی که دیده‌اید و چند پیشنهاد" : "چند پیشنهاد") : found.length ? `${number(found.length)} محصول برای «${asked}»` : `برای «${asked}» گلی پیدا نشد. این‌ها را ببینید:`;

  return (
    <>
      <Form action="/shop" role="search" onSubmit={onLeave} className="search-box">
        <Icon name="search" />
        <input type="search" name="q" autoFocus autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="نام گل، رنگ یا مناسبت" aria-label="جست‌وجوی گل" />
      </Form>
      {!asked && (
        <nav aria-label="گل بر اساس مناسبت" className="mt-4">
          <ul className="chips">
            {occasionIds.map((o) => (
              <li key={o}>
                <Link href={`/shop?for=${o}`} onClick={onLeave} className="chip">
                  {OCCASIONS[o].label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <p className="note mt-6" role="status">
        {says}
      </p>
      <ul>
        {list.map((p) => (
          <li key={p.slug}>
            <Link href={`/shop/${p.slug}`} onClick={onLeave} className="found">
              <Photo name={photos(p.slug)[0]} alt="" eager sizes="64px" />
              <span className="min-w-0">
                <b>{p.name}</b>
                <span className="note block truncate">
                  <Marked text={p.kindOf} word={asked} />
                </span>
              </span>
              <span className="note">{`از ${money(p.prices.s)}`}</span>
            </Link>
          </li>
        ))}
      </ul>
      {found.length > SHOWN && (
        <Link href={`/shop?q=${encodeURIComponent(asked)}`} onClick={onLeave} className="more mt-2">
          {`دیدن هر ${number(found.length)} محصول`}
          <Icon name="forward" />
        </Link>
      )}
    </>
  );
}

/** The word that was typed, where it begins a word of the text. */
function Marked({ text, word }: { text: string; word: string }) {
  const first = plain(word).split(" ")[0];
  const at = first ? ` ${text}`.search(new RegExp(`(?<=[\\s\\u200c])${first.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`)) - 1 : -1;
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <mark>{text.slice(at, at + first.length)}</mark>
      {text.slice(at + first.length)}
    </>
  );
}
