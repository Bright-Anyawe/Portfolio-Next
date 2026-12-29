"use client";
import { useEffect, useRef } from "react";
import { onScrollNear, wantsStill } from "./effects/screen";

const DIM = 0.16;

/** A statement whose words light up one after another as it scrolls up the screen, and dim again on the way back. */
export default function LitText({ children, className = "" }: { children: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = children.split(" ");

  useEffect(() => {
    const p = ref.current;
    if (!p || wantsStill()) return;
    const spans = Array.from(p.children) as HTMLElement[];
    return onScrollNear(p, (box, viewport) => {
      // From the first line at 85% of the screen to the last line at half way.
      const progress = (viewport * 0.85 - box.top) / (viewport * 0.35 + box.height);
      const lit = progress * (spans.length + 2);
      spans.forEach((span, i) => {
        span.style.opacity = String(Math.min(1, Math.max(DIM, DIM + ((lit - i) / 3) * (1 - DIM))));
      });
    });
  }, []);

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => <span key={i} data-reveal className="lit-word">{i < words.length - 1 ? `${word} ` : word}</span>)}
    </p>
  );
}
