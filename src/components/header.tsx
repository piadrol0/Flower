"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { OCCASIONS, occasionIds } from "@/data/occasions";
import { COLORS, colorIds, KINDS, kindIds } from "@/data/products";
import { useAccount } from "@/lib/account";
import { guidePages, instagram, shopPages, site } from "@/lib/site";
import { CartCount, useCartPanel } from "./cart-panel";
import { SearchButton } from "./search";
import { buyBar } from "./tabs";
import { Icon } from "./ui/icon";
import { Logo } from "./ui/logo";
import { Menu } from "./ui/menu";
import { CloseButton, Sheet } from "./ui/sheet";

const within = (path: string, href: string) => path === href || path.startsWith(`${href}/`);

const onScroll = (fn: () => void) => {
  window.addEventListener("scroll", fn, { passive: true });
  return () => window.removeEventListener("scroll", fn);
};
/** A line under the header, once the page has moved beneath it. */
const useStuck = () =>
  useSyncExternalStore(
    onScroll,
    () => window.scrollY > 8,
    () => false,
  );

function Bar({ children }: { children: ReactNode }) {
  return (
    <header className="site-head" data-stuck={useStuck() ? "" : undefined}>
      <div className="shell">{children}</div>
    </header>
  );
}

export function Header() {
  const path = usePathname();
  // The checkout keeps to itself: one way back, and nothing else to follow.
  if (path === "/checkout")
    return (
      <Bar>
        <HomeLink />
        <Link href="/shop" className="more ms-auto">
          بازگشت به محصولات
          <Icon name="forward" />
        </Link>
      </Bar>
    );

  const link = (href: string, label: string) => (
    <li>
      <Link href={href} aria-current={path === href ? "page" : undefined} className="nav-link">
        {label}
      </Link>
    </li>
  );

  return (
    <Bar>
      <PhoneMenu />
      <HomeLink />
      <nav aria-label="اصلی">
        <ul className="nav">
          {link("/", "خانه")}
          <li>
            <Menu label="محصولات" look="nav-link" current={within(path, "/shop")}>
              <ul>
                <li>
                  <Link href="/shop">همه‌ی محصولات</Link>
                </li>
                {kindIds.map((k) => (
                  <li key={k}>
                    <Link href={`/shop?kind=${k}`}>{KINDS[k]}</Link>
                  </li>
                ))}
              </ul>
              <ul aria-label="بر اساس رنگ">
                {colorIds.map((c) => (
                  <li key={c}>
                    <Link href={`/shop?color=${c}`}>
                      <span aria-hidden className="swatch" style={{ background: COLORS[c].swatch }} />
                      {COLORS[c].label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Menu>
          </li>
          <li>
            <Menu label="مناسبت‌ها" look="nav-link" current={path === "/events"}>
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
            </Menu>
          </li>
          {link("/builder", "ساخت دسته‌گل")}
          {link("/about", "درباره‌ی ما")}
          {link("/contact", "تماس با ما")}
        </ul>
      </nav>
      <div className="head-tools">
        <SearchButton />
        <AccountLink />
        <CartButton bar={buyBar(path)} />
      </div>
    </Bar>
  );
}

function HomeLink() {
  return (
    <Link href="/" className="logo" aria-label={`${site.name}، خانه`}>
      <Logo />
    </Link>
  );
}

/** Where a page has a bar of its own to buy with, the basket moves from the foot of the screen to here. */
function CartButton({ bar }: { bar: ReturnType<typeof buyBar> }) {
  const { open } = useCartPanel();
  return (
    <button type="button" onClick={open} className="bag-btn" data-small={bar}>
      <Icon name="bag" />
      <span className="word">سبد خرید</span>
      <CartCount />
    </button>
  );
}

function AccountLink() {
  const account = useAccount();
  return <Link href={account ? "/account" : "/login"}>{account ? "حساب من" : "ورود"}</Link>;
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
          <div className="sheet-scroll">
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
            <nav aria-label="صفحه‌ها" className="mt-2 border-t border-line">
              <ul>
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
