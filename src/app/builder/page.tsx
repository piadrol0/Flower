import type { Metadata } from "next";
import { Suspense } from "react";
import { Builder } from "@/components/builder/builder";
import { BuilderFromLink } from "@/components/builder/from-link";

export const metadata: Metadata = {
  title: "ساخت دسته‌گل",
  description: "دسته‌گلتان را از میان دوازده گل بسازید، رنگ کاغذ را انتخاب کنید و قیمت را همان لحظه ببینید.",
};

export default function BuilderPage() {
  return (
    <Suspense fallback={<Builder />}>
      <BuilderFromLink />
    </Suspense>
  );
}
