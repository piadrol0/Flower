"use client";

import { useSearchParams } from "next/navigation";
import { isStem } from "@/data/stems";
import { Builder } from "./builder";

/** A flower chosen on another page arrives here already in the bouquet. */
export function BuilderFromLink() {
  const asked = useSearchParams().get("stem");
  const first = isStem(asked) && asked !== "eucalyptus" ? asked : undefined;
  return <Builder key={first} first={first} />;
}
