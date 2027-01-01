import type { PictureName } from "@/lib/images";
import { photos, product } from "./products";
import { STEMS, type StemId } from "./stems";

export const KIND_OF_PHOTO = { bouquet: "دسته‌گل", event: "مراسم", detail: "جزئیات" } as const;
export type PhotoKind = keyof typeof KIND_OF_PHOTO;
export const photoKinds = Object.keys(KIND_OF_PHOTO) as PhotoKind[];

export type Shot = { name: PictureName; kind: PhotoKind; href?: string; label?: string };

const bouquet = (slug: Parameters<typeof photos>[0], n: 0 | 1 | 2 = 0): Shot => ({ name: photos(slug)[n], kind: "bouquet", href: `/shop/${slug}`, label: `دسته‌گل «${product(slug)!.name}»` });
const stem = (id: StemId, name: PictureName): Shot => ({ name, kind: "detail", href: `/builder?stem=${id}`, label: `ساخت دسته‌گل با ${STEMS[id].name}` });
const event = (name: PictureName): Shot => ({ name, kind: "event", href: "/events", label: "گل‌آرایی مراسم" });
const detail = (name: PictureName): Shot => ({ name, kind: "detail" });

/** In the order they hang on the wall, column after column. */
export const wall: readonly Shot[] = [
  detail("home/peonies"),
  bouquet("shahrivar"),
  event("scene/table"),
  stem("tulip", "tall/tulip"),
  bouquet("mehregan"),
  event("scene/opening"),
  detail("home/birth"),
  bouquet("parvaneh"),
  detail("home/blossom"),
  bouquet("nasim"),
  event("scene/bouquet"),
  detail("scene/inhand"),
  stem("poppy", "stem/poppy"),
  bouquet("pegah"),
  event("scene/party"),
  detail("home/cutting"),
  stem("ranunculus", "stem/ranunculus"),
  event("scene/garden"),
  detail("scene/given"),
  bouquet("narenjestan"),
  event("scene/arch"),
  stem("calla", "tall/calla"),
  detail("home/thanks"),
  bouquet("yadegar"),
  event("scene/weekly"),
  detail("scene/peonies"),
  bouquet("abrisham"),
];
