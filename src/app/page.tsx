import Link from "next/link";
import { Bouquet } from "@/components/bouquet";
import { Hero } from "@/components/home/hero";
import { Photo } from "@/components/photo";
import { ProductCard } from "@/components/product-card";
import { Icon, type IconName } from "@/components/ui/icon";
import { LotusLines } from "@/components/ui/logo";
import { OCCASIONS } from "@/data/occasions";
import { product } from "@/data/products";
import { STARTS } from "@/data/stems";
import type { PictureName } from "@/lib/images";

const ways: readonly { href: string; label: string; picture: PictureName }[] = [
  ...(["love", "birthday", "thanks", "congrats"] as const).map((o) => ({ href: `/shop?for=${o}`, label: OCCASIONS[o].label, picture: `way/${o}` as const })),
  { href: "/events", label: "عروسی و مراسم", picture: "way/wedding" },
];

const picks = ["nasim", "taraneh", "delbar", "aram"];

const makes: readonly { icon: IconName; text: string }[] = [
  { icon: "flower", text: "هر گل، به هر تعدادی که دوست دارید" },
  { icon: "paper", text: "چهار رنگ کاغذ برای بستن دسته‌گل" },
  { icon: "card", text: "کارتی با متن خودتان" },
];

export default function Home() {
  return (
    <>
      <Hero />

      <section aria-label="خرید بر اساس مناسبت" className="ways">
        <div className="shell">
          <ul>
            {ways.map((w) => (
              <li key={w.href}>
                <Link href={w.href} className="way">
                  <Photo name={w.picture} alt="" sizes="(min-width: 1304px) 236px, (min-width: 600px) 19vw, 200px" />
                  <span className="way-name">
                    {w.label}
                    <Icon name="forward" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="picks" className="section shell">
        <div className="section-head">
          <h2 id="picks">چند پیشنهاد برای شروع</h2>
          <Link href="/shop" className="more">
            همه‌ی محصولات
            <Icon name="forward" />
          </Link>
        </div>
        <ul className="shelf shelf-row">
          {picks.map((slug) => (
            <li key={slug}>
              <ProductCard product={product(slug)!} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="make" className="shell">
        <div className="make">
          <div>
            <h2 id="make">دسته‌گل خودتان را بسازید</h2>
            <p>گل‌ها را یکی‌یکی انتخاب کنید و دسته‌گل را همان لحظه ببینید. قیمت هم با هر شاخه به‌روز می‌شود.</p>
            <Link href="/builder" className="btn">
              ساخت دسته‌گل
            </Link>
          </div>
          <Bouquet bouquet={STARTS.soft} />
          <ul>
            {makes.map((m) => (
              <li key={m.icon}>
                <Icon name={m.icon} />
                {m.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="story" className="band mt-(--gap)">
        <LotusLines />
        <div className="shell">
          <div className="story">
            <Photo name="home/florist" sizes="300px" className="arch" />
            <div>
              <h2 id="story">گل تازه، ترکیب ساده</h2>
              <p>لوتو نامش را از نیلوفر آبی گرفته است، گلی که هر صبح از نو باز می‌شود. چند گل خوب را کنار هم می‌گذاریم و میانشان کمی جای خالی، تا هر شاخه دیده شود.</p>
              <Link href="/about" className="more">
                درباره‌ی لوتو
                <Icon name="forward" />
              </Link>
            </div>
            <Photo name="home/still" sizes="(min-width: 1081px) 420px, 260px" />
          </div>
        </div>
      </section>
    </>
  );
}
