"use client";
import { useEffect, useRef } from "react";
import { loopWhileVisible, wantsStill } from "./screen";

const ZOOM = 1.5;

/** A drop of glass over a picture. It bends and magnifies what is under it, and stretches as it moves. */
export default function GlassLens({ src }: { src: string }) {
  const area = useRef<HTMLDivElement>(null);
  const drop = useRef<HTMLDivElement>(null);
  const middle = useRef<HTMLDivElement>(null);
  const rim = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (wantsStill()) return;
    const box = area.current!, glass = drop.current!;
    let w = box.clientWidth, h = box.clientHeight, size = 0;
    let x = w * 0.7, y = h * 0.4, vx = 0, vy = 0, tx = x, ty = y, held = false;

    const fit = () => {
      w = box.clientWidth;
      h = box.clientHeight;
      size = Math.min(230, Math.max(110, w * 0.24));
      glass.style.width = glass.style.height = `${size}px`;
      middle.current!.style.backgroundSize = `${w * ZOOM}px ${h * ZOOM}px`;
      rim.current!.style.backgroundSize = `${w * 0.8}px ${h * 0.8}px`;
      glass.style.opacity = "1";
    };
    fit();
    const resized = new ResizeObserver(fit);
    resized.observe(box);

    const move = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      held = true;
    };
    const leave = () => { held = false; };
    box.addEventListener("pointermove", move, { passive: true });
    box.addEventListener("pointerdown", move, { passive: true });
    box.addEventListener("pointerleave", leave);
    box.addEventListener("pointercancel", leave);

    const under = (el: HTMLElement, zoom: number) => {
      el.style.backgroundPosition = `${size / 2 - x * zoom}px ${size / 2 - y * zoom}px`;
    };
    const stop = loopWhileVisible(box, (dt, now) => {
      if (!held) {
        // Left alone, it wanders slowly over the picture.
        tx = w * (0.5 + 0.3 * Math.cos(now / 2600));
        ty = h * (0.5 + 0.24 * Math.sin(now / 1900));
      }
      const pull = held ? 170 : 14, drag = held ? 19 : 8;
      vx += ((tx - x) * pull - vx * drag) * dt;
      vy += ((ty - y) * pull - vy * drag) * dt;
      x += vx * dt;
      y += vy * dt;
      const sx = Math.min(0.2, Math.abs(vx) / 4200), sy = Math.min(0.2, Math.abs(vy) / 4200);
      const wobble = Math.sin(now / 420) * 4;
      glass.style.transform = `translate3d(${x - size / 2}px,${y - size / 2}px,0) scale(${1 + sx - sy * 0.6},${1 + sy - sx * 0.6})`;
      glass.style.borderRadius = `${50 + wobble}% ${50 - wobble}% ${50 + wobble * 0.7}% ${50 - wobble * 0.7}% / ${50 - wobble}% ${50 + wobble * 0.8}% ${50 - wobble * 0.8}% ${50 + wobble}%`;
      under(middle.current!, ZOOM);
      under(rim.current!, 0.8);
    });
    return () => {
      stop();
      resized.disconnect();
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerdown", move);
      box.removeEventListener("pointerleave", leave);
      box.removeEventListener("pointercancel", leave);
    };
  }, []);

  const picture = { backgroundImage: `url("${src}")` };
  return (
    <div ref={area} aria-hidden className="absolute inset-0 overflow-hidden">
      <div ref={drop} className="glass-drop">
        <div ref={rim} className="absolute inset-0" style={picture} />
        <div ref={middle} className="glass-middle absolute inset-0" style={picture} />
        <div className="glass-shine absolute inset-0" />
      </div>
    </div>
  );
}
