import { ArrowDown } from "lucide-react";
import type { Metadata } from "next";
import { Planner } from "@/components/events/planner";
import { PhotoHead } from "@/components/page-head";
import { Photo } from "@/components/photo";
import { PetalEdge } from "@/components/shapes";
import { Steps } from "@/components/ui/steps";
import { countdown } from "@/data/events";

export const metadata: Metadata = {
  title: "گل‌آرایی مراسم",
  description: "گل‌آرایی عقد، عروسی، تولد و افتتاحیه. با انتخاب نوع مراسم و تعداد مهمان‌ها، برآورد اولیه‌ی هزینه را ببینید.",
};

export default function Events() {
  return (
    <>
      <PhotoHead title="گل‌آرایی مراسم" photo="scene/arch" position="50% 62%" shape="arch">
        <p className="lede mt-4 max-w-[38ch]">از دسته‌ی عروس تا گل میزها، همه‌چیز با یک رنگ و یک حال‌وهوا. مراسمتان را برایمان تعریف کنید تا با هم طرحش را بکشیم.</p>
        <a href="#plan" className="btn mt-8">
          برآورد هزینه
          <ArrowDown aria-hidden />
        </a>
      </PhotoHead>

      <Planner />

      <section aria-labelledby="steps" className="shell pair py-16 lg:py-28">
        <div className="bloom aspect-[1.05]">
          <PetalEdge />
          <Photo name="scene/bouquet" position="50% 45%" sizes="(min-width: 64rem) 37rem, 92vw" />
          <PetalEdge line />
        </div>
        <div>
          <h2 id="steps" className="t-2">
            از اولین گفت‌وگو تا روز بعد
          </h2>
          <Steps items={countdown.map((c) => ({ title: c.when, text: c.what }))} className="mt-8 grid gap-7" />
        </div>
      </section>
    </>
  );
}
