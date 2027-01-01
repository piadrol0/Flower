import Image from "next/image";
import type { Bouquet as Ingredients } from "@/lib/cart";
import { image, type PictureName } from "@/lib/images";
import { Bouquet } from "./bouquet";

type Props = {
  name: PictureName;
  sizes: string;
  /** Gives the frame its shape, for example `aspect-4/5`. */
  className?: string;
  /** Which part stays in view when the frame has another shape than the photo. */
  position?: string;
  eager?: boolean;
  /** The largest thing on the first screen. */
  first?: boolean;
  /** Pass an empty text when the words beside the photo already say what it shows. */
  alt?: string;
};

export function Photo({ name, sizes, className = "", position, eager = false, first = false, alt }: Props) {
  const pic = image(name);
  return (
    <span className={`photo ${className}`}>
      <Image src={pic.src} alt={alt ?? pic.alt} fill sizes={sizes} loading={eager || first ? "eager" : "lazy"} fetchPriority={first ? "high" : undefined} style={position ? { objectPosition: position } : undefined} />
    </span>
  );
}

/** The small picture beside something that's been ordered. */
export function Thumb({ of }: { of: { picture: { src: string }; bouquet?: Ingredients } }) {
  return <span className="thumb">{of.bouquet ? <Bouquet bouquet={of.bouquet} className="absolute inset-x-[4%] top-1/2 -translate-y-1/2" /> : <Image src={of.picture.src} alt="" fill sizes="96px" />}</span>;
}
