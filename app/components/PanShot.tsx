"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { onScrollNear, wantsStill } from "./effects/screen";

/** A window onto a full-page screenshot. Scrolling the page scrolls the site inside it. */
export default function PanShot({ image, ratio, sizes }: {
  image: { src: string; width: number; height: number; alt: string };
  /** width / height of the window */
  ratio: number;
  sizes: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const travel = Math.max(0, 1 - image.width / ratio / image.height) * 100;

  useEffect(() => {
    const el = frame.current;
    if (!el || !travel || wantsStill()) return;
    return onScrollNear(el, (box, viewport) => {
      const progress = (viewport - box.top) / (viewport + box.height);
      const along = Math.min(1, Math.max(0, (progress - 0.2) / 0.7));
      page.current!.style.transform = `translate3d(0,${(-along * Math.min(travel, 60)).toFixed(2)}%,0)`;
    });
  }, [travel]);

  return (
    <div ref={frame} className="overflow-hidden bg-sky-deep" style={{ aspectRatio: ratio }}>
      <div ref={page}>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          className={travel > 0 ? "h-auto w-full" : "h-full w-full object-cover"}
          style={travel > 0 ? undefined : { aspectRatio: ratio }}
        />
      </div>
    </div>
  );
}
