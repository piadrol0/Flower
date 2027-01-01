import Image from "next/image";
import type { ReactNode } from "react";
import { image, type PictureName } from "@/lib/images";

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
  /** Something laid over the photo, inside the same frame. */
  children?: ReactNode;
};

export function Photo({ name, sizes, className = "", position, eager = false, first = false, alt, children }: Props) {
  const pic = image(name);
  return (
    <span className={`photo ${className}`}>
      <Image src={pic.src} alt={alt ?? pic.alt} fill sizes={sizes} loading={eager || first ? "eager" : "lazy"} fetchPriority={first ? "high" : undefined} style={position ? { objectPosition: position } : undefined} />
      {children}
    </span>
  );
}
