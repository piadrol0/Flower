import type { Metadata } from "next";
import { Planner } from "@/components/events/planner";
import { Photo } from "@/components/photo";
import { Crumbs } from "@/components/ui/crumbs";
import { Icon } from "@/components/ui/icon";
import { Steps } from "@/components/ui/steps";
import { countdown } from "@/data/events";

export const metadata: Metadata = {
  title: "گل‌آرایی مراسم",
  description: "گل‌آرایی عقد، عروسی، تولد و افتتاحیه. با انتخاب نوع مراسم و تعداد مهمان‌ها، برآورد اولیه‌ی هزینه را ببینید.",
};

export default function Events() {
  return (
    <>
      <div className="shell">
        <Crumbs here="گل‌آرایی مراسم" />
        <div className="lead">
          <div className="lead-words">
            <h1>گل‌آرایی مراسم</h1>
            <p>از دسته‌ی عروس تا گل میزها، همه‌چیز با یک رنگ و یک حال‌وهوا. مراسمتان را برایمان تعریف کنید تا با هم طرحش را بکشیم.</p>
            <a href="#plan" className="btn mt-6">
              برآورد هزینه
              <Icon name="down" />
            </a>
          </div>
          <Photo name="scene/arch" first position="50% 62%" sizes="(min-width: 1304px) 640px, (min-width: 861px) 50vw, 100vw" />
        </div>
      </div>

      <Planner />

      <section aria-labelledby="steps" className="section shell">
        <div className="half">
          <Photo name="scene/bouquet" position="50% 45%" sizes="(min-width: 1304px) 600px, (min-width: 861px) 48vw, 100vw" className="aspect-[1.15]" />
          <div>
            <h2 id="steps" className="mb-5">
              از اولین گفت‌وگو تا روز بعد
            </h2>
            <Steps items={countdown.map((c) => ({ title: c.when, text: c.what }))} />
          </div>
        </div>
      </section>
    </>
  );
}
