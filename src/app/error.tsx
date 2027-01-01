"use client";

import Link from "next/link";
import { Quiet } from "@/components/ui/quiet";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <Quiet title="مشکلی پیش آمد" text="صفحه درست باز نشد. سبد خریدتان محفوظ است. یک بار دیگر امتحان کنید.">
      <button type="button" onClick={reset} className="btn">
        تلاش دوباره
      </button>
      <Link href="/" className="btn btn-line">
        صفحه‌ی اصلی
      </Link>
    </Quiet>
  );
}
