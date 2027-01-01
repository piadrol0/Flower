import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/photo";
import { Crumbs } from "@/components/ui/crumbs";
import { Steps } from "@/components/ui/steps";

export const metadata: Metadata = {
  title: "درباره‌ی ما",
  description: "لوتو فلاور؛ گل تازه‌ی فصل، ترکیب‌های ساده و دسته‌گلی که برای همان سفارش بسته می‌شود.",
};

const values = [
  { title: "گل فصل", text: "هر گلی در فصل خودش زیباتر و ماندگارتر است. پیشنهادهای ما با فصل عوض می‌شوند." },
  { title: "ترکیب‌های ساده", text: "چند گل خوب کنار هم کافی است. جای خالی میان شاخه‌ها می‌گذاریم تا هر کدام دیده شود." },
  { title: "خبر به‌موقع", text: "اگر گلی پیدا نشود یا زمان تحویل تغییر کند، پیش از هر کاری با شما هماهنگ می‌کنیم." },
];

const way = [
  { title: "انتخاب", text: "گل‌ها را نیمه‌باز برمی‌داریم تا در خانه‌ی شما باز شوند." },
  { title: "آماده‌سازی", text: "ته هر ساقه را مورب می‌بریم تا آب بهتر بالا برود." },
  { title: "بستن", text: "گل‌ها را در کاغذ می‌پیچیم و کارت شما را کنارشان می‌گذاریم." },
  { title: "رساندن", text: "ته ساقه‌ها تا رسیدن به گیرنده در آب می‌ماند." },
];

export default function About() {
  return (
    <>
      <div className="shell">
        <Crumbs here="درباره‌ی ما" />
        <div className="lead-in">
          <div>
            <h1>درباره‌ی لوتو</h1>
            <p>لوتو نامش را از نیلوفر آبی گرفته است، گلی که هر صبح از نو باز می‌شود. ما هم هر روز را با گل تازه شروع می‌کنیم.</p>
            <p>دسته‌گل، گلدان و گل‌آرایی مراسم کار ماست و هر کدام را برای همان سفارش می‌بندیم.</p>
          </div>
          <Photo name="scene/inhand" first sizes="(min-width: 1344px) 411px, (min-width: 600px) 38vw, 72vw" className="niche" />
        </div>
        <section aria-label="به چه چیزهایی اهمیت می‌دهیم" className="section values">
          {values.map((v) => (
            <div key={v.title}>
              <h2 className="text-item">{v.title}</h2>
              <p>{v.text}</p>
            </div>
          ))}
        </section>
      </div>

      <section id="way" aria-labelledby="way-title" className="band section">
        <div className="shell half py-16">
          <Photo name="home/worktable" sizes="(min-width: 1344px) 608px, (min-width: 800px) 46vw, 92vw" className="aspect-[1.24]" />
          <div>
            <h2 id="way-title" className="mb-6">
              از دست ما تا در خانه
            </h2>
            <Steps items={way} />
          </div>
        </div>
      </section>

      <div className="shell pt-8">
        <p className="note max-w-[76ch]">
          این وب‌سایت نسخه‌ی نمونه است. متن‌ها پیشنهادی‌اند، عکس‌ها کار لوتو نیستند و محصولات، قیمت‌ها و زمان‌های تحویل برای نمایش نوشته شده‌اند.{" "}
          <Link href="/credits" className="underlined inline-block py-1">
            منبع عکس‌ها
          </Link>
        </p>
      </div>
    </>
  );
}
