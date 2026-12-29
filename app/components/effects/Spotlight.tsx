"use client";
import { useEffect, useRef } from "react";

/** A pool of light that follows the pointer across a group of `.spot-card`s and catches their edges. */
export default function Spotlight({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const group = ref.current!;
    const cards = Array.from(group.querySelectorAll<HTMLElement>(".spot-card"));
    let id = 0, x = 0, y = 0;
    const paint = () => {
      id = 0;
      const boxes = cards.map((card) => card.getBoundingClientRect());
      cards.forEach((card, i) => {
        card.style.setProperty("--x", `${x - boxes[i].left}px`);
        card.style.setProperty("--y", `${y - boxes[i].top}px`);
      });
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      group.dataset.lit = "";
      id ||= requestAnimationFrame(paint);
    };
    const leave = () => { delete group.dataset.lit; };
    group.addEventListener("pointermove", move, { passive: true });
    group.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(id);
      group.removeEventListener("pointermove", move);
      group.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <ul ref={ref} className={className}>{children}</ul>;
}
