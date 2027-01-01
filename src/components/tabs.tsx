"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAccount } from "@/lib/account";
import { CartCount, useCartPanel } from "./cart-panel";
import { Icon, type IconName } from "./ui/icon";

/** Pages with a bar of their own at the foot of a phone, to buy with. */
export const hasBuyBar = (path: string) => path === "/builder" || path.startsWith("/shop/");

/** The bar at the foot of a phone, with the basket in it. */
export function Tabs() {
  const path = usePathname();
  const { open } = useCartPanel();
  const account = useAccount();
  if (path === "/checkout" || hasBuyBar(path)) return null;

  const tab = (href: string, label: string, icon: IconName) => (
    <Link href={href} aria-current={path === href || (href !== "/" && path.startsWith(`${href}/`)) ? "page" : undefined}>
      <Icon name={icon} />
      {label}
    </Link>
  );

  return (
    <nav aria-label="میان‌بر" className="tabs">
      {tab("/", "خانه", "home")}
      {tab("/shop", "محصولات", "shop")}
      {tab("/builder", "ساخت دسته‌گل", "flower")}
      <button type="button" onClick={open}>
        <Icon name="bag" />
        سبد خرید
        <CartCount />
      </button>
      {tab(account ? "/account" : "/login", "حساب من", "user")}
    </nav>
  );
}
