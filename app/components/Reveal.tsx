"use client";
import { useEffect, useRef } from "react";
import { onceSeen } from "./effects/screen";

/**
 * Rises into place once, as it enters the screen. `order` staggers neighbours.
 * Use `now` at the top of a page: it moves in with CSS alone, so nothing waits for the script to be visible.
 */
export default function Reveal({ children, order = 0, now = false, className = "" }: {
  children: React.ReactNode;
  order?: number;
  now?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (now || !el) return;
    return onceSeen(el, () => { el.dataset.reveal = "in"; });
  }, [now]);

  return (
    <div ref={ref} data-reveal={now ? undefined : "wait"} className={now ? `rise ${className}` : className} style={order ? { [now ? "animationDelay" : "transitionDelay"]: `${order * 80}ms` } : undefined}>
      {children}
    </div>
  );
}
