import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Photo } from "../photo";
import { Shapes } from "../shapes";

const GLASS = ["M-40 -40L760 -40C860 120 880 300 820 420C740 560 560 560 420 640C260 730 120 700 -40 640Z"];

export function Parties() {
  return (
    <section aria-labelledby="parties" className="parties">
      <Shapes box="0 0 1440 850" paths={GLASS} hold="xMinYMin" />
      <div className="arch parties-photo">
        <Photo name="scene/table" sizes="(min-width: 64rem) 66rem, 92vw" position="40% 50%" />
      </div>
      <div className="shell">
        <div className="lg:max-w-124">
          <h2 id="parties" className="t-2">
            گل‌آرایی مراسم
          </h2>
          <p className="lede mt-3 mb-7 max-w-[34ch]">با گل‌آرایی حرفه‌ای، مراسم مهم خود را به خاطره‌ای فراموش‌نشدنی تبدیل کنید.</p>
          <Link href="/events" className="btn btn-line">
            مشاهده‌ی خدمات
            <ArrowLeft aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
