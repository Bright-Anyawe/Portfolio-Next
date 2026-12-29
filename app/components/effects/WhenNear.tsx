"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

// Each effect is its own download, fetched only as its place on the page comes close.
const AsciiShapes = dynamic(() => import("./AsciiShapes"), { ssr: false });
const FluidTrail = dynamic(() => import("./FluidTrail"), { ssr: false });
const Globe = dynamic(() => import("./Globe"), { ssr: false });
const GlassLens = dynamic(() => import("./GlassLens"), { ssr: false });

const effects = { ascii: AsciiShapes, fluid: FluidTrail, globe: Globe, lens: GlassLens };

/** Reserves the space, then loads the effect when it is almost in view. */
export default function WhenNear({ effect, className, desktopOnly = false, src }: {
  effect: keyof typeof effects;
  className?: string;
  /** Skip it on touch screens and for reduced motion, where it would only cost battery. */
  desktopOnly?: boolean;
  src?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (desktopOnly && !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      setNear(true);
    }, { rootMargin: "250px 0px" });
    seen.observe(ref.current!);
    return () => seen.disconnect();
  }, [desktopOnly]);

  const Effect = effects[effect];
  return <div ref={ref} className={className}>{near && <Effect src={src ?? ""} />}</div>;
}
