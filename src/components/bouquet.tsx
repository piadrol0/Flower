import Image from "next/image";
import { STEMS, stemsIn, WRAPS } from "@/data/stems";
import { arrange, PAPER_TOP } from "@/lib/bouquet";
import type { Bouquet as Ingredients } from "@/lib/cart";
import { list, number } from "@/lib/fa";
import { image } from "@/lib/images";

/* One size for every stem, so a flower that's been shown once is never fetched again. */
const STEM_SIZES = "130px";
const PAPER_SIZES = "(min-width: 1000px) 414px, 220px";

/** A bouquet of one's own, put together from photographs of single stems. */
export function Bouquet({ bouquet, className = "", label = false, eager = false }: { bouquet: Ingredients; className?: string; label?: boolean; eager?: boolean }) {
  const loading = eager ? "eager" : "lazy";
  const paper = (side: "back" | "front", zIndex: number) => {
    const pic = image(`paper/${bouquet.wrap}-${side}`);
    return <Image src={pic.src} alt="" width={pic.width} height={pic.height} sizes={PAPER_SIZES} loading={loading} style={{ left: 0, top: PAPER_TOP, width: "100%", zIndex }} />;
  };
  const says = label ? { role: "img", "aria-label": `${list(stemsIn(bouquet).map(([id, n]) => `${number(n)} شاخه ${STEMS[id].name}`))}، با کاغذ ${WRAPS[bouquet.wrap].label}` } : { "aria-hidden": true };

  return (
    <div className={`bouquet ${className}`} {...says}>
      {paper("back", 1)}
      {arrange(bouquet).map(({ key, id, ...style }) => {
        const pic = image(`bloom/${id}`);
        return <Image key={key} src={pic.src} alt="" width={pic.width} height={pic.height} sizes={STEM_SIZES} loading={loading} style={style} />;
      })}
      {paper("front", 999)}
    </div>
  );
}
