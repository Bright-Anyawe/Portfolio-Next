"use client";
import { useEffect, useRef } from "react";
import { onceSeen, wantsStill } from "./effects/screen";

const DURATION = 1600;

/** Counts from zero to `to` the first time it is seen. The real number is in the HTML, so it never depends on the script. */
export default function CountUp({ to, className = "" }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || wantsStill()) return;
    let id = 0;
    el.textContent = "0";
    const forget = onceSeen(el, () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / DURATION));
        el.textContent = String(Math.round(to * (1 - Math.pow(1 - t, 4))));
        if (t < 1) id = requestAnimationFrame(tick);
      };
      id = requestAnimationFrame(tick);
    });
    return () => {
      forget();
      cancelAnimationFrame(id);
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
