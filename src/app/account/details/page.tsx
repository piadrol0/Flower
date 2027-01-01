import type { Metadata } from "next";
import { Details } from "@/components/account/details";

export const metadata: Metadata = { title: "مشخصات من" };

export default function DetailsPage() {
  return <Details />;
}
