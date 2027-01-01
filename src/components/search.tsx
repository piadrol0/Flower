"use client";

import Form from "next/form";
import Link from "next/link";
import { useDeferredValue, useState } from "react";
import { OCCASIONS, occasionIds } from "@/data/occasions";
import { photos, product, type Product } from "@/data/products";
import { number } from "@/lib/fa";
import { plain, search } from "@/lib/search";
import { useSeen } from "@/lib/seen";
import { Photo } from "./photo";
import { Icon } from "./ui/icon";
import { CloseButton, Sheet } from "./ui/sheet";

const SHOWN = 6;
const IDEAS = ["nasim", "delbar", "shahrivar", "aram", "pegah", "nazanin"];

export function SearchButton() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="icon-btn" aria-label="جست‌وجو">
        <Icon name="search" />
      </button>
      <Sheet open={open} onClose={close} side="top" title="جست‌وجو" bare>
        {open && <Results onLeave={close} />}
      </Sheet>
    </>
  );
}

function Results({ onLeave }: { onLeave: () => void }) {
  const [query, setQuery] = useState("");
  const asked = useDeferredValue(query.trim());
  const found = search(asked);
  const seen = useSeen();
  const list = asked ? found.slice(0, SHOWN) : [...new Set([...seen, ...IDEAS])].slice(0, SHOWN).map((s) => product(s)!);
  const says = !asked ? (seen.length ? "آخرین‌هایی که دیده‌اید و چند پیشنهاد" : "چند پیشنهاد") : found.length ? `${number(found.length)} محصول برای «${asked}»` : `چیزی برای «${asked}» پیدا نشد. نام یک گل یا رنگ را امتحان کنید.`;

  return (
    <div className="shell">
      <Form action="/shop" role="search" onSubmit={onLeave} className="search-box">
        <Icon name="search" />
        <input type="search" name="q" autoFocus autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="نام گل، رنگ یا مناسبت را بنویسید" aria-label="جست‌وجو" />
        <CloseButton onClick={onLeave} />
      </Form>
      <div className="search-results" data-asked={asked ? "" : undefined}>
        <div>
          <p className="small mb-2 text-soft" aria-live="polite">
            {says}
          </p>
          <ul className="found">
            {list.map((p) => (
              <li key={p.slug}>
                <Link href={`/shop/${p.slug}`} onClick={onLeave} className="search-row">
                  <Photo name={photos(p.slug)[0]} alt="" eager sizes="64px" />
                  <span className="min-w-0">
                    <span className="block leading-relaxed font-semibold text-wine">{p.name}</span>
                    <span className="small block truncate text-soft">
                      <Marked text={p.kindOf} word={asked} />
                    </span>
                  </span>
                  <Price of={p} />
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
        </div>
        <nav aria-label="گل بر اساس مناسبت" className="search-ways">
          <p className="small mb-3 text-soft">بر اساس مناسبت</p>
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
      </div>
    </div>
  );
}

const Price = ({ of }: { of: Product }) => (
  <span className="small">
    {number(of.prices.m)}
    <span className="sr-only"> تومان</span>
  </span>
);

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
