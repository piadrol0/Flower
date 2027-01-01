import type { Metadata } from "next";
import Link from "next/link";
import { Quiet } from "@/components/ui/quiet";

export const metadata: Metadata = { title: "صفحه پیدا نشد" };

export default function NotFound() {
  return (
    <Quiet title="این صفحه پیدا نشد" text="شاید نشانی تغییر کرده یا اشتباه وارد شده باشد. از اینجا می‌توانید ادامه بدهید.">
      <Link href="/shop" className="btn">
        دیدن دسته‌گل‌ها
      </Link>
      <Link href="/" className="btn btn-line">
        صفحه‌ی اصلی
      </Link>
    </Quiet>
  );
}
