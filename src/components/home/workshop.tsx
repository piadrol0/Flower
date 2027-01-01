import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Photo } from "../photo";

export function Workshop() {
  return (
    <section aria-labelledby="workshop" className="workshop on-wine">
      <div className="pair">
        <div className="max-lg:order-last max-lg:px-3">
          <h2 id="workshop" className="t-2">
            از دست ما تا در خانه
          </h2>
          <p className="lede mt-3 mb-7 max-w-[34ch]">گل‌های شما را با عشق و دقت آماده می‌کنیم و تازه به دستتان می‌رسانیم.</p>
          <Link href="/about#way" className="btn btn-line">
            اطلاعات بیشتر<span className="sr-only"> درباره‌ی لوتو</span>
            <ArrowLeft aria-hidden />
          </Link>
        </div>
        <div className="duo">
          <Photo name="home/cutting" position="50% 40%" sizes="(min-width: 75rem) 34rem, (min-width: 64rem) 42vw, 78vw" />
          <Photo name="home/paper" position="50% 70%" sizes="(min-width: 75rem) 21rem, (min-width: 64rem) 26vw, 48vw" />
        </div>
      </div>
    </section>
  );
}
