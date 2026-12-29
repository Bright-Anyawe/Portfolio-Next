"use client";
import { useEffect, useRef } from "react";
import { animate } from "framer-motion";

/** Counts from zero to `to` the first time it is seen. The real number is in the HTML, so it never depends on the script. */
export default function CountUp({ to, className = "" }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let counting: ReturnType<typeof animate> | undefined;
    el.textContent = "0";
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      counting = animate(0, to, {
        duration: 1.6,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (v) => { el.textContent = String(Math.round(v)); },
      });
    }, { threshold: 0.5 });
    seen.observe(el);
    return () => {
      seen.disconnect();
      counting?.stop();
      el.textContent = String(to);
    };
  }, [to]);

  return (
    <span className={className}>
      <span className="sr-only">{to}</span>
      <span ref={ref} aria-hidden className="inline-block tabular-nums" style={{ minWidth: `${String(to).length}ch` }}>{to}</span>
    </span>
  );
}
