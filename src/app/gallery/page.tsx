import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { GalleryWall } from "@/components/gallery-wall";
import { PageHead } from "@/components/page-head";

export const metadata: Metadata = {
  title: "گالری",
  description: "عکس دسته‌گل‌ها، گل‌آرایی مراسم و جزئیات گل‌ها از نزدیک. هر عکس شما را به گل‌های همان قاب می‌برد.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHead title="گالری">
        <p className="lede mt-3 max-w-[40ch]">کمی بگردید. اگر گلی به دلتان نشست، عکسش را باز کنید و از همان‌جا سفارش دهید.</p>
      </PageHead>
      <section aria-label="عکس‌ها" className="shell pt-6 pb-16 lg:pt-10 lg:pb-24">
        <GalleryWall />
        <div className="room mt-12 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 p-7 sm:p-10 lg:mt-16">
          <div>
            <h2 className="t-2">چیزی شبیه این‌ها می‌خواهید؟</h2>
            <p className="lede mt-1">گل‌ها را خودتان انتخاب کنید و نتیجه را همان لحظه ببینید.</p>
          </div>
          <Link href="/builder" className="btn">
            ساخت دسته‌گل
            <ArrowLeft aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
