import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/photo";
import { Crumbs } from "@/components/ui/crumbs";
import { Fold } from "@/components/ui/fold";
import { Icon } from "@/components/ui/icon";
import { instagram } from "@/lib/site";

export const metadata: Metadata = {
  title: "تماس با ما",
  description: "برای سفارش، پرسیدن موجودی یا هماهنگی مراسم به لوتو پیام بدهید. پاسخ پرسش‌های پرتکرار هم همین‌جاست.",
};

const questions = [
  { q: "دسته‌گل چه زمانی به دست گیرنده می‌رسد؟", a: "حدود سه ساعت پس از سفارش، در یکی از چهار بازه‌ی ۱۰ تا ۲۲. روز و ساعت را خودتان انتخاب می‌کنید." },
  { q: "اگر گلی که می‌خواهم پیدا نشود؟", a: "پیش از هر کاری با شما هماهنگ می‌کنیم و گلی نزدیک به همان رنگ و شکل پیشنهاد می‌دهیم." },
  { q: "می‌توانم بی‌خبر برای کسی گل بفرستم؟", a: "بله. هنگام سفارش «گیرنده خبر ندارد» را انتخاب کنید تا فقط با شما هماهنگ کنیم." },
  { q: "گل را چطور تازه نگه دارم؟", a: "ته ساقه‌ها را مورب کوتاه کنید، هر دو روز آب گلدان را عوض کنید و گلدان را دور از آفتاب مستقیم بگذارید.", more: { href: "/care", label: "راهنمای نگهداری از گل" } },
];

export default function Contact() {
  return (
    <div className="shell pb-(--gap)">
      <Crumbs here="تماس با ما" />
      <div className="lead">
        <div className="lead-words">
          <h1>تماس با ما</h1>
          <p>برای سفارش، پرسیدن موجودی یا هماهنگی مراسم به ما پیام بدهید.</p>
          <ul className="reach">
            <li>
              <a href={instagram.href} target="_blank" rel="noopener">
                <Icon name="instagram" />
                <span>
                  <b>پیام در اینستاگرام</b>
                  <small>
                    <span dir="ltr">@{instagram.handle}</span>
                  </small>
                </span>
                <Icon name="next" />
              </a>
            </li>
            <li>
              <Link href="/events">
                <Icon name="flower" />
                <span>
                  <b>گل‌آرایی مراسم</b>
                  <small>نوع مراسم و تعداد مهمان‌ها را بگویید و برآورد هزینه را ببینید.</small>
                </span>
                <Icon name="next" />
              </Link>
            </li>
            <li>
              <Link href="/account">
                <Icon name="box" />
                <span>
                  <b>پیگیری سفارش</b>
                  <small>وضعیت سفارش را در حساب خودتان ببینید.</small>
                </span>
                <Icon name="next" />
              </Link>
            </li>
          </ul>
        </div>
        <Photo name="home/letter" first sizes="(min-width: 1304px) 640px, (min-width: 861px) 50vw, 100vw" className="aspect-[1.3]!" />
      </div>

      <section aria-labelledby="questions" className="ask">
        <h2 id="questions">پرسش‌های پرتکرار</h2>
        <div>
          {questions.map(({ q, a, more }, i) => (
            <Fold key={q} title={q} open={i === 0}>
              <p>{a}</p>
              {more && (
                <Link href={more.href} className="underlined mt-2 inline-block py-1">
                  {more.label}
                </Link>
              )}
            </Fold>
          ))}
        </div>
      </section>
    </div>
  );
}
