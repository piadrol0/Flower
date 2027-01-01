import { getImageProps } from "next/image";
import Link from "next/link";
import { image } from "@/lib/images";

/** The flowers fill the left and the words stand on the right, in their light. On a phone the words stand above them. */
export function Hero() {
  const wide = image("home/lilies");
  const tall = image("home/lilies-tall");
  const common = { alt: wide.alt, loading: "eager", fetchPriority: "high" } as const;
  // The wide photo is cut at its sides, so it's drawn larger than the screen is wide.
  const { srcSet: onDesktop } = getImageProps({ ...common, ...wide, sizes: "max(100vw, 1590px)" }).props;
  const { srcSet: onPhone, ...img } = getImageProps({ ...common, ...tall, sizes: "100vw" }).props;

  return (
    <section className="hero">
      <picture className="hero-photo">
        <source media="(width >= 600px)" srcSet={onDesktop} sizes="max(100vw, 1590px)" />
        <source srcSet={onPhone} sizes="100vw" />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- the text comes with the other attributes */}
        <img {...img} />
      </picture>
      <svg viewBox="0 0 520 640" aria-hidden className="hero-arcs">
        <circle cx="500" cy="330" r="270" />
        <circle cx="560" cy="300" r="400" />
      </svg>
      <div className="shell">
        <div className="hero-words">
          <h1>
            بعضی احساس‌ها را نمی‌شود گفت؛
            <br />
            باید هدیه داد.
          </h1>
          <p>دسته‌گل آماده انتخاب کنید یا ترکیب دلخواهتان را بسازید. روز و ساعت رسیدنش را هم خودتان مشخص می‌کنید.</p>
          <div className="flex items-center gap-6">
            <Link href="/shop" className="btn">
              دیدن دسته‌گل‌ها
            </Link>
            <Link href="/builder" className="more">
              ساخت دسته‌گل
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
