"use client";

import { useRef, useState } from "react";
import { Icon } from "./ui/icon";
import { Sheet } from "./ui/sheet";

/** Eleven quiet seconds of roses. Nothing of it is fetched until someone asks to see it. */
export function Film() {
  const [open, setOpen] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="btn btn-line btn-small">
        <Icon name="play" />
        فیلم کوتاه
      </button>
      <Sheet open={open} onClose={() => setOpen(false)} side="middle" title="رزهای سفید از نزدیک">
        {open && (
          <video
            ref={video}
            src="/film/roses.mp4"
            poster="/film/roses.jpg"
            width={1280}
            height={720}
            controls
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="رزهای سفید و هلویی از نزدیک، بدون صدا"
            className="mt-2 aspect-video w-full rounded-photo bg-blush"
            onLoadedMetadata={() => {
              // Whoever prefers less movement starts it with the button on the video.
              if (!matchMedia("(prefers-reduced-motion: reduce)").matches) video.current?.play().catch(() => {});
            }}
          />
        )}
      </Sheet>
    </>
  );
}
