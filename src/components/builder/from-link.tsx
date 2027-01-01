"use client";

import { useSearchParams } from "next/navigation";
import { isStem, readStems } from "@/data/stems";
import { Builder } from "./builder";

/** Flowers chosen on another page arrive here already in the bouquet: a few of them, or one kind to begin with. */
export function BuilderFromLink() {
  const params = useSearchParams();
  const several = readStems(params.get("stems"));
  const one = params.get("stem");
  const first = Object.keys(several).length ? several : isStem(one) && one !== "eucalyptus" ? { [one]: 5, eucalyptus: 3 } : undefined;
  return <Builder key={params.toString()} first={first} />;
}
