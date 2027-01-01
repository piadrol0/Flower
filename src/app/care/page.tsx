import type { Metadata } from "next";
import { StemCare } from "@/components/care/stem-care";
import { PhotoHead } from "@/components/page-head";
import { Steps } from "@/components/ui/steps";
import { habits } from "@/data/care";

export const metadata: Metadata = {
  title: "نگهداری از گل",
  description: "راهنمای ساده‌ی نگهداری از گل تازه: کوتاه کردن ساقه، مقدار آب و بهترین جای گلدان برای هر گل.",
};

export default function Care() {
  return (
    <>
      <PhotoHead title="گل‌ها را بیشتر نگه دارید" photo="scene/water" position="50% 30%" shape="bloom">
        <p className="lede mt-4 max-w-[38ch]">چند دقیقه رسیدگی در هفته، گل‌ها را چند روز بیشتر تازه نگه می‌دارد. راهش ساده است: آب تمیز، ساقه‌ی تازه‌بریده و کمی هوای خنک.</p>
      </PhotoHead>

      <section aria-labelledby="habits" className="shell py-14 lg:py-24">
        <h2 id="habits" className="t-2">
          از لحظه‌ی رسیدن گل
        </h2>
        <Steps items={habits.map((h) => ({ title: h.when, text: h.what }))} className="mt-8 grid gap-x-16 gap-y-8 md:grid-cols-2 lg:mt-12 lg:gap-y-12" />
      </section>

      <StemCare />

      <section aria-labelledby="pets" className="shell py-14 lg:py-24">
        <div className="room max-w-4xl p-7 sm:p-10">
          <h2 id="pets" className="t-3">
            اگر در خانه گربه یا سگ دارید
          </h2>
          <p className="mt-2 max-w-[68ch] text-soft">
            لیلیوم برای گربه بسیار خطرناک است، حتی گرده‌ای که روی موهایش بنشیند. لاله، شیپوری، آلاله و هورتانسیا هم برای گربه و سگ سمی‌اند. رز و ارکیده‌ی فالانوپسیس بی‌خطرند. اگر حیوان خانگی‌تان گلی خورد، منتظر نمانید و با دام‌پزشک تماس
            بگیرید.
          </p>
        </div>
      </section>
    </>
  );
}
