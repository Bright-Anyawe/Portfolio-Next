"use client";
import { useEffect, useRef } from "react";

const STEP_MS = 1000 / 60;
const DAMPING = 0.9;

/**
 * The name drawn as thousands of small squares. They gather on load, scatter from the pointer or a
 * finger, then drift home. The real text stays in the page for search and screen readers, and is what
 * shows when canvas is missing or the visitor asks for less motion (see .particle-* in globals.css).
 */
export default function HeroName({ lines }: { lines: string[] }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const surface = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const h1 = heading.current;
    const canvas = surface.current;
    if (!h1 || !canvas) return;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    let stop: (() => void) | undefined;
    const sync = () => {
      stop?.();
      stop = undefined;
      if (ctx && !still.matches) stop = run(h1, canvas, ctx);
      else h1.dataset.state = "static";
    };
    sync();
    still.addEventListener("change", sync);
    return () => {
      still.removeEventListener("change", sync);
      stop?.();
    };
  }, []);

  return (
    <h1 ref={heading} className="display relative text-[clamp(4rem,19.5vw,8.5rem)] leading-[0.88] lg:text-[clamp(6rem,12vw,12.5rem)]">
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map((line) => (
        <span key={line} aria-hidden data-reveal className="particle-text block">
          <span data-line={line} className="inline-block">{line}</span>
        </span>
      ))}
      <canvas ref={surface} aria-hidden className="particle-canvas pointer-events-none absolute" />
    </h1>
  );
}

function run(h1: HTMLHeadingElement, canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  let count = 0;
  let homeX = new Float32Array(0), homeY = homeX, x = homeX, y = homeX, vx = homeX, vy = homeX, pull = homeX;
  let width = 0, height = 0, dot = 3, reach = 100, density = 1;
  let ink = "#0b1b2b";
  let originX = 0, originY = 0;
  let pointer: { x: number; y: number } | null = null;
  let frame = 0, last = 0, builtWidth = 0;
  let visible = true, disposed = false;

  const build = () => {
    const box = h1.getBoundingClientRect();
    const style = getComputedStyle(h1);
    const size = parseFloat(style.fontSize);
    const pageWidth = document.documentElement.clientWidth;

    // Room for the scatter around the words, without widening the page.
    const bleed = Math.round(size * 0.75);
    const left = Math.max(-bleed, -box.left);
    width = Math.floor(Math.min(box.right + bleed, pageWidth) - (box.left + left));
    height = Math.ceil(box.height + bleed * 2);
    if (width < 1 || height < 1) return;
    originX = box.left + window.scrollX + left;
    originY = box.top + window.scrollY - bleed;

    density = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    Object.assign(canvas.style, { left: `${left}px`, top: `${-bleed}px`, width: `${width}px`, height: `${height}px` });

    // Draw the words once off screen, then keep one square for each inked grid point.
    const stencil = document.createElement("canvas");
    stencil.width = width;
    stencil.height = height;
    const pen = stencil.getContext("2d", { willReadFrequently: true });
    if (!pen) return;
    pen.font = `${style.fontWeight} ${size}px ${style.fontFamily}`;
    if ("fontStretch" in pen) pen.fontStretch = "expanded";
    if ("letterSpacing" in pen) pen.letterSpacing = style.letterSpacing;
    h1.querySelectorAll<HTMLElement>("[data-line]").forEach((el) => {
      const word = el.dataset.line ?? "";
      const rect = el.getBoundingClientRect();
      const m = pen.measureText(word);
      const ascent = m.fontBoundingBoxAscent, descent = m.fontBoundingBoxDescent;
      pen.save();
      pen.translate(rect.left - box.left - left, rect.top - box.top + bleed + (rect.height - ascent - descent) / 2 + ascent);
      pen.scale(rect.width / m.width, 1);
      pen.fillText(word, 0, 0);
      pen.restore();
    });

    const gap = Math.min(4.5, Math.max(2.5, size / 42));
    const pixels = pen.getImageData(0, 0, width, height).data;
    const points: number[] = [];
    for (let py = gap / 2; py < height; py += gap)
      for (let px = gap / 2; px < width; px += gap)
        if (pixels[(Math.floor(py) * width + Math.floor(px)) * 4 + 3] > 127) points.push(px, py);

    const gather = count === 0;
    count = points.length / 2;
    dot = gap * 0.78;
    reach = Math.min(120, Math.max(46, size * 0.6));
    ink = style.color;
    homeX = new Float32Array(count); homeY = new Float32Array(count);
    x = new Float32Array(count); y = new Float32Array(count);
    vx = new Float32Array(count); vy = new Float32Array(count);
    pull = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      homeX[i] = points[i * 2];
      homeY[i] = points[i * 2 + 1];
      pull[i] = 0.004 + Math.random() * 0.005;
      const angle = Math.random() * Math.PI * 2, spread = Math.sqrt(Math.random()) / 2;
      x[i] = gather ? width * (0.5 + Math.cos(angle) * spread) : homeX[i];
      y[i] = gather ? height * (0.5 + Math.sin(angle) * spread) : homeY[i];
    }
    builtWidth = box.width;
    draw();
    h1.dataset.state = "live";
    wake();
  };

  /** Moves everything on by one sixtieth of a second. Returns whether anything is still moving. */
  const step = () => {
    let moving = false;
    for (let i = 0; i < count; i++) {
      if (pointer) {
        const dx = x[i] - pointer.x, dy = y[i] - pointer.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < reach * reach) {
          const d = Math.sqrt(d2) || 1;
          const push = (1 - d / reach) * 2.6;
          vx[i] += (dx / d) * push;
          vy[i] += (dy / d) * push;
        }
      }
      const ox = homeX[i] - x[i], oy = homeY[i] - y[i];
      vx[i] = (vx[i] + ox * pull[i]) * DAMPING;
      vy[i] = (vy[i] + oy * pull[i]) * DAMPING;
      if (Math.abs(ox) + Math.abs(oy) + Math.abs(vx[i]) + Math.abs(vy[i]) < 0.12) {
        x[i] = homeX[i]; y[i] = homeY[i]; vx[i] = 0; vy[i] = 0;
      } else {
        x[i] += vx[i]; y[i] += vy[i];
        moving = true;
      }
    }
    return moving;
  };

  const draw = () => {
    ctx.setTransform(density, 0, 0, density, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = ink;
    const half = dot / 2;
    for (let i = 0; i < count; i++) ctx.fillRect(x[i] - half, y[i] - half, dot, dot);
  };

  const tick = (now: number) => {
    frame = 0;
    // Same speed on any screen; a slow frame catches up by at most three steps.
    let steps = Math.min(3, Math.floor((now - last) / STEP_MS + 0.1));
    let moving = true;
    if (steps > 0) last = now;
    while (steps-- > 0) moving = step();
    draw();
    if (moving && visible) frame = requestAnimationFrame(tick);
  };

  const wake = () => {
    if (frame || !visible || disposed || !count) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const onMove = (e: PointerEvent) => {
    const px = e.pageX - originX, py = e.pageY - originY;
    const near = px > -reach && py > -reach && px < width + reach && py < height + reach;
    pointer = near ? { x: px, y: py } : null;
    if (near) wake();
  };
  const onLeave = () => { pointer = null; };
  const onLift = (e: PointerEvent) => { if (e.pointerType !== "mouse") pointer = null; };

  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
  });
  const resized = new ResizeObserver(() => {
    if (Math.abs(h1.getBoundingClientRect().width - builtWidth) > 0.5) build();
  });

  document.fonts.ready.then(() => {
    if (disposed) return;
    build();
    seen.observe(canvas);
    resized.observe(h1);
  });
  const options = { passive: true } as const;
  window.addEventListener("pointermove", onMove, options);
  window.addEventListener("pointerdown", onMove, options);
  window.addEventListener("pointerup", onLift, options);
  window.addEventListener("pointercancel", onLeave, options);
  window.addEventListener("scroll", onLeave, options);
  document.documentElement.addEventListener("pointerleave", onLeave);

  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    seen.disconnect();
    resized.disconnect();
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerdown", onMove);
    window.removeEventListener("pointerup", onLift);
    window.removeEventListener("pointercancel", onLeave);
    window.removeEventListener("scroll", onLeave);
    document.documentElement.removeEventListener("pointerleave", onLeave);
  };
}
