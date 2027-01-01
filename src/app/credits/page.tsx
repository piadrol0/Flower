import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Photo } from "@/components/photo";
import { Crumbs } from "@/components/ui/crumbs";
import sources from "@/data/photo-sources.json";
import { image, type PictureName } from "@/lib/images";

export const metadata: Metadata = { title: "منبع عکس‌ها", description: "عکس‌ها، فیلم و قلمی که در ساخت این وب‌سایت به کار رفته‌اند." };

const photos = Object.entries(sources) as [PictureName, string[]][];
/* Cut-out flowers are shown whole. */
const isCut = (name: string) => name.startsWith("bloom/") || name.startsWith("paper/");
const siteOf = (href: string) => (href.includes("pexels.com") ? "Pexels" : "Unsplash");

export default function Credits() {
  return (
    <div className="shell pb-(--gap)">
      <Crumbs here="منبع عکس‌ها" />
      <div className="page-head">
        <div>
          <h1>منبع عکس‌ها</h1>
          <p>این وب‌سایت نسخه‌ی نمونه‌ای است که Ravand برای لوتو فلاور ساخته است. عکس‌ها از آرشیوهای آزاد آمده‌اند و کار خود لوتو نیستند.</p>
        </div>
      </div>

      <div className="values">
        <Source title="عکس‌ها">
          همه از <Out href="https://www.pexels.com">Pexels</Out> و <Out href="https://unsplash.com">Unsplash</Out> و با مجوز همان‌ها هستند. برش و رنگشان را هماهنگ کرده‌ایم و زمینه‌ی عکس محصولات را یک‌دست کرده‌ایم.
        </Source>
        <Source title="فیلم">
          فیلم کوتاه صفحه‌ی گالری از <Out href="https://mixkit.co/license/">Mixkit</Out> است.
        </Source>
        <Source title="قلم">
          نوشته‌ها با <Out href="https://github.com/rastikerdar/vazirmatn">وزیرمتن</Out>، کار صابر راستی‌کردار، نوشته شده‌اند. مجوز: SIL Open Font License.
        </Source>
      </div>

      <section aria-label="همه‌ی عکس‌ها" className="mt-12">
        <ul className="grid grid-cols-3 gap-x-4 gap-y-6 sm:grid-cols-5 lg:grid-cols-8">
          {photos.map(([name, links]) => (
            <li key={name}>
              <Photo name={name} alt="" sizes="160px" className={`aspect-4/5 rounded-thumb! ${isCut(name) ? "[&>img]:object-contain! [&>img]:p-2" : ""}`} />
              <p dir="ltr" className="small mt-1 flex flex-wrap gap-x-2 text-soft">
                {links.map((href, i) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener"
                    className="inline-block py-1 underline underline-offset-4 hover:text-wine"
                    aria-label={`${siteOf(href)}: ${image(name).alt || name}${links.length > 1 ? ` (${i + 1})` : ""}`}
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
  );
}

function Source({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-item">{title}</h2>
      <p>{children}</p>
    </div>
  );
}

function Out({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" className="underlined">
      {children}
    </a>
  );
}
