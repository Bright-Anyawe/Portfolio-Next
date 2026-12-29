"use client";
import { useRef } from "react";

const MAX = 9;

/** Leans the card toward the pointer in 3D, with a glint that moves across it. Mouse only. */
export default function Tilt({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - box.left) / box.width, py = (e.clientY - box.top) / box.height;
    const style = ref.current!.style;
    style.setProperty("--rx", `${((0.5 - py) * MAX).toFixed(2)}deg`);
    style.setProperty("--ry", `${((px - 0.5) * MAX).toFixed(2)}deg`);
    style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
    style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
    ref.current!.dataset.tilt = "";
  };
  const leave = () => {
    delete ref.current!.dataset.tilt;
    ref.current!.style.setProperty("--rx", "0deg");
    ref.current!.style.setProperty("--ry", "0deg");
  };

  // The outer box stays flat and takes the pointer, so the lean cannot make the edge flicker.
  return (
    <div className="tilt-stage" onPointerMove={move} onPointerLeave={leave}>
      <div ref={ref} className="tilt-card">{children}</div>
    </div>
  );
}
