import Link from "next/link";
import { product } from "@/data/products";
import { money } from "@/lib/fa";
import { Photo } from "../photo";

/* The bouquet in the photograph, which can be bought. */
const shown = product("pegah")!;

/** The first sentence is a couplet. Its second half steps into the photograph, and on a phone stands under the first. */
export function Hero() {
  return (
    <section className="hero">
      <Photo name="home/niche" first sizes="(min-width: 1000px) max(57vw, 912px), (min-width: 600px) 100vw, 118vw" className="hero-photo" />
      <div className="hero-words">
        <h1>
          <span>بعضی احساس‌ها را نمی‌شود گفت؛</span> <span>باید هدیه داد.</span>
        </h1>
        <p>دسته‌گل آماده انتخاب کنید یا ترکیب دلخواهتان را بسازید. روز و ساعت رسیدنش را هم خودتان مشخص می‌کنید.</p>
        <div className="hero-acts">
          <Link href="/shop" className="btn">
            دیدن دسته‌گل‌ها
          </Link>
          <Link href="/builder" className="more">
            ساخت دسته‌گل
          </Link>
        </div>
      </div>
      <p className="hero-of note">
        {"در عکس: "}
        <Link href={`/shop/${shown.slug}`} className="underlined relative inline-block py-1 font-medium after:absolute after:-inset-x-2 after:inset-y-0">
          {shown.name}
        </Link>
        {`، از ${money(shown.prices.s)}`}
      </p>
    </section>
  );
}
