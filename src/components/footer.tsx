import { MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { instagram, maker, more, nav, site } from "@/lib/site";
import { Cut } from "./cut";
import { Shapes } from "./shapes";
import { InstagramIcon } from "./ui/instagram";
import { Mark } from "./ui/logo";

const PETALS = ["M-60 560C40 420 260 430 360 620L-60 640Z", "M1120 620C1060 380 1220 210 1500 250L1500 640Z"];

export function Footer() {
  return (
    <footer className="site-foot on-wine">
      <Cut name="cut/hero" sizes="(min-width: 64rem) 34rem, 20rem" className="foot-lily" />
      <Shapes box="0 0 1440 620" paths={PETALS} hold="xMidYMax" />
      <div className="shell">
        <Mark className="mx-auto h-29 w-auto text-[#f8e2d6]" buds="fill-[#e2a396]" />
        <p className="mt-4 text-[1.2rem] text-[#f0d4c8]">زیبایی، در هر لحظه</p>
        <div className="mt-8 mb-12 flex justify-center gap-4.5">
          <a href={instagram.href} target="_blank" rel="noopener" className="round" aria-label="اینستاگرام لوتو">
            <InstagramIcon />
          </a>
          <Link href="/about#contact" className="round" aria-label="راه‌های تماس">
            <Phone aria-hidden />
          </Link>
          <Link href="/about#contact" className="round" aria-label="نشانی فروشگاه">
            <MapPin aria-hidden />
          </Link>
        </div>
        <div className="foot-rule" />
        <nav aria-label="پایین صفحه">
          <ul className="my-7 flex flex-wrap justify-center gap-x-8 gap-y-1">
            {[...nav, ...more].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-1.5 transition-colors hover:text-[#f0c3b7]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mx-auto max-w-[110ch] text-[0.95rem] leading-loose text-[#ddbab0]">
          <p>
            این وب‌سایت نسخه‌ی نمونه است. محصولات و قیمت‌ها نمونه‌اند و سفارشی ثبت نمی‌شود.{" "}
            <Link href="/credits" className="inline-block underline underline-offset-4 hover:text-ink">
              منبع عکس‌ها
            </Link>
          </p>
          <p>© ۱۴۰۵ {site.name}. همه‌ی حقوق محفوظ است.</p>
          <p>
            طراحی و پیاده‌سازی توسط{" "}
            <a href={maker.href} target="_blank" rel="noopener" dir="ltr" className="inline-block underline underline-offset-4 hover:text-ink">
              {maker.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
