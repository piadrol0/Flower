import type { Metadata } from "next";
import Link from "next/link";
import { Cut } from "@/components/cut";
import { PhotoHead } from "@/components/page-head";
import { Photo } from "@/components/photo";
import { InstagramIcon } from "@/components/ui/instagram";
import { Steps } from "@/components/ui/steps";
import { instagram } from "@/lib/site";

export const metadata: Metadata = {
  title: "درباره‌ی ما",
  description: "لوتو فلاور؛ گل تازه‌ی فصل، دسته‌گل‌های ساده و سفارش آنلاین. برای ارتباط به اینستاگرام لوتو پیام بدهید.",
};

const values = [
  { title: "گل فصل", text: "هر گلی وقتی در فصل خودش باشد زیباتر، معطرتر و ماندگارتر است. پیشنهادهای ما با فصل عوض می‌شوند." },
  { title: "ترکیب‌های ساده", text: "چند گل خوب کنار هم کافی است. جای خالی میان شاخه‌ها می‌گذاریم تا هر کدام دیده شود." },
  { title: "خبر به‌موقع", text: "اگر گلی که خواسته‌اید پیدا نشود یا زمان تحویل تغییر کند، پیش از هر کاری با شما هماهنگ می‌کنیم." },
];

const way = [
  { title: "انتخاب", text: "گل‌ها را نیمه‌باز برمی‌داریم تا در خانه‌ی شما باز شوند." },
  { title: "آماده‌سازی", text: "برگ‌های پایین را جدا می‌کنیم و ته هر ساقه را مورب می‌بریم تا آب بهتر بالا برود." },
  { title: "بستن", text: "گل‌ها را می‌چینیم، در کاغذ می‌پیچیم و کارت شما را کنارشان می‌گذاریم." },
  { title: "رساندن", text: "ته ساقه‌ها تا رسیدن به گیرنده در آب می‌ماند و پیش از تحویل هماهنگ می‌کنیم." },
];

export default function About() {
  return (
    <>
      <PhotoHead title="درباره‌ی لوتو" photo="scene/inhand" position="50% 30%" shape="oval">
        <p className="lede mt-4 max-w-[38ch]">لوتو نامش را از نیلوفر آبی گرفته است، گلی که هر صبح از نو باز می‌شود. ما هم هر روز را با گل تازه شروع می‌کنیم.</p>
      </PhotoHead>

      <section aria-labelledby="values" className="shell pair py-14 lg:py-24">
        <div className="max-lg:order-last">
          <h2 id="values" className="t-2">
            به چه چیزهایی اهمیت می‌دهیم
          </h2>
          <dl className="mt-7 grid gap-6">
            {values.map((v) => (
              <div key={v.title}>
                <dt className="t-3">{v.title}</dt>
                <dd className="mt-1 max-w-[46ch] text-soft">{v.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Photo name="scene/given" position="50% 60%" sizes="(min-width: 64rem) 37rem, 92vw" className="aspect-[1.02] w-full rounded-panel shadow-(--lift)" />
      </section>

      <section id="way" aria-labelledby="way-title" className="workshop on-wine scroll-mt-[calc(var(--head)+1rem)]">
        <div className="pair">
          <div className="max-lg:order-last max-lg:px-3">
            <h2 id="way-title" className="t-2">
              از دست ما تا در خانه
            </h2>
            <Steps items={way} className="mt-6 grid gap-5" />
          </div>
          <div className="duo">
            <Photo name="home/cutting" position="50% 40%" sizes="(min-width: 75rem) 34rem, (min-width: 64rem) 42vw, 78vw" />
            <Photo name="home/paper" position="50% 70%" sizes="(min-width: 75rem) 21rem, (min-width: 64rem) 26vw, 48vw" />
          </div>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="shell scroll-mt-(--head) pt-4 pb-16 lg:pt-8 lg:pb-28">
        <div className="room contact">
          <Cut name="cut/envelope" sizes="(min-width: 64rem) 30rem, 18rem" className="contact-envelope" />
          <div className="max-w-xl">
            <h2 id="contact-title" className="t-2">
              با ما در تماس باشید
            </h2>
            <p className="lede mt-3">برای سفارش، پرسیدن موجودی و دیدن کارهای واقعی لوتو، در اینستاگرام پیام بدهید. نشانی و شماره‌ی تماس را هم همان‌جا برایتان می‌فرستیم.</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={instagram.href} target="_blank" rel="noopener" className="btn">
                پیام در اینستاگرام
                <InstagramIcon />
              </a>
              <span dir="ltr" className="font-medium text-wine">
                @{instagram.handle}
              </span>
            </div>
            <p className="mt-8 text-[0.95rem] text-soft">
              این وب‌سایت نسخه‌ی نمونه است. متن‌ها پیشنهادی‌اند، عکس‌ها کار لوتو نیستند و محصولات، قیمت‌ها و زمان‌های تحویل برای نمایش نوشته شده‌اند.{" "}
              <Link href="/credits" className="underline underline-offset-4 hover:text-wine">
                منبع عکس‌ها
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
