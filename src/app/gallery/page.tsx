import type { Metadata } from "next";
import Link from "next/link";
import { Film } from "@/components/film";
import { GalleryWall } from "@/components/gallery-wall";
import { Crumbs } from "@/components/ui/crumbs";

export const metadata: Metadata = {
  title: "گالری",
  description: "عکس دسته‌گل‌ها، گل‌آرایی مراسم و جزئیات گل‌ها از نزدیک. هر عکس شما را به گل‌های همان قاب می‌برد.",
};

export default function GalleryPage() {
  return (
    <div className="shell pb-(--gap)">
      <Crumbs here="گالری" />
      <div className="page-head">
        <div>
          <h1>گالری</h1>
          <p>اگر گلی به دلتان نشست، عکسش را باز کنید و از همان‌جا سفارش دهید.</p>
        </div>
        <Film />
      </div>
      <GalleryWall />
      <div className="mt-12 flex flex-wrap items-center justify-between gap-x-10 gap-y-4 border-t border-line pt-8">
        <div>
          <h2>چیزی شبیه این‌ها می‌خواهید؟</h2>
          <p className="text-soft">گل‌ها را خودتان انتخاب کنید و نتیجه را همان لحظه ببینید.</p>
        </div>
        <Link href="/builder" className="btn">
          ساخت دسته‌گل
        </Link>
      </div>
    </div>
  );
}
