import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageHead } from "@/components/page-head";
import { Photo } from "@/components/photo";
import sources from "@/data/photo-sources.json";
import { image, type PictureName } from "@/lib/images";

export const metadata: Metadata = { title: "منبع عکس‌ها", description: "عکس‌ها، قلم و کدهایی که در ساخت این وب‌سایت به کار رفته‌اند." };

const photos = Object.entries(sources) as [PictureName, string[]][];
/* Cut-out flowers are shown whole. */
const isCut = (name: string) => name.startsWith("cut/");
const siteOf = (href: string) => (href.includes("pexels.com") ? "Pexels" : "Unsplash");

export default function Credits() {
  return (
    <>
      <PageHead title="منبع عکس‌ها">
        <p className="lede mt-4 max-w-[52ch]">این وب‌سایت نسخه‌ی نمونه‌ای است که Ravand برای لوتو فلاور ساخته. عکس‌ها از آرشیوهای آزاد آمده‌اند و کار خود لوتو نیستند.</p>
      </PageHead>
      <div className="shell pt-8 pb-20 lg:pt-12 lg:pb-28">
        <div className="grid gap-10 md:grid-cols-2">
          <Source title="قلم">
            نوشته‌ها با قلم <Out href="https://github.com/rastikerdar/vazirmatn">وزیرمتن</Out>، کار صابر راستی‌کردار، نوشته شده‌اند. مجوز: SIL Open Font License.
          </Source>
          <Source title="جزئیات رابط کاربری">
            شمارنده‌ی قیمت و محوشدگی پایین سبد خرید از <Out href="https://reactbits.dev">React Bits</Out> است.
          </Source>
        </div>

        <section aria-labelledby="photos" className="mt-16">
          <h2 id="photos" className="t-2">
            عکس‌ها
          </h2>
          <p className="mt-4 max-w-[64ch] text-soft">
            همه‌ی عکس‌ها از <Out href="https://www.pexels.com">Pexels</Out> و <Out href="https://unsplash.com">Unsplash</Out> و با مجوز همان‌ها هستند. برش و رنگشان را برای هماهنگی تنظیم کرده‌ایم. زمینه‌ی چند عکس را برداشته‌ایم تا خود گل
            دیده شود. فیلم کوتاه صفحه‌ی اصلی از <Out href="https://mixkit.co/license/">Mixkit</Out> است.
          </p>
          <ul className="mt-10 grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-5 lg:grid-cols-8">
            {photos.map(([name, links]) => (
              <li key={name}>
                <Photo name={name} alt="" sizes="160px" className={`aspect-4/5 rounded-thumb! ${isCut(name) ? "[&>img]:object-contain! [&>img]:p-2" : ""}`} />
                <p dir="ltr" className="mt-1.5 flex flex-wrap gap-x-2 text-sm text-soft">
                  {links.map((href, i) => (
                    <a
                      key={href}
                      href={href}
                      target="_blank"
                      rel="noopener"
                      className="inline-block py-1 underline underline-offset-4 hover:text-wine"
                      aria-label={`${siteOf(href)}: ${image(name).alt}${links.length > 1 ? ` (${i + 1})` : ""}`}
                    >
                      {siteOf(href)}
                    </a>
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}

function Source({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="t-3">{title}</h2>
      <p className="mt-1 max-w-[52ch] text-soft">{children}</p>
    </section>
  );
}

function Out({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" className="font-medium text-wine underline underline-offset-4 hover:text-wine">
      {children}
    </a>
  );
}
