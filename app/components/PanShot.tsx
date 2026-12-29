"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/** A window onto a full-page screenshot. Scrolling the page scrolls the site inside it. */
export default function PanShot({
  image,
  ratio,
  sizes,
}: {
  image: { src: string; width: number; height: number; alt: string };
  /** width / height of the window */
  ratio: number;
  sizes: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const visible = image.width / ratio / image.height;
  const travel = Math.max(0, 1 - visible) * 100;
  const y = useTransform(scrollYProgress, [0.2, 0.9], ["0%", `-${Math.min(travel, 60)}%`]);

  return (
    <div ref={ref} className="overflow-hidden bg-sky-deep" style={{ aspectRatio: ratio }}>
      <motion.div style={{ y: still ? 0 : y }}>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          className={travel > 0 ? "h-auto w-full" : "h-full w-full object-cover"}
          style={travel > 0 ? undefined : { aspectRatio: ratio }}
        />
      </motion.div>
    </div>
  );
}
