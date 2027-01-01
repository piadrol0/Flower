import Image from "next/image";
import { STEMS, stemsIn, WRAPS, type StemId } from "@/data/stems";
import { arrange, BLOOMS, PAPER_TOP } from "@/lib/bouquet";
import type { Bouquet as Ingredients } from "@/lib/cart";
import { list, number } from "@/lib/fa";
import { image } from "@/lib/images";

/* One size for every stem, so a flower that's been shown once is never fetched again. */
const STEM_SIZES = "130px";
const PAPER_SIZES = "(min-width: 861px) 414px, 220px";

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

/** The flower of a stem from near, for the list it's picked from. */
export function StemHead({ id, size = 52 }: { id: StemId; size?: number }) {
  const { at, width } = BLOOMS[id];
  const pic = image(`bloom/${id}`);
  const scale = (size * 0.86) / (pic.width * width);
  const px = (n: number) => `${Math.round(n * 10) / 10}px`;
  return (
    <span className="stem-photo">
      <Image src={pic.src} alt="" width={pic.width} height={pic.height} sizes={STEM_SIZES} style={{ width: px(pic.width * scale), left: px(size / 2 - pic.width * scale * at[0]), top: px(size / 2 - pic.height * scale * at[1]) }} />
    </span>
  );
}
