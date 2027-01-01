import type { Metadata } from "next";
import { StemCare } from "@/components/care/stem-care";
import { Photo } from "@/components/photo";
import { Crumbs } from "@/components/ui/crumbs";
import { Steps } from "@/components/ui/steps";
import { habits } from "@/data/care";

export const metadata: Metadata = {
  title: "نگهداری از گل",
  description: "راهنمای ساده‌ی نگهداری از گل تازه: کوتاه کردن ساقه، مقدار آب و بهترین جای گلدان برای هر گل.",
};

export default function Care() {
  return (
    <>
      <div className="shell">
        <Crumbs here="نگهداری از گل" />
        <div className="lead">
          <div className="lead-words">
            <h1>گل‌ها را بیشتر نگه دارید</h1>
            <p>چند دقیقه رسیدگی در هفته، گل‌ها را چند روز بیشتر تازه نگه می‌دارد. راهش ساده است: آب تمیز، ساقه‌ی تازه‌بریده و کمی هوای خنک.</p>
          </div>
          <Photo name="scene/water" first position="50% 30%" sizes="(min-width: 1304px) 640px, (min-width: 861px) 50vw, 100vw" />
        </div>
        <section aria-labelledby="habits" className="ask">
          <h2 id="habits">از لحظه‌ی رسیدن گل</h2>
          <Steps items={habits.map((h) => ({ title: h.when, text: h.what }))} className="md:grid-cols-2 md:gap-x-10! md:gap-y-7!" />
        </section>
      </div>

      <StemCare />

      <section aria-labelledby="pets" className="section shell">
        <div className="ask">
          <h2 id="pets">اگر در خانه گربه یا سگ دارید</h2>
          <p className="max-w-[72ch] text-soft">
            لیلیوم برای گربه بسیار خطرناک است، حتی گرده‌ای که روی موهایش بنشیند. لاله، شیپوری، آلاله و هورتانسیا هم برای گربه و سگ سمی‌اند. رز و ارکیده‌ی فالانوپسیس بی‌خطرند. اگر حیوان خانگی‌تان گلی خورد، منتظر نمانید و با دام‌پزشک تماس
            بگیرید.
          </p>
        </div>
      </section>
    </>
  );
}
