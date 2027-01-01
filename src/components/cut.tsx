import Image from "next/image";
import { image, type PictureName } from "@/lib/images";

type Cutout = Extract<PictureName, `cut/${string}`>;

/** A flower photographed and cut from its background. It decorates, so it says nothing to screen readers unless it's given words. */
export function Cut({ name, sizes, className = "", first = false, alt = "" }: { name: Cutout; sizes: string; className?: string; first?: boolean; alt?: string }) {
  const pic = image(name);
  return <Image src={pic.src} alt={alt} width={pic.width} height={pic.height} sizes={sizes} loading={first ? "eager" : "lazy"} fetchPriority={first ? "high" : undefined} className={`cut ${className}`} />;
}
