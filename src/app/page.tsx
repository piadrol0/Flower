import Link from "next/link";
import { Hero } from "@/components/home/hero";
import { Make } from "@/components/home/make";
import { Occasions } from "@/components/home/occasions";
import { Season } from "@/components/home/season";
import { Photo } from "@/components/photo";
import { Icon } from "@/components/ui/icon";
import { products } from "@/data/products";
import { number, season } from "@/lib/fa";

const white = products.filter((p) => p.color === "white").length;
const inVase = products.filter((p) => p.kind === "vase").length;

export default function Home() {
  return (
    <>
      <Hero />
      <Occasions />

      <section aria-labelledby="season" className="section shell">
        <Season built={season(new Date())} />
        <div className="pair">
          <Link href="/shop?color=white">
            <Photo name="home/white" alt="" sizes="(min-width: 1344px) 628px, (min-width: 600px) 56vw, 84vw" />
            <h3>گل‌های سفید</h3>
            <p className="note">{`${number(white)} محصول`}</p>
          </Link>
          <Link href="/shop?kind=vase">
            <Photo name="home/pot" alt="" sizes="(min-width: 1344px) 519px, (min-width: 600px) 44vw, 84vw" />
            <h3>گل همراه گلدان</h3>
            <p className="note">{`${number(inVase)} محصول، آماده‌ی گذاشتن روی میز`}</p>
          </Link>
        </div>
      </section>

      <Make />

      <section aria-labelledby="story" className="section shell story">
        <Photo name="home/tying" sizes="(min-width: 1344px) 411px, (min-width: 600px) 32vw, 66vw" className="niche" />
        <div>
          <h2 id="story">گل تازه، ترکیب ساده</h2>
          <p>لوتو نامش را از نیلوفر آبی گرفته است، گلی که هر صبح از نو باز می‌شود. چند گل خوب را کنار هم می‌گذاریم و میانشان کمی جای خالی، تا هر شاخه دیده شود.</p>
          <Link href="/about" className="more">
            درباره‌ی لوتو
            <Icon name="forward" />
          </Link>
          <Photo name="home/worktable" sizes="(min-width: 1344px) 737px, (min-width: 600px) 60vw, 66vw" />
        </div>
      </section>

      <section aria-label="مراسم و کارت" className="section shell gather">
        <div>
          <Photo name="home/garland" sizes="(min-width: 1344px) 737px, (min-width: 600px) 56vw, 100vw" />
          <h2>گل‌آرایی مراسم</h2>
          <p>عروسی، عقد و نامزدی، تولد، افتتاحیه و گل هفتگی. نوع مراسم و تعداد مهمان‌ها را بگویید و برآورد هزینه را ببینید.</p>
          <Link href="/events" className="more mt-1">
            برآورد هزینه
            <Icon name="forward" />
          </Link>
        </div>
        <div>
          <Photo name="home/envelopes" sizes="(min-width: 1344px) 411px, (min-width: 600px) 32vw, 40vw" />
          <h2>کارتی با متن خودتان</h2>
          <p>پیام را هنگام سفارش می‌نویسید و همراه گل می‌فرستیم. کارت رایگان است.</p>
        </div>
      </section>
    </>
  );
}
