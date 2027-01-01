import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { PictureName } from "@/lib/images";
import { Photo } from "../photo";
import { PetalEdge } from "../shapes";

const ways: readonly { href: string; label: string; picture: PictureName; position?: string }[] = [
  { href: "/shop?for=thanks", label: "تشکر و قدردانی", picture: "home/thanks" },
  { href: "/shop?for=love", label: "عشق و سالگرد", picture: "home/love" },
  { href: "/shop?for=birthday", label: "تولد و تبریک", picture: "home/birth" },
];

export function Picks() {
  return (
    <section id="picks" aria-labelledby="picks-title" className="shell scroll-mt-(--head) pt-8 pb-14 lg:pt-16 lg:pb-24">
      <div className="pair">
        <div className="max-lg:order-last">
          <h2 id="picks-title" className="t-2">
            انتخابی خاص
            <br />
            برای لحظه‌های خاص
          </h2>
          <p className="lede mt-3 mb-7 max-w-[34ch]">از میان دسته‌گل‌های تازه‌ی ما، همانی را انتخاب کنید که به دلتان می‌نشیند.</p>
          <Link href="/shop" className="btn btn-line">
            مشاهده‌ی همه
            <ArrowLeft aria-hidden />
          </Link>
        </div>
        <div className="bloom aspect-[1.34]">
          <PetalEdge />
          <Photo name="home/wrap" sizes="(min-width: 64rem) 37rem, 92vw" />
          <PetalEdge line />
        </div>
      </div>
      <ul className="rail ways">
        {ways.map((w) => (
          <li key={w.href}>
            <Link href={w.href} className="card way-in">
              <Photo name={w.picture} alt="" position={w.position} sizes="(min-width: 75rem) 24rem, (min-width: 48rem) 30vw, 76vw" />
              <span>
                {w.label}
                <ArrowLeft strokeWidth={1.5} aria-hidden />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
