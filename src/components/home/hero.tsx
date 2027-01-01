import { ArrowDown, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { Cut } from "../cut";
import { Shapes } from "../shapes";

const GLASS = [
  "M760 920C640 720 660 430 800 330C930 240 1060 330 1180 360C1320 400 1420 560 1400 920Z",
  "M1010 300C1030 170 1130 100 1250 112C1390 126 1440 290 1350 385C1260 470 990 430 1010 300Z",
  "M1040 920C1060 790 1160 720 1300 730L1460 760L1460 920Z",
];

export function Hero() {
  return (
    <section className="hero">
      <Shapes box="0 0 1440 900" paths={GLASS} hold="xMaxYMax" />
      <Cut name="cut/hero" first sizes="(min-width: 75rem) 45rem, (min-width: 48rem) 39rem, 27rem" className="hero-lily" />
      <div className="shell relative h-full">
        <div className="hero-text">
          <h1 className="hero-title">
            گل، زبان
            <br />
            احساس‌های شما
          </h1>
          <p className="lede mt-3 mb-7 lg:mt-4 lg:mb-9">با یک دسته‌گل، لحظه‌های خاص را ماندگار کنید.</p>
          <Link href="/gallery" className="btn">
            مشاهده‌ی گالری
            <ChevronLeft aria-hidden />
          </Link>
        </div>
      </div>
      <a href="#picks" className="hero-down" aria-label="رفتن به دسته‌گل‌ها">
        <ArrowDown className="size-5" strokeWidth={1.5} aria-hidden />
      </a>
    </section>
  );
}
