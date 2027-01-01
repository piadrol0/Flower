import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { Photo } from "@/components/photo";
import { Crumbs } from "@/components/ui/crumbs";
import { Fold } from "@/components/ui/fold";
import { Icon } from "@/components/ui/icon";
import { instagram, shop } from "@/lib/site";

export const metadata: Metadata = {
  title: "تماس با ما",
  description: "برای سفارش، پرسیدن موجودی یا هماهنگی مراسم به لوتو پیام بدهید. پاسخ پرسش‌های پرتکرار هم همین‌جاست.",
};

const facts = [
  { label: "تلفن", text: shop.phone },
  { label: "نشانی", text: shop.address },
  { label: "ساعت کار", text: shop.hours },
];

const questions = [
  { q: "دسته‌گل چه زمانی به دست گیرنده می‌رسد؟", a: "حدود سه ساعت پس از سفارش، در یکی از چهار بازه‌ی ۱۰ تا ۲۲. روز و ساعت را خودتان انتخاب می‌کنید." },
  { q: "اگر گلی که می‌خواهم پیدا نشود؟", a: "پیش از هر کاری با شما هماهنگ می‌کنیم و گلی نزدیک به همان رنگ و شکل پیشنهاد می‌دهیم." },
  { q: "می‌توانم بی‌خبر برای کسی گل بفرستم؟", a: "بله. هنگام سفارش «گیرنده خبر ندارد» را انتخاب کنید تا فقط با شما هماهنگ کنیم." },
  { q: "گل را چطور تازه نگه دارم؟", a: "ته ساقه‌ها را مورب کوتاه کنید، هر دو روز آب گلدان را عوض کنید و گلدان را دور از آفتاب مستقیم بگذارید.", more: { href: "/care", label: "راهنمای نگهداری از گل" } },
];

export default function Contact() {
  return (
    <div className="shell">
      <Crumbs here="تماس با ما" />
      <div className="lead-in">
        <div>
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
          <dl className="facts mt-6">
            {facts.map((f) => (
              <Fragment key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.text || <span className="missing text-soft">فروشگاه وارد می‌کند</span>}</dd>
              </Fragment>
            ))}
          </dl>
        </div>
        <Photo name="home/letter" first sizes="(min-width: 1344px) 628px, (min-width: 600px) 48vw, 100vw" />
      </div>

      <section aria-labelledby="questions" className="section ask">
        <h2 id="questions">پرسش‌های پرتکرار</h2>
        <div className="folds">
          {questions.map(({ q, a, more }, i) => (
            <Fold key={q} title={q} open={i === 0}>
              <p>{a}</p>
              {more && (
                <Link href={more.href} className="underlined mt-1 inline-block py-2 text-label">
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
