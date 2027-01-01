"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { OCCASIONS, occasionIds } from "@/data/occasions";
import { COLORS, colorIds, KINDS, type Kind } from "@/data/products";
import { useAccount } from "@/lib/account";
import { guidePages, instagram, shopPages, site } from "@/lib/site";
import { CartCount, useCartPanel } from "./cart-panel";
import { SearchButton } from "./search";
import { hasBuyBar } from "./tabs";
import { Icon } from "./ui/icon";
import { Logo } from "./ui/logo";
import { CloseButton, Sheet } from "./ui/sheet";

const within = (path: string, href: string) => path === href || path.startsWith(`${href}/`);

export function Header() {
  const path = usePathname();
  // The checkout keeps to itself: one way back, and nothing else to follow.
  if (path === "/checkout") return <PlainHeader />;

  const link = (href: string, label: string) => (
    <li>
      <Link href={href} aria-current={path === href ? "page" : undefined} className="nav-link">
        {label}
      </Link>
    </li>
  );

  return (
    <header className="site-head" data-over={path === "/" ? "" : undefined}>
      <div className="shell">
        <div className="flex items-center">
          <PhoneMenu />
          <HomeLink />
        </div>
        <nav aria-label="اصلی">
          <ul className="nav">
            {link("/", "خانه")}
            <Drop label="محصولات" current={within(path, "/shop")}>
              <ul>
                <li>
                  <Link href="/shop">همه‌ی محصولات</Link>
                </li>
                {(Object.keys(KINDS) as Kind[]).map((k) => (
                  <li key={k}>
                    <Link href={`/shop?kind=${k}`}>{KINDS[k]}</Link>
                  </li>
                ))}
                <li>
                  <Link href="/builder">ساخت دسته‌گل</Link>
                </li>
              </ul>
              <p>بر اساس رنگ</p>
              <ul>
                {colorIds.map((c) => (
                  <li key={c}>
                    <Link href={`/shop?color=${c}`}>
                      <span aria-hidden className="swatch" style={{ background: COLORS[c].swatch }} />
                      {COLORS[c].label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Drop>
            <Drop label="مناسبت‌ها" current={path === "/events"}>
              <ul>
                {occasionIds.map((o) => (
                  <li key={o}>
                    <Link href={`/shop?for=${o}`}>{OCCASIONS[o].label}</Link>
                  </li>
                ))}
              </ul>
              <ul>
                <li>
                  <Link href="/events">گل‌آرایی مراسم</Link>
                </li>
              </ul>
            </Drop>
            {link("/builder", "ساخت دسته‌گل")}
            {link("/about", "درباره‌ی ما")}
            {link("/contact", "تماس با ما")}
          </ul>
        </nav>
        <div className="head-tools">
          <SearchButton />
          <CartButton always={hasBuyBar(path)} />
          <span aria-hidden className="rule" />
          <AccountLink className="btn btn-small" />
        </div>
      </div>
    </header>
  );
}

function PlainHeader() {
  return (
    <header className="site-head">
      <div className="shell">
        <div className="flex items-center">
          <Link href="/shop" className="icon-btn md:hidden" aria-label="بازگشت به محصولات">
            <Icon name="forward" className="-scale-x-100" />
          </Link>
          <HomeLink />
        </div>
        <span />
        <Link href="/shop" className="more justify-self-end max-md:hidden">
          بازگشت به محصولات
          <Icon name="forward" />
        </Link>
      </div>
    </header>
  );
}

function HomeLink() {
  return (
    <Link href="/" className="logo" aria-label={`${site.name}، خانه`}>
      <Logo />
    </Link>
  );
}

/** On a phone the basket is in the bar at the foot, wherever that bar is. */
function CartButton({ always }: { always: boolean }) {
  const { open } = useCartPanel();
  return (
    <button type="button" onClick={open} className={`icon-btn ${always ? "" : "head-cart"}`}>
      <span className="sr-only">سبد خرید</span>
      <Icon name="bag" />
      <CartCount />
    </button>
  );
}

function AccountLink({ className }: { className: string }) {
  const account = useAccount();
  return (
    <Link href={account ? "/account" : "/login"} className={className}>
      {account ? "حساب من" : "ورود / ثبت‌نام"}
    </Link>
  );
}

/** A list under a word of the menu. A mouse opens it by pointing at it, a finger or a key by pressing it. */
function Drop({ label, current, children }: { label: string; current: boolean; children: ReactNode }) {
  const id = useId();
  const root = useRef<HTMLLIElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [open, setOpen] = useState(false);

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
    <li
      ref={root}
      onPointerEnter={(e) => e.pointerType === "mouse" && soon(true, 90)}
      onPointerLeave={(e) => e.pointerType === "mouse" && soon(false, 200)}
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
        className="nav-link"
        onClick={(e) => {
          clearTimeout(timer.current);
          // The mouse has already opened it on its way here, so its press mustn't close it again.
          setOpen((e.nativeEvent as PointerEvent).pointerType === "mouse" || !open);
        }}
      >
        {label}
        <Icon name="down" />
      </button>
      <div id={id} className="drop" data-open={open ? "" : undefined} onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
        {children}
      </div>
    </li>
  );
}

function PhoneMenu() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="icon-btn head-menu" aria-label="فهرست">
        <Icon name="menu" />
      </button>
      <Sheet open={open} onClose={close} side="start" title="فهرست" bare>
        <div className="sheet-body">
          <div className="sheet-head">
            <Link href="/" onClick={close} className="logo" aria-label={`${site.name}، خانه`}>
              <Logo />
            </Link>
            <CloseButton onClick={close} />
          </div>
          <div className="sheet-scroll pt-2 pb-8">
            <nav aria-label="برای چه مناسبتی؟" className="py-4">
              <p className="legend">برای چه مناسبتی؟</p>
              <ul className="chips">
                {occasionIds.map((o) => (
                  <li key={o}>
                    <Link href={`/shop?for=${o}`} onClick={close} className="chip">
                      {OCCASIONS[o].label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="صفحه‌ها">
              <ul className="border-t border-line">
                {[...shopPages, ...guidePages].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} onClick={close} aria-current={path === l.href ? "page" : undefined} className="menu-link">
                      {l.label}
                      <Icon name="next" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <a href={instagram.href} target="_blank" rel="noopener" className="more mt-4">
              <Icon name="instagram" />
              <span dir="ltr">@{instagram.handle}</span>
            </a>
          </div>
        </div>
      </Sheet>
    </>
  );
}
