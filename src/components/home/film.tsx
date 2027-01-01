"use client";

import { Play } from "lucide-react";
import { useRef, useState } from "react";
import { Sheet } from "../ui/sheet";

/** Eleven quiet seconds of roses. Nothing of it is fetched until someone asks to see it. */
export function Film() {
  const [open, setOpen] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="btn btn-line pe-2!">
        پخش ویدیو
        <span className="grid size-10 place-items-center rounded-full border border-edge">
          <Play className="size-3.5" fill="currentColor" strokeWidth={1.5} aria-hidden />
        </span>
      </button>
      <Sheet open={open} onClose={() => setOpen(false)} side="middle" title="دسته‌گلی از رزهای سفید" bare>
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
            className="aspect-video w-full rounded-panel bg-blush"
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
