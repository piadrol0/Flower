"use client";

import { useEffect } from "react";
import { markSeen } from "@/lib/seen";

/** Put on a product's page, so the search can lead back to it. */
export function Seen({ slug }: { slug: string }) {
  useEffect(() => markSeen(slug), [slug]);
  return null;
}
