import type { ReactNode } from "react";
import type { PictureName } from "@/lib/images";
import { Cut } from "./cut";
import { Photo } from "./photo";
import { PetalEdge, Shapes } from "./shapes";

const WAVE = ["M-40 -60L640 -60C760 120 660 330 470 400C330 452 140 470 -40 600Z"];

/** Most pages open in morning light, with a branch of peonies coming in from the side. */
export function PageHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="page-top">
      <Shapes box="0 0 1440 560" paths={WAVE} hold="xMinYMin" />
      <div className="page-flower">
        <Cut name="cut/branch" first sizes="(min-width: 64rem) 50vw, 21rem" className="page-branch" />
      </div>
      <div className="shell">
        <h1 className="t-1">{title}</h1>
        {children}
      </div>
    </div>
  );
}

const FRAME = ["M-40 -40L700 -40C820 120 800 380 690 520C560 680 240 690 -40 640Z"];

/** A page with a photograph of its own, in one of the three shapes the home page uses. */
export function PhotoHead({ title, photo, position, shape, children }: { title: string; photo: PictureName; position?: string; shape: "oval" | "arch" | "bloom"; children?: ReactNode }) {
  return (
    <div className="photo-top">
      <Shapes box="0 0 1440 760" paths={FRAME} hold="xMinYMin" />
      <div className="shell">
        <div>
          <h1 className="t-1">{title}</h1>
          {children}
        </div>
        <div className={`photo-top-frame ${shape}`}>
          {shape === "bloom" && <PetalEdge />}
          <Photo name={photo} position={position} sizes="(min-width: 64rem) 46vw, 92vw" first />
          {shape === "bloom" && <PetalEdge line />}
        </div>
      </div>
    </div>
  );
}
