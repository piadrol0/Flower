"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { signOut, useAccount } from "@/lib/account";
import { digits } from "@/lib/fa";
import { useReady } from "@/lib/stored";
import { Crumbs } from "../ui/crumbs";
import { Icon } from "../ui/icon";

const PAGES = [
  { href: "/account", label: "سفارش‌ها", icon: "box" },
  { href: "/account/addresses", label: "نشانی‌ها", icon: "pin" },
  { href: "/account/favourites", label: "علاقه‌مندی‌ها", icon: "heart" },
  { href: "/account/details", label: "مشخصات من", icon: "user" },
] as const;

/** What the pages of the account share. Without an account they lead to the way in. */
export function AccountFrame({ children }: { children: ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const account = useAccount();
  const ready = useReady();

  useEffect(() => {
    if (ready && !account) router.replace("/login");
  }, [ready, account, router]);

  if (!account) return <div className="min-h-[70svh]" aria-busy="true" />;

  return (
    <div className="shell pb-(--gap)">
      <Crumbs here="حساب من" />
      <div className="page-head">
        <div>
          <h1>{account.name ? `سلام ${account.name}` : "حساب من"}</h1>
          <p className="small">
            <span dir="ltr" className="inline-block">
              {digits(account.phone)}
            </span>
            {"، حساب نمونه‌ای که فقط در همین مرورگر می‌ماند."}
          </p>
        </div>
      </div>
      <div className="account">
        <nav aria-label="حساب من" className="account-nav">
          <ul>
            {PAGES.map((p) => (
              <li key={p.href}>
                <Link href={p.href} aria-current={path === p.href ? "page" : undefined}>
                  <Icon name={p.icon} />
                  {p.label}
                </Link>
              </li>
            ))}
            <li>
              <button type="button" onClick={signOut}>
                <Icon name="out" />
                خروج
              </button>
            </li>
          </ul>
        </nav>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
