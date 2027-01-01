"use client";

import { Flower, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { OCCASIONS, occasionIds } from "@/data/occasions";
import { instagram, more, nav, site } from "@/lib/site";
import { CartButton } from "./cart-panel";
import { FavouritesLink } from "./favourite";
import { SearchButton } from "./search";
import { ShopMenu } from "./shop-menu";
import { Logo } from "./ui/logo";
import { Sheet } from "./ui/sheet";

const here = (path: string, href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));

export function Header() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div ref={sentinel} aria-hidden className="absolute top-0 h-6 w-px" />
      <header className="site-head" data-scrolled={scrolled || undefined}>
        <div className="shell head-bar">
          <button type="button" onClick={() => setMenu(true)} className="icon-btn -ms-2.5 lg:hidden" aria-label="فهرست">
            <Menu className="size-6" strokeWidth={1.5} aria-hidden />
          </button>
          <Link href="/shop" className="btn max-lg:hidden lg:max-xl:px-5">
            سفارش گل
            <Flower aria-hidden />
          </Link>
          <nav aria-label="بخش‌های فروشگاه" className="max-lg:hidden">
            <ul className="nav">
              {nav.map((l) =>
                l.href === "/shop" ? (
                  <ShopMenu key={l.href} label={l.label} current={here(path, l.href)} />
                ) : (
                  <li key={l.href}>
                    <Link href={l.href} aria-current={here(path, l.href) ? "page" : undefined} className="nav-link">
                      {l.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <div className="flex items-center lg:ms-auto lg:gap-1.5">
            <SearchButton />
            <span className="max-lg:hidden">
              <FavouritesLink />
            </span>
            <CartButton />
          </div>
          <Link href="/" aria-label={`${site.name}، صفحه‌ی اصلی`} className="rounded-2xl text-wine max-lg:ms-auto">
            <Logo className="h-10 w-auto lg:h-12.5" buds="fill-[#c07a72]" />
          </Link>
        </div>
      </header>

      <Sheet open={menu} onClose={() => setMenu(false)} side="start" title="فهرست">
        <div className="grow overflow-y-auto overscroll-contain px-6 pt-1 pb-8">
          <nav aria-label="فهرست اصلی">
            <ul>
              {[...nav, ...more, { href: "/favourites", label: "علاقه‌مندی‌ها" }].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setMenu(false)}
                    aria-current={here(path, l.href) ? "page" : undefined}
                    className="block border-b border-line py-2.5 text-xl transition-colors hover:text-berry aria-[current=page]:text-berry"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="گل بر اساس مناسبت" className="mt-8">
            <p className="text-soft">گل برای</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {occasionIds.map((o) => (
                <li key={o}>
                  <Link href={`/shop?for=${o}`} onClick={() => setMenu(false)} className="chip">
                    {OCCASIONS[o].label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <a href={instagram.href} target="_blank" rel="noopener" className="link mt-8 inline-block">
            اینستاگرام لوتو
          </a>
        </div>
      </Sheet>
    </>
  );
}
