"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAccount } from "@/lib/account";
import { CartCount, useCartPanel } from "./cart-panel";
import { Icon, type IconName } from "./ui/icon";

/** Pages with a bar of their own at the foot of the screen, to buy with: on a phone only, or on a tablet as well. */
export const buyBar = (path: string) => (path === "/builder" ? "tablet" : path.startsWith("/shop/") ? "phone" : undefined);

/** The bar at the foot of a phone, with the basket in it. */
export function Tabs() {
  const path = usePathname();
  const { open } = useCartPanel();
  const account = useAccount();
  const away = buyBar(path);
  if (path === "/checkout" || away === "tablet") return null;

  const tab = (href: string, label: string, icon: IconName) => (
    <Link href={href} aria-current={path === href || (href !== "/" && path.startsWith(`${href}/`)) ? "page" : undefined}>
      <Icon name={icon} />
      {label}
    </Link>
  );

  return (
    <nav aria-label="میان‌بر" className="tabs" data-away={away}>
      {tab("/", "خانه", "home")}
      {tab("/shop", "محصولات", "shop")}
      {tab("/builder", "ساخت", "flower")}
      <button type="button" onClick={open}>
        <Icon name="bag" />
        سبد
        <CartCount />
      </button>
      {tab(account ? "/account" : "/login", "حساب من", "user")}
    </nav>
  );
}
