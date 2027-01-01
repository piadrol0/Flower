import { Photo } from "../photo";
import { Shapes } from "../shapes";
import { Film } from "./film";

const GLASS = ["M-40 -40L700 -40C800 180 730 420 560 520C430 590 330 640 300 780L-40 780Z", "M-40 420C120 400 300 520 320 780L-40 780Z"];

export function Details() {
  return (
    <section aria-labelledby="details" className="details">
      <Shapes box="0 0 1440 736" paths={GLASS} hold="xMinYMin" />
      <div className="oval details-photo">
        <Photo name="home/blossom" sizes="(min-width: 64rem) 49rem, 27rem" />
      </div>
      <div className="shell">
        <div className="lg:max-w-124">
          <h2 id="details" className="t-2">
            طراوت در جزئیات
          </h2>
          <p className="lede mt-3 mb-7 max-w-[36ch]">هر گل، داستانی از زیبایی و آرامش دارد. ما این داستان را برای شما روایت می‌کنیم.</p>
          <Film />
        </div>
      </div>
    </section>
  );
}
