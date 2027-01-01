import Link from "next/link";
import { guidePages, instagram, maker, shop, shopPages } from "@/lib/site";
import { list } from "@/lib/fa";
import { Elsewhere } from "./elsewhere";
import { Icon } from "./ui/icon";
import { Logo, LotusLines } from "./ui/logo";

const groups = [
  { title: "فروشگاه", pages: shopPages },
  { title: "راهنما", pages: guidePages },
] as const;

const known = [shop.phone, shop.address, shop.hours].filter(Boolean);
const missing = [!shop.phone && "تلفن", !shop.address && "نشانی", !shop.hours && "ساعت کار"].filter((t) => t !== false);

export function Footer() {
  return (
    <Elsewhere than="/checkout">
      <footer className="site-foot">
        <LotusLines />
        <div className="shell">
          <div className="foot-parts">
            <div>
              <p className="logo">
                <Logo />
              </p>
              <p>دسته‌گل، گلدان و گل‌آرایی مراسم با گل تازه.</p>
            </div>
            {groups.map((g) => (
              <nav key={g.title} aria-label={g.title}>
                <h2>{g.title}</h2>
                <ul>
                  {g.pages.map((p) => (
                    <li key={p.href}>
                      <Link href={p.href}>{p.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            <div>
              <h2>با ما در ارتباط باشید</h2>
              <p>سفارش و پرسش‌هایتان را در اینستاگرام بنویسید.</p>
              <a href={instagram.href} target="_blank" rel="noopener" className="more">
                <Icon name="instagram" />
                <span dir="ltr">@{instagram.handle}</span>
              </a>
              {known.map((text) => (
                <p key={text}>{text}</p>
              ))}
              {missing.length > 0 && <p className="missing">{`${list(missing)}: فروشگاه وارد می‌کند`}</p>}
            </div>
          </div>
          <div className="foot-note">
            <p>
              این وب‌سایت نسخه‌ی نمونه است و سفارشی ثبت نمی‌شود. <Link href="/credits">منبع عکس‌ها</Link>
            </p>
            <p>
              طراحی و پیاده‌سازی توسط{" "}
              <a href={maker.href} target="_blank" rel="noopener" dir="ltr">
                {maker.name}
              </a>
            </p>
          </div>
        </div>
      </footer>
    </Elsewhere>
  );
}
